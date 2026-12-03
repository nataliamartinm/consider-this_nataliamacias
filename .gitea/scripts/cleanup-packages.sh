#!/usr/bin/env bash
# Elimina versiones antiguas de una imagen del registro de contenedores de Gitea.
# Conserva las <KEEP> más recientes y nunca borra 'latest', 'main', 'buildcache',
# los tags móviles de serie (2.x) ni las versiones semánticas de release (1.2 / 1.2.3). Las RC (1.2.3-rc.1) y los
# SHA sí se eliminan por antigüedad.
#
# Uso: cleanup-packages.sh <paquete> <versiones-a-conservar>
# Requiere: GITEA_API (http://host/api/v1), OWNER y TOKEN (scope write:package).
set -euo pipefail

PKG="$1"
KEEP="$2"
AUTH="Authorization: token ${TOKEN}"

versions=$(
  page=1
  while :; do
    batch=$(curl -fsS -H "$AUTH" "${GITEA_API}/packages/${OWNER}?type=container&q=${PKG}&limit=50&page=${page}")
    [ "$(jq 'length' <<<"$batch")" -eq 0 ] && break
    jq -c --arg pkg "$PKG" '.[] | select(.name == $pkg)' <<<"$batch"
    page=$((page + 1))
  done | jq -rs '
    map(select(.version != "latest" and .version != "main" and .version != "buildcache"
               and (.version | test("^sha256:|^[0-9]+[.]x$|^[0-9]+[.][0-9]+([.][0-9]+)?$") | not)))
    | sort_by(.created_at) | reverse | .['"$KEEP"':] | .[].version'
)

if [ -z "$versions" ]; then
  echo "No hay versiones antiguas de ${PKG} que eliminar."
  exit 0
fi

while read -r v; do
  echo "Eliminando ${PKG}:${v}"
  curl -fsS -X DELETE -H "$AUTH" "${GITEA_API}/packages/${OWNER}/container/${PKG}/${v}"
done <<<"$versions"
