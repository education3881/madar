import re, html, sys, unicodedata

def served_text(path):
    raw = open(path, encoding='utf-8', errors='replace').read()
    # drop script/style content
    raw = re.sub(r'(?is)<script\b.*?</script>', '', raw)
    raw = re.sub(r'(?is)<style\b.*?</style>', '', raw)
    raw = re.sub(r'(?s)<!--.*?-->', '', raw)
    closed = re.sub(r'(?s)<[^>]*>', '', raw)       # closed up, no space inserted
    spaced = re.sub(r'(?s)<[^>]*>', ' ', raw)      # space-joined
    return html.unescape(closed), html.unescape(spaced)

if __name__ == '__main__':
    for p in sys.argv[1:]:
        c, s = served_text(p)
        print(p, 'closed', len(c), 'spaced', len(s))
