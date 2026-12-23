#!/usr/bin/env python3
"""Bring catalog.json in line with the shop.

usage: sync.py --all A.txt B.txt ... --changed C.txt ...
  --all      every page of active products: handle, title, priceRangeV2.minVariantPrice.amount
  --changed  products changed since the last sync, with full details (see SYNC.md)
Each file holds one Shopify response containing a line that starts with {"data".
Exits 1 and writes nothing if the result looks wrong.
"""
import argparse, json, os, sys
a = argparse.ArgumentParser(); a.add_argument('--all', nargs='+', required=True); a.add_argument('--changed', nargs='*', default=[]); a = a.parse_args()
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'catalog.json')

def nodes(files):
    for f in files:
        line = next((l for l in open(f, encoding='utf-8') if l.lstrip().startswith('{"data"')), None)
        if line is None: sys.exit(f'STOP: no data in {f}')
        yield from json.loads(line)['data']['products']['nodes']

old = json.load(open(F, encoding='utf-8')); by = {p['h']: p for p in old}; report = []
live = {n['handle']: n for n in nodes(a.all)}
if len(live) < len(old) * .8: sys.exit(f'STOP: shop list has {len(live)} products, app has {len(old)}. Pages may be missing.')
for n in nodes(a.changed):
    if n['handle'] not in live or not n.get('onlineStoreUrl'): continue
    new = dict(h=n['handle'], t=n['title'], k=n['productType'], d=n['createdAt'][:10], b=n['description'],
        i=[m['preview']['image']['url'].split('/files/')[-1] for m in n['media']['nodes'] if m.get('preview') and m['preview'].get('image')],
        o=[o['name'].title() for o in n['options']],
        v=[[v['legacyResourceId'], v['title'], float(v['price']), float(v['compareAtPrice'] or 0), int(v['availableForSale'])] for v in n['variants']['nodes']],
        c=[c['handle'] for c in n['collections']['nodes']])
    p = by.get(n['handle'])
    if p is None: report.append('added: ' + n['title']); by[n['handle']] = new; continue
    names = dict(t='name', k='type', b='description', i='photos', o='options', v='price or stock', c='collections')
    diff = [w for k, w in names.items() if (set(p[k]) != set(new[k]) if k == 'c' else p[k] != new[k])]
    if diff: report.append(f"updated: {n['title']} ({', '.join(diff)})"); by[n['handle']] = new
for h in [h for h in by if h not in live]: report.append('removed: ' + by.pop(h)['t'])
off = [n['title'] for h, n in live.items() if h not in by or by[h]['t'] != n['title'] or not by[h]['v'] or abs(min(v[2] for v in by[h]['v']) - float(n['priceRangeV2']['minVariantPrice']['amount'])) > .001]
print('\n'.join(report) or 'no product changes'); print(f'{len(by)} products')
if off: print('STILL DIFFERENT, fetch full details for these with --changed:', off)
if report: json.dump(sorted(by.values(), key=lambda p: p['d'], reverse=True), open(F, 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False)
