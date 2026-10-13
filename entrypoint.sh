#!/bin/sh
set -eu

# Inject the gateway URL into the served HTML at container start.
# Falls back to the default relative /api route when GATEWAY_URL is unset,
# leaving the $VITE_API_URL placeholder in place (client then uses its own
# import.meta.env default).
if [ -n "${GATEWAY_URL:-}" ]; then
    sed -i "s|\$VITE_API_URL|${GATEWAY_URL}|g" /usr/share/nginx/html/index.html
fi

exec "$@"
