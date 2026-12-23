set -e
cd "$(dirname "$0")"
node monta.mjs ../canvas >/dev/null && node pecas.mjs ../canvas >/dev/null && node alturas.mjs ../canvas && node indice.mjs ../canvas && node fluxos.mjs | tail -2 && node contraste.mjs | tail -3
