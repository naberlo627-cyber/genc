"""Tüm illerin salonlarını tek kompakt dizinde toplar.

Salonlar sekmesi il il gezilirken her il için 4.6 MB'a varan tam veri
indirmek yerine bu dizin kullanılır: 1306 salon ~92 KB.
"""
import json, glob, os

def build(root='.'):
    salonlar = {}
    for f in glob.glob(os.path.join(root, 'data/cities/*.json')):
        try:
            d = json.load(open(f, encoding='utf-8'))
        except Exception:
            continue
        for e in d.get('events', []):
            city = (e.get('city') or '').strip()
            venue = (e.get('venue') or '').strip()
            if not city or not venue:
                continue
            k = (city, venue)
            row = salonlar.get(k)
            if row is None:
                salonlar[k] = {
                    'v': venue,
                    'c': city,
                    'd': (e.get('district') or '').strip(),
                    'n': 1,
                }
            else:
                row['n'] += 1
                if not row['d']:
                    row['d'] = (e.get('district') or '').strip()

    rows = sorted(salonlar.values(), key=lambda r: (r['c'], -r['n'], r['v']))
    out = {
        'generated_at': __import__('datetime').datetime.now(
            __import__('datetime').timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),
        'count': len(rows),
        'cities': len({r['c'] for r in rows}),
        'venues': rows,
    }
    path = os.path.join(root, 'data/salonlar.json')
    with open(path, 'w', encoding='utf-8') as fh:
        json.dump(out, fh, ensure_ascii=False, separators=(',', ':'))
    return path, out

if __name__ == '__main__':
    path, out = build(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    boyut = os.path.getsize(path) / 1024
    print(f'✓ {path}: {out["count"]} salon, {out["cities"]} il, {boyut:.1f} KB')
