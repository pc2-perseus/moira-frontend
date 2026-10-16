#!/bin/sh
set -eu

# Inject the API URL into the served HTML at container start.
# When unset, the client uses its configured API URL.
if [ -n "${API_URL:-}" ]; then
    sed -i "s|\$API_URL|${API_URL}|g" /usr/share/nginx/html/index.html
fi

exec "$@"
