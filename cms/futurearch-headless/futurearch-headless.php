<?php
/**
 * Plugin Name:       FutureARCH Headless
 * Description:       Turns this WordPress into the content editor for the FutureARCH Next.js website: blog, events, Our Work themes, every homepage and page section (text and photos), About page, contact details and privacy notice. Activate it, enter your website address under FutureARCH → Connection, and you are done.
 * Version:           1.4.0
 * Requires at least: 6.2
 * Requires PHP:      7.4
 * Author:            FutureARCH
 * License:           GPL-2.0-or-later
 * Text Domain:       futurearch-headless
 */

defined( 'ABSPATH' ) || exit;

define( 'FAH_FILE', __FILE__ );
define( 'FAH_DIR', plugin_dir_path( __FILE__ ) );
define( 'FAH_URL', plugin_dir_url( __FILE__ ) );
define( 'FAH_VERSION', '1.4.0' );

require FAH_DIR . 'includes/schema.php';
require FAH_DIR . 'includes/content-types.php';
require FAH_DIR . 'includes/fields.php';
require FAH_DIR . 'includes/connection.php';
require FAH_DIR . 'includes/headless.php';
require FAH_DIR . 'includes/starter-content.php';
require FAH_DIR . 'includes/home-sections.php';
require FAH_DIR . 'includes/page-sections.php';
require FAH_DIR . 'includes/dashboard.php';

register_activation_hook( __FILE__, 'fah_activate' );

/** Everything a fresh WordPress needs, done once on activation. */
function fah_activate() {
	fah_register_content_types();

	// The site reads /wp-json/…, which needs "pretty" permalinks.
	if ( ! get_option( 'permalink_structure' ) ) {
		update_option( 'permalink_structure', '/%postname%/' );
	}
	flush_rewrite_rules();

	fah_secret(); // generate the shared secret now, so it is ready to copy
	fah_import_starter_content();
}

register_deactivation_hook( __FILE__, 'flush_rewrite_rules' );
