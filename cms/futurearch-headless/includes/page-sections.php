<?php
/**
 * FutureARCH → Other pages: the inner pages' text, links, lists and photos, page by page.
 *
 * Works like the Homepage editor (home-sections.php): the website ships with its own content
 * (content/page-sections.ts, bundled as data/content.json → pageSections), this screen stores only the edits
 * (one option per page), and the website lays them over its own content, so an empty field never blanks a page.
 *
 * Read by the website at /wp-json/futurearch/v1/page-sections/<page>.
 */

defined( 'ABSPATH' ) || exit;

/** Names for the page switcher, in menu order. Pages the website adds later appear under their key. */
function fah_page_names() {
	return array(
		'site'              => 'Site-wide: menu, footer, contact form, search engines',
		'about'             => 'About',
		'our-approach'      => 'Our Approach',
		'our-focus'         => 'Our Focus',
		'pillar'            => 'Pillar pages',
		'research'          => 'Research',
		'knowledge'         => 'Knowledge Hub',
		'sdg'               => 'SDGs',
		'academy'           => 'Academy',
		'work-with-us'      => 'Work With Us',
		'visits'            => 'Visits gallery',
		'global-engagement' => 'Global Engagement',
		'global-dialogue'   => 'Global Dialogue',
		'donate'            => 'Support Our Mission',
		'events'            => 'Events',
		'work'              => 'Our Work',
		'blog'              => 'Blog',
		'contact'           => 'Contact',
		'leadership'        => 'Leadership',
	);
}

/** Where each editable page is on the website, for "View on website". */
function fah_page_paths() {
	return array(
		'home'              => '/',
		'site'              => '/',
		'about'             => '/about',
		'our-approach'      => '/our-approach',
		'our-focus'         => '/our-focus',
		'pillar'            => '/our-focus/housing-finance',
		'research'          => '/research',
		'knowledge'         => '/knowledge',
		'sdg'               => '/sdg',
		'academy'           => '/academy',
		'work-with-us'      => '/work-with-us',
		'visits'            => '/events#visits',
		'global-engagement' => '/global-engagement',
		'global-dialogue'   => '/global-dialogue',
		'donate'            => '/donate',
		'events'            => '/events',
		'work'              => '/work',
		'blog'              => '/blog',
		'contact'           => '/contact',
		'leadership'        => '/about/leadership',
	);
}

/** The website's pages, for the link picker in every link field: address => name. */
function fah_site_pages() {
	$pages = array(
		'/'                                  => 'Homepage',
		'/about'                             => 'About',
		'/about/leadership'                  => 'Leadership & governance',
		'/our-approach'                      => 'Our Approach',
		'/our-focus'                         => 'Our Focus (seven pillars)',
		'/research'                          => 'Research & policy',
		'/knowledge'                         => 'Knowledge Hub',
		'/sdg'                               => 'Sustainable Development Goals',
		'/academy'                           => 'FutureARCH Academy',
		'/work-with-us'                      => 'Work With Us',
		'/global-engagement'                 => 'Global Engagement',
		'/global-dialogue'                   => 'Global Dialogue',
		'/events'                            => 'Events',
		'/work'                              => 'Our Work',
		'/blog'                              => 'Blog',
		'/donate'                            => 'Support Our Mission',
		'/contact'                           => 'Contact',
		'/contact?topic=working-together'    => 'Contact: collaboration enquiry',
		'/contact?topic=research'            => 'Contact: research',
		'/contact?topic=support'             => 'Contact: funding and sponsorship',
		'/contact?topic=summer-school'       => 'Contact: summer school',
		'/contact?topic=events'              => 'Contact: events',
		'/contact?topic=training'            => 'Contact: training',
		'/privacy'                           => 'Privacy Notice',
	);
	$data = fah_starter_data();
	foreach ( (array) ( $data['pageSections']['pillar'] ?? array() ) as $slug => $pillar ) {
		if ( 'labels' !== $slug && is_array( $pillar ) && ! empty( $pillar['name'] ) ) {
			$pages[ '/our-focus/' . $slug ] = 'Pillar: ' . $pillar['name'];
		}
	}
	$out = array();
	foreach ( $pages as $path => $label ) {
		$out[] = array( 'path' => $path, 'label' => $label );
	}
	return $out;
}

/** The attributes the editor script reads: link picker pages and the "View on website" address. */
function fah_editor_attrs( $page ) {
	$site  = untrailingslashit( (string) fah_next_url() );
	$paths = fah_page_paths();
	$view  = $site && isset( $paths[ $page ] ) ? $site . $paths[ $page ] : '';
	return sprintf( ' data-pages="%s" data-view="%s"', esc_attr( wp_json_encode( fah_site_pages() ) ), esc_attr( $view ) );
}

/** Every page the website ships with: key => built-in content. */
function fah_page_defaults_all() {
	$data = fah_starter_data();
	return is_array( $data['pageSections'] ?? null ) ? $data['pageSections'] : array();
}

function fah_page_defaults( $page ) {
	$all = fah_page_defaults_all();
	return is_array( $all[ $page ] ?? null ) ? $all[ $page ] : array();
}

function fah_page_option( $page ) {
	return 'fah_page_' . sanitize_key( $page );
}

function fah_page_edits( $page ) {
	$raw  = get_option( fah_page_option( $page ), '' );
	$json = is_string( $raw ) && '' !== $raw ? json_decode( $raw, true ) : null;
	return is_array( $json ) ? $json : array();
}

/** Clears every page's edits, so each page shows the website's own content again (the "Replace" button). */
function fah_page_reset_all() {
	foreach ( array_keys( fah_page_defaults_all() ) as $page ) {
		delete_option( fah_page_option( $page ) );
	}
}

/* ------------------------------------------------------------------ REST: what the website reads */

add_action( 'rest_api_init', function () {
	register_rest_route( 'futurearch/v1', '/page-sections/(?P<page>[a-z0-9-]+)', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true', // public content, the same as the pages it fills
		'callback'            => function ( WP_REST_Request $req ) {
			$edits = fah_page_edits( (string) $req['page'] );
			return rest_ensure_response( $edits ? $edits : new stdClass() );
		},
	) );
} );

/* ------------------------------------------------------------------ saving */

add_action( 'admin_post_fah_save_page', function () {
	check_admin_referer( 'fah_save_page' );
	if ( ! current_user_can( 'edit_pages' ) ) {
		wp_die( 'Not allowed.' );
	}
	$page     = sanitize_key( (string) ( $_POST['page_key'] ?? '' ) );
	$defaults = fah_page_defaults( $page );
	if ( ! $defaults ) {
		wp_die( 'Unknown page.' );
	}
	$posted = json_decode( wp_unslash( (string) ( $_POST['sections'] ?? '' ) ), true );
	$clean  = is_array( $posted ) ? fah_home_clean( $posted, $defaults ) : array();
	update_option( fah_page_option( $page ), wp_json_encode( $clean ? $clean : new stdClass() ), false );
	fah_queue_refresh();
	$tab = sanitize_key( (string) ( $_POST['tab'] ?? '' ) );
	wp_safe_redirect( add_query_arg( array( 'page' => 'futurearch-pages', 'edit' => $page, 'saved' => 1, 'tab' => $tab ), admin_url( 'admin.php' ) ) );
	exit;
} );

/* ------------------------------------------------------------------ the screen */

add_action( 'admin_menu', function () {
	add_submenu_page( 'futurearch', 'Other pages', 'Other pages', 'edit_pages', 'futurearch-pages', 'fah_render_page_sections', 2 );
}, 20 );

add_action( 'admin_enqueue_scripts', function ( $hook ) {
	if ( false === strpos( $hook, 'futurearch-pages' ) ) {
		return;
	}
	wp_enqueue_media();
	wp_enqueue_style( 'fah-home', FAH_URL . 'assets/home-sections.css', array(), FAH_VERSION );
	wp_enqueue_script( 'fah-home', FAH_URL . 'assets/home-sections.js', array( 'jquery' ), FAH_VERSION, true );
} );

function fah_render_page_sections() {
	$all = fah_page_defaults_all();
	// phpcs:disable WordPress.Security.NonceVerification -- reading which page and tab to show
	$page = sanitize_key( (string) ( $_GET['edit'] ?? '' ) );
	$tab  = sanitize_key( (string) ( $_GET['tab'] ?? '' ) );
	// phpcs:enable
	$names = fah_page_names();
	foreach ( array_keys( $all ) as $key ) {
		$names += array( $key => ucwords( str_replace( '-', ' ', $key ) ) );
	}
	$names = array_intersect_key( $names, $all );
	if ( ! isset( $all[ $page ] ) ) {
		$page = (string) array_key_first( $names );
	}
	$site = untrailingslashit( (string) fah_next_url() );
	?>
	<div class="wrap fah-home">
		<h1>Other pages</h1>
		<p class="fah-lead">
			Choose a page, then edit its text, links, lists and photos section by section. Each field shows what the
			website shows now; change what you need and press <strong>Save changes</strong>. To go back to the
			website's original text for a field, empty it and save. The homepage has its own screen,
			<a href="<?php echo esc_url( admin_url( 'admin.php?page=futurearch-home' ) ); ?>">Homepage</a>.
		</p>
		<?php if ( ! $all ) : ?>
			<div class="notice notice-error"><p>This copy of the plugin has no page content bundled. Rebuild it with <code>npm run cms:plugin</code>.</p></div>
		<?php else : ?>
			<?php if ( ! empty( $_GET['saved'] ) ) : // phpcs:ignore WordPress.Security.NonceVerification ?>
				<div class="notice notice-success is-dismissible"><p>Saved. The page will show your changes on its next load.</p></div>
			<?php endif; ?>
			<ul class="subsubsub fah-p-pages">
				<?php
				$links = array();
				foreach ( $names as $key => $label ) {
					$links[] = sprintf(
						'<li><a href="%s"%s>%s</a></li>',
						esc_url( add_query_arg( array( 'page' => 'futurearch-pages', 'edit' => $key ), admin_url( 'admin.php' ) ) ),
						$key === $page ? ' class="current" aria-current="page"' : '',
						esc_html( $label )
					);
				}
				echo implode( '', $links ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- built from escaped parts above
				?>
			</ul>
			<br class="clear">
			<h2 class="fah-p-title"><?php echo esc_html( $names[ $page ] ); ?></h2>
			<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" id="fah-home-form">
				<?php wp_nonce_field( 'fah_save_page' ); ?>
				<input type="hidden" name="action" value="fah_save_page">
				<input type="hidden" name="page_key" value="<?php echo esc_attr( $page ); ?>">
				<input type="hidden" name="tab" value="">
				<textarea name="sections" hidden></textarea>
				<div id="fah-home-editor"
					data-defaults="<?php echo esc_attr( wp_json_encode( $all[ $page ] ) ); ?>"
					data-values="<?php echo esc_attr( wp_json_encode( fah_page_edits( $page ) ) ); ?>"
					data-site="<?php echo esc_attr( $site ); ?>"
					data-tab="<?php echo esc_attr( $tab ); ?>"<?php echo fah_editor_attrs( $page ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped inside ?>></div>
				<p class="submit fah-home-submit">
					<button type="submit" class="button button-primary button-large">Save changes</button>
				</p>
			</form>
		<?php endif; ?>
	</div>
	<?php
}
