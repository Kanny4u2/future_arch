<?php
/**
 * FutureARCH admin menu, the Connection screen, and telling the website to refresh after every save.
 */

defined( 'ABSPATH' ) || exit;

/** The Next.js website address, without a trailing slash. */
function fah_next_url() {
	$url = defined( 'FUTUREARCH_NEXT_URL' ) ? FUTUREARCH_NEXT_URL : get_option( 'fah_next_url', '' );
	return untrailingslashit( (string) $url );
}

/** Shared secret the website checks before refreshing. Created on first use. */
function fah_secret() {
	if ( defined( 'FUTUREARCH_REVALIDATE_SECRET' ) ) {
		return FUTUREARCH_REVALIDATE_SECRET;
	}
	$secret = get_option( 'fah_secret' );
	if ( ! $secret ) {
		$secret = wp_generate_password( 40, false );
		update_option( 'fah_secret', $secret, false );
	}
	return $secret;
}

/* ------------------------------------------------------------------ refresh the website after changes */

function fah_queue_refresh() {
	if ( ! fah_next_url() || ! empty( $GLOBALS['fah_importing'] ) ) {
		return;
	}
	if ( ! has_action( 'shutdown', 'fah_send_refresh' ) ) {
		add_action( 'shutdown', 'fah_send_refresh' ); // once, after every field is saved
	}
}

/** Ask the website to refresh. Returns [status code or 0, message]. */
function fah_send_refresh( $blocking = false ) {
	$res = wp_remote_post( fah_next_url() . '/api/revalidate', array(
		'blocking' => (bool) $blocking,
		'timeout'  => $blocking ? 15 : 3,
		'headers'  => array( 'x-revalidate-secret' => fah_secret() ),
	) );
	if ( ! $blocking ) {
		return array( 0, '' );
	}
	if ( is_wp_error( $res ) ) {
		return array( 0, $res->get_error_message() );
	}
	return array( (int) wp_remote_retrieve_response_code( $res ), '' );
}

add_action( 'save_post', function ( $id, $post ) {
	if ( wp_is_post_revision( $id ) || wp_is_post_autosave( $id ) || 'auto-draft' === $post->post_status ) {
		return;
	}
	fah_queue_refresh();
}, 20, 2 );
// a post going live or leaving "published" (incl. a scheduled post at its time, which WordPress publishes by itself)
add_action( 'transition_post_status', function ( $new, $old ) {
	if ( $new !== $old && ( 'publish' === $new || 'publish' === $old ) ) {
		fah_queue_refresh();
	}
}, 10, 2 );
foreach ( array( 'deleted_post', 'trashed_post', 'untrashed_post', 'edit_attachment' ) as $hook ) {
	add_action( $hook, 'fah_queue_refresh' );
}

/* ------------------------------------------------------------------ menu */

add_action( 'admin_menu', function () {
	// the menu opens on the start screen (dashboard.php); the technical set-up has its own screen for admins
	add_menu_page( 'FutureARCH', 'FutureARCH website', 'edit_pages', 'futurearch', 'fah_render_dashboard', 'dashicons-admin-site-alt3', 3 );
	add_submenu_page( 'futurearch', 'Edit the website', 'Start here', 'edit_pages', 'futurearch', 'fah_render_dashboard' );
} );

// After Homepage and Other pages (added at priority 20), so the menu reads:
// Start here, Homepage, Other pages, About page, Site settings, Privacy Notice, then Connection (admins).
add_action( 'admin_menu', function () {

	// Direct links to the pages that hold the website's fields. The homepage is not one of them any more:
	// FutureARCH → Homepage (home-sections.php) edits every homepage section.
	global $submenu;
	foreach ( fah_field_pages() as $slug => $title ) {
		$page = 'home' === $slug ? null : get_page_by_path( $slug );
		if ( $page ) {
			$submenu['futurearch'][] = array( 'About' === $title ? 'About page' : $title, 'edit_pages', get_edit_post_link( $page->ID, 'raw' ) );
		}
	}
	$privacy = get_page_by_path( 'privacy' );
	if ( $privacy ) {
		$submenu['futurearch'][] = array( 'Privacy Notice', 'edit_pages', get_edit_post_link( $privacy->ID, 'raw' ) );
	}
	add_submenu_page( 'futurearch', 'Connection', 'Connection (set-up)', 'manage_options', 'futurearch-connection', 'fah_render_connection' );
}, 30 );

/* ------------------------------------------------------------------ actions from the Connection screen */

add_action( 'admin_post_fah_save', function () {
	check_admin_referer( 'fah_save_connection' );
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Not allowed.' );
	}
	$url = esc_url_raw( trim( wp_unslash( $_POST['next_url'] ?? '' ) ) ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
	update_option( 'fah_next_url', untrailingslashit( $url ) );
	update_option( 'fah_redirect', empty( $_POST['redirect'] ) ? '0' : '1' );
	fah_back( 'saved' );
} );

add_action( 'admin_post_fah_test', function () {
	check_admin_referer( 'fah_test_connection' );
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Not allowed.' );
	}
	list( $code, $error ) = fah_send_refresh( true );
	set_transient( 'fah_test_result', array( $code, $error ), 60 );
	fah_back( 'tested' );
} );

add_action( 'admin_post_fah_new_secret', function () {
	check_admin_referer( 'fah_new_secret' );
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Not allowed.' );
	}
	delete_option( 'fah_secret' );
	fah_secret();
	fah_back( 'secret' );
} );

add_action( 'admin_post_fah_replace', function () {
	check_admin_referer( 'fah_replace' );
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Not allowed.' );
	}
	set_transient( 'fah_import_result', fah_import_starter_content( true ), 60 );
	fah_queue_refresh();
	fah_back( 'imported' );
} );

add_action( 'admin_post_fah_import', function () {
	check_admin_referer( 'fah_import' );
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Not allowed.' );
	}
	set_transient( 'fah_import_result', fah_import_starter_content(), 60 );
	fah_queue_refresh();
	fah_back( 'imported' );
} );

function fah_back( $done ) {
	wp_safe_redirect( add_query_arg( array( 'page' => 'futurearch-connection', 'done' => $done ), admin_url( 'admin.php' ) ) );
	exit;
}

/* ------------------------------------------------------------------ the Connection screen */

function fah_render_connection() {
	$next     = fah_next_url();
	$locked   = defined( 'FUTUREARCH_NEXT_URL' );
	$redirect = '1' === get_option( 'fah_redirect', '1' );
	$done     = sanitize_key( $_GET['done'] ?? '' ); // phpcs:ignore WordPress.Security.NonceVerification
	$env      = 'WORDPRESS_URL=' . untrailingslashit( home_url() ) . "\nREVALIDATE_SECRET=" . fah_secret();
	$is_admin = current_user_can( 'manage_options' );
	?>
	<div class="wrap fah-wrap">
		<h1>FutureARCH website</h1>
		<p class="fah-lead">This WordPress is the editor for your website. Content you save here appears on the website on its next page load.</p>

		<?php fah_render_notice( $done ); ?>

		<?php if ( $is_admin ) : ?>
		<div class="fah-card">
			<h2><span class="fah-step">1</span> Your website address</h2>
			<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
				<?php wp_nonce_field( 'fah_save_connection' ); ?>
				<input type="hidden" name="action" value="fah_save">
				<p>
					<label for="fah-next-url" class="fah-label">Address of the Next.js website</label>
					<input type="url" id="fah-next-url" name="next_url" class="regular-text" placeholder="https://futurearch.org" value="<?php echo esc_attr( $next ); ?>" <?php disabled( $locked ); ?> required>
					<?php if ( $locked ) : ?><span class="description">Set in wp-config.php.</span><?php endif; ?>
				</p>
				<p>
					<label><input type="checkbox" name="redirect" value="1" <?php checked( $redirect ); ?>> Send visitors of this WordPress address to the website</label><br>
					<span class="description">Recommended. WordPress then works only as the editor; logged-in previews of drafts still open here.</span>
				</p>
				<?php submit_button( 'Save', 'primary', 'submit', false ); ?>
			</form>
		</div>

		<div class="fah-card">
			<h2><span class="fah-step">2</span> Paste these into your website's settings</h2>
			<p>On Hostinger: <strong>hPanel → Websites → your Next.js app → Node.js → Environment variables</strong>. Add these two, then <strong>redeploy</strong> the app once.</p>
			<pre class="fah-env" id="fah-env"><?php echo esc_html( $env ); ?></pre>
			<p>
				<button type="button" class="button button-primary fah-copy" data-copy="#fah-env">Copy both lines</button>
				<span class="fah-copied" hidden>Copied</span>
			</p>
			<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" class="fah-inline">
				<?php wp_nonce_field( 'fah_new_secret' ); ?>
				<input type="hidden" name="action" value="fah_new_secret">
				<button class="button-link fah-danger" type="submit" onclick="return confirm('Make a new secret? The website stops refreshing until you paste it and redeploy.')">Make a new secret</button>
				<span class="description">Only if the old one leaked. You will need to paste and redeploy again.</span>
			</form>
		</div>

		<div class="fah-card">
			<h2><span class="fah-step">3</span> Check the connection</h2>
			<p>After the redeploy, press the button. It asks the website to refresh, using the secret above.</p>
			<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
				<?php wp_nonce_field( 'fah_test_connection' ); ?>
				<input type="hidden" name="action" value="fah_test">
				<?php submit_button( 'Test connection', 'secondary', 'submit', false, $next ? array() : array( 'disabled' => 'disabled' ) ); ?>
				<?php if ( ! $next ) : ?><span class="description">Save your website address first.</span><?php endif; ?>
			</form>
		</div>
		<?php endif; ?>

		<div class="fah-card">
			<h2>Edit the website</h2>
			<ul class="fah-links">
				<?php
				$links = array();
				foreach ( array( 'home' => 'Homepage: hero, intro, closing band', 'about' => 'About page: founder, vision, mission', 'site-settings' => 'Site settings: contact details, social media, footer', 'privacy' => 'Privacy Notice' ) as $slug => $label ) {
					$p = get_page_by_path( $slug );
					if ( $p ) {
						$links[] = array( get_edit_post_link( $p->ID ), $label );
					}
				}
				$links[] = array( admin_url( 'edit.php' ), 'Blog posts' );
				$links[] = array( admin_url( 'edit.php?post_type=fa_event' ), 'Events' );
				$links[] = array( admin_url( 'edit.php?post_type=fa_theme' ), 'Our Work themes' );
				foreach ( $links as $l ) {
					printf( '<li><a href="%s">%s</a></li>', esc_url( $l[0] ), esc_html( $l[1] ) );
				}
				?>
			</ul>
			<?php if ( $is_admin ) : ?>
			<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
				<?php wp_nonce_field( 'fah_import' ); ?>
				<input type="hidden" name="action" value="fah_import">
				<button class="button" type="submit">Restore missing starter content</button>
				<span class="description">Recreates deleted website pages and fills empty fields with the original text. Never overwrites what you have written.</span>
			</form>
			<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" style="margin-top:12px">
				<?php wp_nonce_field( 'fah_replace' ); ?>
				<input type="hidden" name="action" value="fah_replace">
				<button class="button" type="submit">Replace with the website's current content</button>
				<span class="description">Sets Home, Homepage, Other pages, About, Site settings and Events to the text and photos the website ships with, overwriting edits made here. Events the website no longer lists go to the Bin, where they can be restored.</span>
			</form>
			<?php endif; ?>
		</div>
	</div>
	<?php
}

function fah_render_notice( $done ) {
	$msg  = '';
	$type = 'success';
	if ( 'saved' === $done ) {
		$msg = 'Saved.';
	} elseif ( 'secret' === $done ) {
		$msg  = 'New secret created. Paste the two lines into your website settings again and redeploy.';
		$type = 'warning';
	} elseif ( 'imported' === $done ) {
		$r   = get_transient( 'fah_import_result' );
		$msg = $r ? implode( ' ', $r ) : 'Done.';
	} elseif ( 'tested' === $done ) {
		list( $code, $error ) = get_transient( 'fah_test_result' ) ?: array( 0, 'No result.' );
		if ( 200 === $code ) {
			$msg = 'Connected. The website accepted the refresh, so your edits will appear on it.';
		} elseif ( 401 === $code ) {
			$msg  = 'The website answered, but the secret does not match. Paste the two lines from step 2 into the website settings again and redeploy.';
			$type = 'error';
		} elseif ( 404 === $code ) {
			$msg  = 'The website answered, but it does not have the refresh address yet. Redeploy the latest version of the Next.js app.';
			$type = 'error';
		} elseif ( $code ) {
			$msg  = "The website answered with an error ($code). Check that the app is running, then try again.";
			$type = 'error';
		} else {
			$msg  = 'Could not reach the website' . ( $error ? ": $error" : '.' ) . ' Check the address in step 1.';
			$type = 'error';
		}
	}
	if ( $msg ) {
		printf( '<div class="notice notice-%s"><p>%s</p></div>', esc_attr( $type ), esc_html( $msg ) );
	}
}

/* A reminder on the dashboard until the website address is set. */
add_action( 'admin_notices', function () {
	$screen = get_current_screen();
	if ( fah_next_url() || ! current_user_can( 'manage_options' ) || ( $screen && false !== strpos( (string) $screen->id, 'futurearch-connection' ) ) ) {
		return;
	}
	printf(
		'<div class="notice notice-info"><p><strong>FutureARCH:</strong> connect this WordPress to your website. <a href="%s">Open FutureARCH → Connection</a></p></div>',
		esc_url( admin_url( 'admin.php?page=futurearch-connection' ) )
	);
} );
