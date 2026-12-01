#!/usr/bin/env bash
# Structural verification for the nicegrc-react migration.
# Ad-hoc by nature: there is no unit-test suite here. This asserts the things that
# can silently rot — the build pipeline, the extracted content, SPA deep links,
# and the Azure Static Web Apps deploy artifacts.
#   npm test   (alias: npm run verify)
set -u
# Resolve the project explicitly so a temp-dir copy still checks the real tree.
cd "${NICEGRC_DIR:-$HOME/Projects/nicegrc-react}" 2>/dev/null || { echo "cannot locate project"; exit 2; }

p=0 f=0
ok(){ printf '  \033[32mPASS\033[0m %s\n' "$1"; p=$((p+1)); }
no(){ printf '  \033[31mFAIL\033[0m %s\n' "$1"; f=$((f+1)); }
chk(){ if eval "$2"; then ok "$1"; else no "$1"; fi; }

echo "build"
if npm run build >/tmp/hermes-verify-build.log 2>&1; then ok "npm run build exits 0"
else no "npm run build"; tail -20 /tmp/hermes-verify-build.log; fi
for a in dist/index.html dist/staticwebapp.config.json dist/assets dist/images; do
  [ -e "$a" ] && ok "artifact $a" || no "artifact $a"
done
chk "title is WW_Nice.grc" "grep -q '<title>WW_Nice.grc</title>' dist/index.html"

echo "deploy wiring (Azure Static Web Apps)"
chk "SWA config ships to dist"      "test -f dist/staticwebapp.config.json"
chk "SWA navigationFallback set"    "grep -q navigationFallback dist/staticwebapp.config.json"
chk "SWA workflow uploads dist/"    "grep -qE 'output_location: *\"dist\"' .github/workflows/azure-static-web-apps.yml"
chk "SWA workflow does NOT skip build" "! grep -qE '^[[:space:]]*skip_app_build:' .github/workflows/azure-static-web-apps.yml"

echo "wiring"
chk "content script present"   "grep -q '\"content\"' package.json"
chk "test script present"      "grep -q '\"test\"' package.json"

echo "content"
n=$(ls src/content/*.html 2>/dev/null | wc -l | tr -d ' ')
<<<<<<< HEAD
[ "$n" = 17 ] && ok "17 fragments" || no "fragments = $n"
=======
[ "$n" = 21 ] && ok "21 fragments" || no "fragments = $n"
>>>>>>> dfdc479 (Rebuild nicegrc.com as a React + Tailwind v4 + shadcn/ui SPA)
r=$(grep -rhoE 'href="[^"]+\.html"' src/content 2>/dev/null | grep -v 'href="/' | wc -l | tr -d ' ')
[ "$r" = 0 ] && ok "no un-rewritten internal .html links" || no "$r residual .html links"
r=$(grep -rhoE 'src="images/' src/content 2>/dev/null | wc -l | tr -d ' ')
[ "$r" = 0 ] && ok "no relative image srcs" || no "$r relative image srcs"
m=0; for i in $(grep -rhoE 'src="/images/[^"]+"' src/content 2>/dev/null | sed 's/src="\///;s/"$//' | sort -u); do
  [ -f "public/$i" ] || { m=$((m+1)); echo "      missing: $i"; }; done
[ "$m" = 0 ] && ok "all referenced images exist" || no "$m missing images"
# every internal link must resolve to a page the site-map actually routes
dead=$(grep -rhoE 'href="/[^"#]+"' src/content 2>/dev/null | sed 's|href="/||; s/"$//' | sort -u \
  | comm -23 - <(grep -oE 'path: "/[^"]*"' src/lib/site-map.ts | sed 's|path: "/||; s/"$//' | sort -u))
[ -z "$dead" ] && ok "no dead internal links" || no "dead internal links: $(echo $dead)"

echo "ia"
chk "no drifted App.css import" "! grep -q App.css src/App.tsx src/main.tsx"
<<<<<<< HEAD
chk "site-map: 17 route entries"  "[ \"$(grep -cE '\{ slug: \"' src/lib/site-map.ts)\" = 17 ]"
chk "retired pages absent from map" "! grep -qE 'azure_iam|modern_grc|MoE|cicid-pipeline' src/lib/site-map.ts"
chk "extractor retires 4 pages"   "grep -q RETIRED scripts/extract-content.mjs"
chk "header drops duplicate nav"  "! grep -q NavLink src/components/layout/site-header.tsx"
chk "no duplicate page footer"    "! grep -q 'WW &middot;' src/pages/doc-page.tsx"
chk "html carries dark class"     "grep -q 'class=\"dark\"' index.html"
chk "single palette (no candidates)" "! grep -q 'data-theme=' src/index.css"
chk "Midnight ground token present"  "grep -q '#0e1220' src/index.css"
=======
chk "site-map: 21 nav items"    "[ \"$(grep -cE '\{ slug: \"' src/lib/site-map.ts)\" = 21 ]"
chk "site-map: 21 route paths"  "[ \"$(grep -c 'path: \"/' src/lib/site-map.ts)\" = 21 ]"
>>>>>>> dfdc479 (Rebuild nicegrc.com as a React + Tailwind v4 + shadcn/ui SPA)

echo "polish (alignment variant + restored legacy css)"
chk "doc-page opts into .docs-prose"           "grep -q docs-prose src/pages/doc-page.tsx"
chk "landing stays centered (no .docs-prose)"  "! grep -q docs-prose src/pages/home.tsx"
chk "Prose forwards a className"               "grep -q 'className' src/components/prose.tsx"
chk ".doc-prose.docs-prose rules exist"        "grep -qF '.doc-prose.docs-prose' src/index.css"
chk "figures/captions re-centered via :has"    "grep -qF 'center:has(> img)' src/index.css"
chk "link-list separators restored"            "grep -qF 'link-list a + a::before' src/index.css"
if grep -qF '/ ""' src/index.css; then ok "pipe carries empty alt-text (a11y)"
else no "pipe carries empty alt-text (a11y)"; fi

<<<<<<< HEAD
echo "images (dark theme)"
chk "both dark twins exist"       "test -f assets/image-overrides/hermesArch.svg && test -f assets/image-overrides/arch_diagram.svg"
chk "twins shipped to public"     "grep -q 'e8e5df' public/images/hermesArch.svg && grep -q 'e8e5df' public/images/arch_diagram.svg"
chk "comply_dotpie uses .svg twin" "grep -q 'arch_diagram.svg' src/content/comply_dotpie.html"
chk "no plate where a twin exists" "! grep -q 'data-plate' src/content/comply_dotpie.html && ! grep -q 'data-plate' src/content/hermes_architecture.html"
chk "superceded raster not shipped" "! test -f public/images/arch_diagram.png"
chk "no inline blend in content"  "! grep -rq 'mix-blend-mode' src/content"
chk "remaining raster keeps plate" "grep -q 'data-plate' src/content/hermes_tools.html"

=======
>>>>>>> dfdc479 (Rebuild nicegrc.com as a React + Tailwind v4 + shadcn/ui SPA)
echo "serve (SPA deep links via navigationFallback)"
node_modules/.bin/vite preview --port 4199 --strictPort >/tmp/hermes-verify-preview.log 2>&1 &
pid=$!; sleep 3
for u in / /grc_ops /nous_config-yaml /images/redditscreenshot.webp; do
  c=$(curl -s -o /dev/null -w '%{http_code}' "http://localhost:4199$u")
  [ "$c" = 200 ] && ok "GET $u -> 200" || no "GET $u -> $c"
done
kill $pid 2>/dev/null; wait $pid 2>/dev/null

echo; echo "$p passed, $f failed"
[ "$f" = 0 ] && { echo "RESULT: PASS"; exit 0; } || { echo "RESULT: FAIL"; exit 1; }
