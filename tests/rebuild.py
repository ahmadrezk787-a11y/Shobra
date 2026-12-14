import io, re, sys

def build(src_path, out_path, script_name, collection=None, uid='demo-uid'):
    src = io.open(src_path, encoding='utf-8').read()
    if collection is None:
        m = re.search(r'db\.collection\("([^"]+)"\)', src)
        collection = m.group(1) if m else 'clinic'
    base = re.sub(r'<script src="https://www\.gstatic\.com/firebasejs/[^"]*"></script>\s*', '', src)
    inject = ('<head>\n'
              '    <script>window.__HARNESS_COLLECTION=%r;window.__HARNESS_UID=%r;</script>\n'
              '    <script src="mock-firebase.js"></script>\n'
              '    <script src="seed.js"></script>\n'
              '    <script>window.__mock.autoSignIn(window.__HARNESS_UID);</script>') % (collection, uid)
    out = base.replace('<head>', inject, 1)
    out = out.replace('</body>', '<script src="%s"></script>\n</body>' % script_name, 1)
    io.open(out_path, 'w', encoding='utf-8').write(out)
    return collection, len(out)

if __name__ == '__main__':
    src, out, script = sys.argv[1], sys.argv[2], sys.argv[3]
    coll, size = build(src, out, script)
    print('collection', coll, '->', out, size, 'bytes')
