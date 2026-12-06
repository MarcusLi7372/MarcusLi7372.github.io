"""Builds ../index.html from site.html (photos are hosted in Supabase storage, bucket fgt)."""
import re, os
here = os.path.dirname(os.path.abspath(__file__))
s = open(os.path.join(here, 'site.html')).read()
title = re.search(r'<title>.*?</title>', s).group(0)
s = s.replace(title, '', 1)
html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="only light">
{title}
<meta name="description" content="Homemade cookies, muffins and seasonal bakes. Order Monday to Friday, pick up Saturday to Monday at Yonge and Steeles.">
<link rel="icon" href="https://exeupgnbqonkvcvseqmg.supabase.co/storage/v1/object/public/fgt/ig/logo.jpg">
<script>window.va=window.va||function(){{(window.vaq=window.vaq||[]).push(arguments)}};</script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body style="margin:0">
{s}
</body>
</html>
'''
open(os.path.join(here, '..', 'index.html'), 'w').write(html)
print(len(html) // 1024, 'KB')
