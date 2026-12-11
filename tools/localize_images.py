#!/usr/bin/env python3
"""
Unduh semua gambar hotlink (situs luar), ubah jadi WebP, simpan di assets/img/,
lalu ganti semua referensinya di index.html, halaman detail, dan script.js.

Pakai (dari folder project, SETELAH commit git supaya mudah dibatalkan):
    pip install pillow
    python tools/localize_images.py --dry-run      # lihat dulu tanpa mengubah apa pun
    python tools/localize_images.py                # jalankan sungguhan

Gambar yang gagal diunduh (atau bukan gambar) TIDAK diubah, tetap pakai URL aslinya,
dan dilaporkan di akhir. Aman dijalankan ulang: file yang sudah ada dilewati.
Pastikan kamu punya hak memakai gambar-gambar tersebut sebelum dipublikasikan.
"""
import argparse, hashlib, html, io, re, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / 'assets' / 'img'
SITE = 'https://mohamadalvinmakmun.github.io/WisataSampang/'
UA = 'Mozilla/5.0 (compatible; WisataSampangImageLocalizer/1.0)'
URL_RE = re.compile(r"https?://[^\s\"'()<>\\]+")
IMG_EXT_RE = re.compile(r"\.(?:jpe?g|png|webp|gif|avif)(?![a-z0-9])", re.I)
SKIP_HOSTS = ('cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com', 'www.google.com',
              'maps.google.com', 'wa.me', 'schema.org', 'www.w3.org', 'api.open-meteo.com',
              'tile.openstreetmap.org', 'www.openstreetmap.org', 'mohamadalvinmakmun.github.io')
PROTECTED_RE = re.compile(r'(<script[^>]+application/ld\+json[^>]*>.*?</script>|<meta[^>]+(?:og:image|twitter:image)[^>]*>)', re.S | re.I)


def fetch(url):
    """Kembalikan (bytes, content_type). Dipisah supaya mudah dites."""
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': 'image/*,*/*;q=0.5'})
    last = None
    for _ in range(3):
        try:
            with urllib.request.urlopen(req, timeout=25) as r:
                data = r.read(20 * 1024 * 1024 + 1)
                if len(data) > 20 * 1024 * 1024:
                    raise ValueError('lebih dari 20 MB')
                return data, r.headers.get('Content-Type', '')
        except Exception as e:  # noqa
            last = e
    raise last


def is_candidate(url):
    host = re.match(r'https?://([^/]+)', url).group(1).lower()
    if any(host == h or host.endswith('.' + h) for h in SKIP_HOSTS):
        return False
    return bool(IMG_EXT_RE.search(url)) or host == 'encrypted-tbn0.gstatic.com'


def target_name(url):
    base = re.sub(r'\.[a-z0-9]{2,5}$', '', url.split('?')[0].rstrip('/').rsplit('/', 1)[-1], flags=re.I)
    slug = re.sub(r'[^a-z0-9]+', '-', base.lower()).strip('-')[:40] or 'img'
    return f"{slug}-{hashlib.sha1(url.encode()).hexdigest()[:8]}.webp"


def to_webp(data, max_w, quality):
    im = Image.open(io.BytesIO(data))
    im = ImageOps.exif_transpose(im)
    if getattr(im, 'is_animated', False):
        im.seek(0)
    has_alpha = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
    im = im.convert('RGBA' if has_alpha else 'RGB')
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, 'WEBP', quality=quality, method=6)
    return buf.getvalue()


def swap(text, mapping, prefix):
    """Ganti URL penuh saja (bukan potongan URL lain yang kebetulan berawalan sama)."""
    for raw in sorted(mapping, key=len, reverse=True):
        text = re.sub(re.escape(raw) + r'(?![^\s"\'()<>\\])', lambda m: f'{prefix}assets/img/{mapping[raw]}', text)
    return text


def source_files():
    files = [ROOT / 'index.html', ROOT / 'script.js']
    for d in ('wisata', 'kuliner', 'sejarah'):
        files += sorted((ROOT / d).glob('*.html'))
    return [f for f in files if f.exists()]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--dry-run', action='store_true')
    ap.add_argument('--max-width', type=int, default=1200)
    ap.add_argument('--quality', type=int, default=78)
    a = ap.parse_args()

    files = source_files()
    texts = {f: f.read_bytes().decode('utf-8') for f in files}
    raw_urls = sorted({u for t in texts.values() for u in URL_RE.findall(t) if is_candidate(u)})
    print(f'{len(raw_urls)} kandidat URL gambar di {len(files)} file.')
    if a.dry_run:
        for u in raw_urls: print('  ', u[:110])
        return

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    mapping, failed = {}, []

    def work(raw):
        url = html.unescape(raw)
        name = target_name(raw)
        dest = OUT_DIR / name
        if dest.exists():
            return raw, name, None
        try:
            data, ctype = fetch(url)
            if not ctype.lower().startswith('image/') or 'svg' in ctype.lower():
                return raw, None, f'bukan gambar raster ({ctype or "tanpa content-type"})'
            dest.write_bytes(to_webp(data, a.max_width, a.quality))
            return raw, name, None
        except Exception as e:  # noqa
            return raw, None, str(e)[:100]

    with ThreadPoolExecutor(6) as ex:
        for raw, name, err in ex.map(work, raw_urls):
            if name: mapping[raw] = name
            else: failed.append((raw, err))

    changed = 0
    for f, text in texts.items():
        is_js = f.suffix == '.js'
        rel_prefix = '' if (is_js or f.parent == ROOT) else '../'
        new = text
        if is_js:
            new = swap(new, mapping, '')
        else:
            parts = PROTECTED_RE.split(new)  # indeks ganjil = meta og:image / JSON-LD -> butuh URL absolut
            parts = [swap(part, mapping, SITE if i % 2 else rel_prefix) for i, part in enumerate(parts)]
            new = ''.join(parts)
        if new != text:
            f.write_bytes(new.encode('utf-8'))
            changed += 1

    print(f'Berhasil: {len(mapping)} gambar -> assets/img/ | file diubah: {changed}')
    if failed:
        print(f'\nGAGAL / dilewati ({len(failed)}), tetap memakai URL asli:')
        for raw, err in failed: print(f'  - {raw[:100]}  [{err}]')
    print('\nLangkah berikut: tes situs lokal, lalu naikkan VERSION di sw.js dan commit assets/img/.')


if __name__ == '__main__':
    sys.exit(main())
