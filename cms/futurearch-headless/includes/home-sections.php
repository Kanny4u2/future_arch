<?php
/**
 * FutureARCH → Homepage: every homepage section's text, links, lists and images.
 *
 * The website ships with its own content (content/home-sections.ts, bundled here as data/content.json →
 * homeSections). This screen stores only the edits, as one JSON document in the option below, and the website
 * lays them over its own content. An empty field therefore always shows the website's text, never a blank.
 *
 * Read by the website at /wp-json/futurearch/v1/home-sections.
 */

defined( 'ABSPATH' ) || exit;

const FAH_HOME_OPTION = 'fah_home_sections';

/** The website's built-in homepage content: the shape the editor follows and the placeholder text it shows. */
function fah_home_defaults() {
	$data = fah_starter_data();
	return is_array( $data['homeSections'] ?? null ) ? $data['homeSections'] : array();
}

/** The saved edits (an array, possibly empty). */
function fah_home_edits() {
	$raw  = get_option( FAH_HOME_OPTION, '' );
	$json = is_string( $raw ) && '' !== $raw ? json_decode( $raw, true ) : null;
	return is_array( $json ) ? $json : array();
}

/* ------------------------------------------------------------------ REST: what the website reads */

add_action( 'rest_api_init', function () {
	register_rest_route( 'futurearch/v1', '/home-sections', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true', // public content, the same as the pages it fills
		'callback'            => function () {
			$edits = fah_home_edits();
			// an empty JSON object, not an empty list, so the website always gets the same shape
			return rest_ensure_response( $edits ? $edits : new stdClass() );
		},
	) );
} );

/* ------------------------------------------------------------------ cleaning what the editor sends */

/** Fields that hold a link or an image address. */
function fah_home_is_url_key( $key ) {
	return in_array( $key, array( 'href', 'src', 'image', 'photo' ), true );
}

/**
 * Keeps only the fields the website knows (the shape of the defaults), with safe values:
 * plain text, numbers, and links/images that are site-relative ("/images/…", "#services") or http(s).
 */
function fah_home_clean( $value, $default, $key = '' ) {
	if ( is_array( $default ) && array_keys( $default ) === range( 0, count( $default ) - 1 ) ) {
		// a list: every row follows the shape of the first default row
		if ( ! is_array( $value ) ) {
			return null;
		}
		$template = $default[0] ?? '';
		$out      = array();
		foreach ( array_values( $value ) as $row ) {
			$clean = fah_home_clean( $row, $template, $key );
			if ( null !== $clean ) {
				$out[] = $clean;
			}
		}
		return $out;
	}
	if ( is_array( $default ) ) {
		if ( ! is_array( $value ) ) {
			return null;
		}
		$out = array();
		foreach ( $default as $k => $d ) {
			if ( array_key_exists( $k, $value ) ) {
				$clean = fah_home_clean( $value[ $k ], $d, (string) $k );
				if ( null !== $clean ) {
					$out[ $k ] = $clean;
				}
			}
		}
		return $out;
	}
	if ( is_int( $default ) || is_float( $default ) ) {
		return is_numeric( $value ) ? 0 + $value : '';
	}
	if ( ! is_scalar( $value ) ) {
		return null;
	}
	$value = trim( (string) $value );
	if ( fah_home_is_url_key( $key ) ) {
		if ( '' === $value ) {
			return '';
		}
		if ( preg_match( '#^(/|\#|\?)#', $value ) ) {
			return sanitize_text_field( $value ); // site-relative: an image in the website's public/ folder, an anchor or a query
		}
		return esc_url_raw( $value, array( 'http', 'https', 'mailto', 'tel' ) );
	}
	return sanitize_textarea_field( $value );
}

/* ------------------------------------------------------------------ saving */

add_action( 'admin_post_fah_save_home', function () {
	check_admin_referer( 'fah_save_home' );
	if ( ! current_user_can( 'edit_pages' ) ) {
		wp_die( 'Not allowed.' );
	}
	$posted = json_decode( wp_unslash( (string) ( $_POST['sections'] ?? '' ) ), true );
	$clean  = is_array( $posted ) ? fah_home_clean( $posted, fah_home_defaults() ) : array();
	update_option( FAH_HOME_OPTION, wp_json_encode( $clean ? $clean : new stdClass() ), false );
	fah_queue_refresh();
	$tab = sanitize_key( (string) ( $_POST['tab'] ?? '' ) );
	wp_safe_redirect( add_query_arg( array( 'page' => 'futurearch-home', 'saved' => 1, 'tab' => $tab ), admin_url( 'admin.php' ) ) );
	exit;
} );

/* ------------------------------------------------------------------ the screen */

add_action( 'admin_menu', function () {
	add_submenu_page( 'futurearch', 'Homepage', 'Homepage', 'edit_pages', 'futurearch-home', 'fah_render_home_sections', 1 );
}, 20 );

/*
 * The old Home page screen (a few fields for the hero, "Who we are" and the closing band) is replaced by this
 * one. Anyone who opens it, from Pages or an old bookmark, lands here instead, so there is one homepage editor.
 */
add_action( 'load-post.php', function () {
	$id   = (int) ( $_GET['post'] ?? 0 ); // phpcs:ignore WordPress.Security.NonceVerification
	$home = get_page_by_path( 'home' );
	if ( $home && $id === (int) $home->ID ) {
		wp_safe_redirect( admin_url( 'admin.php?page=futurearch-home' ) );
		exit;
	}
} );

add_action( 'admin_enqueue_scripts', function ( $hook ) {
	if ( false === strpos( $hook, 'futurearch-home' ) ) {
		return;
	}
	wp_enqueue_media();
	wp_enqueue_style( 'fah-home', FAH_URL . 'assets/home-sections.css', array(), FAH_VERSION );
	wp_enqueue_script( 'fah-home', FAH_URL . 'assets/home-sections.js', array( 'jquery' ), FAH_VERSION, true );
} );

function fah_render_home_sections() {
	$defaults = fah_home_defaults();
	$site     = untrailingslashit( (string) fah_next_url() );
	?>
	<div class="wrap fah-home">
		<h1>Homepage</h1>
		<p class="fah-lead">
			Every text, link, list and photo on the homepage, section by section. Each field shows what the website
			shows now: change what you need and press <strong>Save changes</strong>; the website shows it on its next
			page load. To go back to the website's original text for a field, empty it and save.
		</p>
		<?php if ( ! empty( $_GET['saved'] ) ) : // phpcs:ignore WordPress.Security.NonceVerification ?>
			<div class="notice notice-success is-dismissible"><p>Saved. The homepage will show your changes on its next load.</p></div>
		<?php endif; ?>
		<?php if ( ! $defaults ) : ?>
			<div class="notice notice-error"><p>This copy of the plugin has no homepage content bundled. Rebuild it with <code>npm run cms:plugin</code>.</p></div>
		<?php else : ?>
			<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" id="fah-home-form">
				<?php wp_nonce_field( 'fah_save_home' ); ?>
				<input type="hidden" name="action" value="fah_save_home">
				<input type="hidden" name="tab" value="">
				<textarea name="sections" hidden></textarea>
				<div id="fah-home-editor"
					data-defaults="<?php echo esc_attr( wp_json_encode( $defaults ) ); ?>"
					data-values="<?php echo esc_attr( wp_json_encode( fah_home_edits() ) ); ?>"
					data-site="<?php echo esc_attr( $site ); ?>"
					data-tab="<?php echo esc_attr( sanitize_key( (string) ( $_GET['tab'] ?? '' ) ) ); // phpcs:ignore WordPress.Security.NonceVerification ?>"<?php echo function_exists( 'fah_editor_attrs' ) ? fah_editor_attrs( 'home' ) : ''; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped inside ?>></div>
				<p class="submit fah-home-submit">
					<button type="submit" class="button button-primary button-large">Save changes</button>
				</p>
			</form>
		<?php endif; ?>
	</div>
	<?php
}
