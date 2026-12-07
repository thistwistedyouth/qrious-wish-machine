#!/usr/bin/env bash
# The quick round. Run before every save to main: bash tools/check.sh
# GitHub runs it too, and stops the upload if the machine breaks one of its own promises.
set -u
cd "$(dirname "$0")/.."
fail=0
say() { echo "FAIL  $1"; fail=1; }
ok() { echo "PASS  $1"; }

pages=$(ls public/*.html 2>/dev/null)
scripts=$(ls public/*.js 2>/dev/null)

# 1. THE START CHECK: the page is there, and so is everything it asks for from its own folder.
[ -f public/index.html ] && [ -f public/style.css ] && [ -f public/gate.js ] && ok "The page, its styles and the safety gate are there." || say "public/index.html, public/style.css or public/gate.js is missing."
missing=0
for page in $pages; do
  for ref in $(grep -oE '(src|href)="[^"#:]+\.(css|js|html)"' "$page" | sed -E 's/^(src|href)="//; s/"$//' | sort -u); do
    [ -f "public/$ref" ] || { say "$page asks for $ref and it is not in public/."; missing=1; }
  done
  for id in $(grep -o 'href="#[^"]*"' "$page" | sed 's/href="#//; s/"//' | sort -u); do
    grep -q "id=\"$id\"" "$page" || { say "$page has a link to #$id and nothing has that name."; missing=1; }
  done
done
[ "$missing" -eq 0 ] && ok "Every file a page asks for is there, and every link inside a page lands."

# 2. No em dashes anywhere a person reads.
if grep -rIl $'\xe2\x80\x94' public docs tools .github ./*.md >/dev/null 2>&1; then say "An em dash was found: $(grep -rIl $'\xe2\x80\x94' public docs tools .github ./*.md | tr '\n' ' ')"; else ok "No em dashes."; fi

# 3. Nothing is loaded from another site: no script, style, font, picture, frame or player.
#    A plain link a visitor chooses to follow (a href) is not loading.
loaded=0
for f in $pages $scripts public/style.css; do
  if grep -Eqi '(src|action|data|poster|srcset)\s*=\s*["'"'"']?(https?:)?//' "$f"; then say "$f loads something from another site (src, action, data)."; loaded=1; fi
  if grep -Eqi '<link[^>]*href\s*=\s*["'"'"']?(https?:)?//' "$f"; then say "$f has a link tag that loads from another site."; loaded=1; fi
  if grep -Eqi '@import|url\(\s*["'"'"']?(https?:)?//' "$f"; then say "$f imports or loads a file from another site."; loaded=1; fi
  if grep -Eqi '<(iframe|embed|object|video|audio)\b' "$f"; then say "$f has a frame or a player. Videos and songs are links, never players."; loaded=1; fi
done
[ "$loaded" -eq 0 ] && ok "Nothing is loaded from anywhere else."

# 4. Nothing is sent, nothing is kept: no form, no request, no cookie, no storage, no analytics.
kept=0
for f in $pages $scripts; do
  if grep -Eqi '<form\b' "$f"; then say "$f has a form. The wish box is a field with no form: nothing typed is sent."; kept=1; fi
  if grep -Eq 'fetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|new Image\s*\(|importScripts|import\s*\(' "$f"; then say "$f can send or fetch something. The wish never leaves the screen."; kept=1; fi
  if grep -Eq 'document\.cookie|localStorage|sessionStorage|indexedDB|caches\.|serviceWorker' "$f"; then say "$f keeps something on the device. Nothing is kept."; kept=1; fi
  if grep -Eqi 'google-analytics|googletagmanager|gtag\(|plausible|matomo|hotjar|fbq\(|clarity\.ms|segment\.com|mixpanel' "$f"; then say "$f has analytics."; kept=1; fi
done
[ "$kept" -eq 0 ] && ok "No form, no request, no cookie, no storage, no analytics."

# 4b. The reading page from the one stop stays off the live site, and the front page is the booth.
if [ -f public/cards-to-check.html ] || [ -f public/check-data.js ]; then say "The reading page is back in public/. It was retired when the booth opened."; fi
grep -q 'id="wish"' public/index.html 2>/dev/null && ok "The front page is the booth." || say "public/index.html is not the booth: it has no wish slot."

# 5. No AI is called, ever.
if grep -rEqi 'api\.anthropic|api\.openai|generativelanguage|/v1/(chat|messages|completions)' public; then say "Something in public/ calls an AI. The machine never does."; else ok "No AI is called."; fi

# 6. Light: everything a visitor is sent stays under 200 kilobytes.
size=0
for f in $(find public -type f ! -name '.htaccess'); do size=$(( size + $(wc -c < "$f") )); done
if [ "$size" -lt 204800 ]; then ok "The machine weighs $(( (size + 512) / 1024 )) kilobytes (the most allowed is 200)."; else say "The machine weighs $(( size / 1024 )) kilobytes: over 200."; fi

# 7. Nothing that looks like a key or a password.
if grep -rInE '(password|passwd|secret|token|api[_-]?key)\s*[:=]\s*["'"'"']?[A-Za-z0-9/+_-]{8,}' public docs tools ./*.md 2>/dev/null | grep -v 'secrets\.' >/dev/null; then say "Something that looks like a key or password is in a file."; else ok "Nothing that looks like a key."; fi

# 8. THE SAFETY TESTS (docs/PLAN.md, section 6). Every save, every leg.
if command -v node >/dev/null 2>&1; then
  node tools/safety-test.js || fail=1
  # Every script must at least be read without an error.
  for f in $scripts; do node --check "$f" 2>/dev/null || say "$f has a mistake a browser would trip on."; done
else
  say "node is not installed, so the safety tests could not run. They must run before a save."
fi

# 9. The promise is on every page that takes a wish.
for page in $pages; do
  if grep -q 'id="wish"' "$page"; then
    grep -q 'Your wish never leaves this screen. Nothing is kept.' "$page" || say "$page takes a wish and does not carry the promise above the slot."
  fi
done

if [ "$fail" -eq 0 ]; then echo; echo "The quick round passed."; else echo; echo "The quick round FAILED."; exit 1; fi
