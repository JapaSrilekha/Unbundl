import urllib.request

URL = 'http://127.0.0.1:8000'

print('Fetching', URL)
data = urllib.request.urlopen(URL, timeout=5).read().decode('utf-8', errors='replace')

checks = [
    ('nav', '<nav'),
    ('hero section', 'id="home"'),
    ('features section', 'class="features"'),
    ('about section', 'id="about"'),
    ('testimonials section', 'id="testimonials"'),
    ('pricing section', 'id="pricing"'),
    ('footer', 'class="site-footer"'),
    ('script tag', 'js/script.js'),
]

ok = True
for name, token in checks:
    found = token in data
    print(f'{name:18} ->', 'FOUND' if found else 'MISSING')
    ok = ok and found

print('\nLength:', len(data))
print('\nPreview (first 900 chars):\n')
print(data[:900])

if not ok:
    raise SystemExit('One or more checks failed')
print('\nSmoke test: OK')
