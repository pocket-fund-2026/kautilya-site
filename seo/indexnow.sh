#!/bin/bash
# Submit every sitemap URL to IndexNow (Bing -> ChatGPT search). Run only after the key file is live.
set -e
H=www.kautilya-pe.com; K=1b0a10a6a5db684360bf7d8613ed3502
curl -s https://$H/sitemap.xml | grep -oE '<loc>[^<]+' | sed 's/<loc>//' | python3 -c "
import sys,json
u=[l.strip() for l in sys.stdin if l.strip()]
print(json.dumps({'host':'$H','key':'$K','keyLocation':'https://$H/$K.txt','urlList':u}))" | curl -s -o /dev/null -w "IndexNow HTTP %{http_code}\n" -X POST https://api.indexnow.org/indexnow -H 'Content-Type: application/json' -d @-
