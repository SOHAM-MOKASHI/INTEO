import urllib.request
import re
import json

queries = ['luxury foyer', 'luxury living room', 'luxury dining room', 'luxury kitchen', 'luxury bedroom', 'luxury bathroom', 'walk in closet', 'home bar', 'wine cellar', 'home library', 'home theater', 'luxury patio', 'home gym', 'marble floor', 'crystal chandelier', 'console table', 'wall mirror', 'fine art gallery']

results = {}

for q in queries:
    try:
        req = urllib.request.Request(f'https://unsplash.com/s/photos/{q.replace(" ", "-")}', headers={'User-Agent': 'Mozilla/5.0'})
        html = urllib.request.urlopen(req).read().decode('utf-8')
        ids = re.findall(r'\"id\":\"([A-Za-z0-9_-]{10,12})\"', html)
        seen = set()
        unique_ids = [x for x in ids if not (x in seen or seen.add(x))]
        results[q] = unique_ids[:15]
    except Exception as e:
        print(f'Error fetching {q}: {e}')

with open('unsplash_ids.json', 'w') as f:
    json.dump(results, f, indent=2)
