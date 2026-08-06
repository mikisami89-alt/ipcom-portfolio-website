import urllib.request
import re

partners = ['cisco', 'dell', 'microsoft', 'huawei', 'vmware', 'red hat', 'apc by schneider electric', 'axis communications', 'avaya', 'd-link', 'odoo', 'molex', 'panduit', 'milestone systems', 'poly', 'roxtec', 'symantec', 'zimbra', 'smart technologies']

result = {}
for p in partners:
    query = p.replace(' ', '+')
    url = f'https://worldvectorlogo.com/search/{query}'
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'})
        
        try:
            html = urllib.request.urlopen(req).read().decode('utf-8')
        except urllib.error.HTTPError as e:
            if e.code == 404:
                # Fallback to direct download link attempt or just print
                res = "NOT FOUND 404"
                print(f'{p}: {res}')
                continue
            else:
                raise e

        # Extract img src that matches either cdn.worldvectorlogo.com/logos/ or something similar
        match = re.search(r'https://cdn\.worldvectorlogo\.com/logos/[^\"]+\.svg', html)
        if match:
            print(f'{p}: {match.group(0)}')
        else:
            print(f'{p}: NOT FOUND IN HTML')
    except Exception as e:
        print(f'{p}: ERROR {e}')
