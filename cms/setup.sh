#!/usr/bin/env bash
# Sets up the local WordPress used to edit the site's content (SQLite, no MySQL needed).
# Needs PHP 8 with pdo_sqlite, WP-CLI and Node. Run from the repo root: bash cms/setup.sh
set -euo pipefail
cd "$(dirname "$0")/.."

WP_DIR=wordpress
PORT=8080
PASS=$(php -r 'echo bin2hex(random_bytes(8));')

if [ -e "$WP_DIR/wp-config.php" ]; then
  echo "WordPress is already set up in $WP_DIR. Start it with: npm run cms"
  exit 0
fi

wp core download --path="$WP_DIR" --locale=en_GB
tmp=$(mktemp -d)
curl -sSL -o "$tmp/sqlite.zip" https://downloads.wordpress.org/plugin/sqlite-database-integration.latest-stable.zip
unzip -q "$tmp/sqlite.zip" -d "$WP_DIR/wp-content/plugins/"
rm -r "$tmp"
sed -e "s#{SQLITE_IMPLEMENTATION_FOLDER_PATH}#' . __DIR__ . '/plugins/sqlite-database-integration#" \
    -e "s#{SQLITE_PLUGIN}#sqlite-database-integration/load.php#" \
    "$WP_DIR/wp-content/plugins/sqlite-database-integration/db.copy" > "$WP_DIR/wp-content/db.php"

wp config create --path="$WP_DIR" --dbname=futurearch --dbuser=unused --dbpass=unused --skip-check --extra-php <<'PHP'
define( 'DB_ENGINE', 'sqlite' );
define( 'DB_DIR', __DIR__ . '/wp-content/database/' );
define( 'DB_FILE', 'futurearch.sqlite' );
define( 'WP_ENVIRONMENT_TYPE', 'local' );
define( 'FUTUREARCH_NEXT_URL', 'http://localhost:3000' );
define( 'FUTUREARCH_REVALIDATE_SECRET', 'local-dev-secret' );
PHP

wp core install --path="$WP_DIR" --url="http://localhost:$PORT" --title=FutureARCH \
  --admin_user=admin --admin_password="$PASS" --admin_email=admin@futurearch.local --skip-email
wp plugin activate sqlite-database-integration --path="$WP_DIR"
wp plugin install advanced-custom-fields --activate --path="$WP_DIR"
wp plugin delete akismet hello --path="$WP_DIR" || true
wp rewrite structure '/%postname%/' --path="$WP_DIR"
wp option update timezone_string Europe/London --path="$WP_DIR"
wp post delete 1 2 3 --force --path="$WP_DIR" || true

mkdir -p "$WP_DIR/wp-content/mu-plugins"
ln -sf ../../../cms/futurearch-content.php "$WP_DIR/wp-content/mu-plugins/futurearch-content.php"
for slug in home about site-settings; do
  title=$(echo "$slug" | sed 's/-/ /; s/\b\(.\)/\u\1/g')
  wp post create --path="$WP_DIR" --post_type=page --post_status=publish --post_title="$title" --post_name="$slug" >/dev/null
done

node cms/export-content.mjs 2>/dev/null > "$WP_DIR/wp-content/seed-content.json"
wp eval-file cms/seed.php "$WP_DIR/wp-content/seed-content.json" --path="$WP_DIR"

[ -e .env.local ] || printf 'WORDPRESS_URL=http://127.0.0.1:%s\nREVALIDATE_SECRET=local-dev-secret\n' "$PORT" > .env.local

echo
echo "Done. Start WordPress with: npm run cms"
echo "Admin: http://localhost:$PORT/wp-admin   user: admin   password: $PASS"
