"""Runs the published notebook's cells in order, in an empty folder, with the sample song and one take."""
import json, os, urllib.request, builtins
os.makedirs('n', exist_ok=True); os.chdir('n'); u = 'https://raw.githubusercontent.com/degsew4/amharic-dictionary/studio-updates/amharic_singer.ipynb'
builtins.input = lambda *a: ''; g = {'__name__': '__main__'}
for c in json.load(urllib.request.urlopen(u))['cells']:
    s = ''.join(c['source'])
    if c['cell_type'] != 'code' or '#@title 6' in s: continue
    s = s.replace('LENGTH = "שיר מלא"', 'LENGTH = "בית ופזמון"').replace('TAKES = 16', 'TAKES = 2'); print('=====', s.split('\n')[0], flush=True); exec(s, g)
print('NOTEBOOK OK', os.listdir('result'))
