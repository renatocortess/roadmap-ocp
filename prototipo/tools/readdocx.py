import sys, zipfile, re, html
p = sys.argv[1]
z = zipfile.ZipFile(p)
x = z.read('word/document.xml').decode('utf-8')
x = re.sub(r'<w:tab[^>]*/>', '\t', x)
x = re.sub(r'<w:br[^>]*/>', '\n', x)
paras = re.findall(r'<w:p[ >].*?</w:p>', x, flags=re.S)
for para in paras:
    t = ''.join(re.findall(r'<w:t(?: [^>]*)?>(.*?)</w:t>', para, flags=re.S))
    print(html.unescape(t))
print('--- core ---')
print(re.sub(r'<[^>]+>', ' ', z.read('docProps/core.xml').decode('utf-8')))
