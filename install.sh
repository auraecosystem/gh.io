python -m pip install -r requirements.txt
python -m pip install pypdf
bun add -g mkdnsite
mkdnsite ./content
# Browsers get HTML
curl http://localhost:3000

# AI agents get Markdown
curl -H "Accept: text/markdown" http://localhost:3000

# Any URL works with .md suffix
curl http://localhost:3000/docs/getting-started.md

# Auto-generated AI content index
curl http://localhost:3000/llms-full.txt
