#!/bin/sh
set -eu

# Inject the API URL into the served HTML at container start.
# When unset, the client uses its configured API URL.
if [ -n "${GATEWAY_URL:-}" ]; then
    sed -i "s|\$VITE_API_URL|${GATEWAY_URL}|g" /usr/share/nginx/html/index.html
fi

exec "$@"
