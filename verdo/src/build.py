import pathlib
R=pathlib.Path(__file__).resolve().parent;T=pathlib.Path('/home/claude/site-template')
s=(R/'site.html').read_text()
for k,f in [('REELFX_CSS','reelfx/reelfx.css'),('LEADFLOW_CSS','leadflow/leadflow.css'),('REELFX_JS','reelfx/reelfx.js'),('LEADFLOW_JS','leadflow/leadflow.js')]:
    s=s.replace('/*'+k+'*/',(T/f).read_text())
(R.parent/'index.html').write_text(s);print('built',len(s))
