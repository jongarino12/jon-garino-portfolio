"""Builds each project's case-study/index.html from its README.md.
Run from the repo root: python3 tools/build_case_studies.py"""
import html, re
import markdown

SITE = 'https://jongarino12.github.io/jon-garino-portfolio/'
P = [  # folder, name, kind, screenshot, demo address (from the case study page)
    ('bone-health-venture', 'Bone Health Prototype', 'Concept venture', 'bone', '../#prototype/demo'),
    ('orthopath', 'OrthoPath', 'Concept prototype', 'ortho', '../'),
    ('utilization-intelligence', 'Patient Utilization Intelligence Hub', 'Payer operations', 'ui', '../'),
    ('simpletherapy-product-hub', 'SimpleTherapy Work Samples', 'Product operations', 'st', '../'),
    ('product-marketing-hub', 'Product Marketing Hub', 'Product marketing', 'pmh', '../'),
]
T = open('tools/case_study_template.html', encoding='utf8').read()
import os
for i, (d, name, kind, img, demo) in enumerate(P):
    parts = re.split(r'^## ', open(f'{d}/README.md', encoding='utf8').read(), flags=re.M)
    lead = [b for b in parts[0].split('\n\n') if b.strip() and not b.startswith(('#', '**Live', '**Background', '!['))][0].strip()
    secs = ''
    for s in parts[1:]:
        h, body = s.split('\n', 1)
        secs += f'<section><h2>{html.escape(h.strip())}</h2><div>{markdown.markdown(body.strip())}</div></section>\n'
    nd, nn = P[(i + 1) % len(P)][:2]
    page = T
    for k, v in dict(NAME=html.escape(name), KIND=kind, LEAD=html.escape(lead), IMG=img, DEMO=demo, SECTIONS=secs,
                     NEXT_URL=f'../../{nd}/case-study/', NEXT=html.escape(nn), URL=f'{SITE}{d}/case-study/', SITE=SITE).items():
        page = page.replace('{{' + k + '}}', v)
    assert '{{' not in page
    os.makedirs(f'{d}/case-study', exist_ok=True)
    open(f'{d}/case-study/index.html', 'w', encoding='utf8').write(page)
    print(d, len(parts) - 1, 'sections')
