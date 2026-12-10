<?php
/**
 * Fills a fresh WordPress with the site's current content, so editors start from what is live.
 *
 *   node cms/export-content.mjs > /tmp/content.json
 *   wp --path=wordpress eval-file cms/seed.php /tmp/content.json
 *
 * Safe to re-run: pages are updated in place; events and themes are only created when none exist yet.
 */

defined( 'ABSPATH' ) || exit;

require_once ABSPATH . 'wp-admin/includes/media.php';
require_once ABSPATH . 'wp-admin/includes/file.php';
require_once ABSPATH . 'wp-admin/includes/image.php';

$json = isset( $args[0] ) ? file_get_contents( $args[0] ) : false;
if ( ! $json ) {
	WP_CLI::error( 'Pass the JSON file from cms/export-content.mjs.' );
}
$c      = json_decode( $json, true );
$public = dirname( __DIR__ ) . '/public';

/** Import an image from public/ once; reuse it on later runs. */
function fa_seed_image( $public, $path, $alt ) {
	$found = get_posts( array( 'post_type' => 'attachment', 'meta_key' => '_fa_source', 'meta_value' => $path, 'numberposts' => 1, 'fields' => 'ids' ) );
	if ( $found ) {
		return $found[0];
	}
	$tmp = wp_tempnam( basename( $path ) );
	copy( $public . $path, $tmp );
	$id = media_handle_sideload( array( 'name' => basename( $path ), 'tmp_name' => $tmp ), 0, $alt );
	if ( is_wp_error( $id ) ) {
		WP_CLI::warning( "$path: " . $id->get_error_message() );
		return 0;
	}
	update_post_meta( $id, '_wp_attachment_image_alt', $alt );
	update_post_meta( $id, '_fa_source', $path );
	return $id;
}

function fa_page_id( $slug ) {
	$p = get_page_by_path( $slug );
	if ( ! $p ) {
		WP_CLI::error( "Page '$slug' is missing." );
	}
	return $p->ID;
}

function fa_set( $id, $values ) {
	foreach ( $values as $k => $v ) {
		update_field( $k, $v, $id );
	}
}

/* ---------- Site settings */
$site    = $c['site'];
$contact = $site['CONTACT'];
$social  = array();
foreach ( $site['SOCIAL_LINKS'] as $s ) {
	$social[ $s['icon'] ] = $s['href'];
}
fa_set( fa_page_id( 'site-settings' ), array(
	'email'         => $contact['email'],
	'phone'         => $contact['phones'][0]['number'],
	'phone_country' => $contact['phones'][0]['country'],
	'address'       => $contact['address'],
	'website'       => $contact['website']['href'],
	'linkedin'      => $social['linkedin'] ?? '',
	'x'             => $social['x'] ?? '',
	'facebook'      => $social['facebook'] ?? '',
	'instagram'     => $social['instagram'] ?? '',
	'youtube'       => $social['youtube'] ?? '',
	'footer_about'  => 'Research, policy and practice for resilient housing and sustainable communities.',
	'copyright'     => $site['COPYRIGHT'],
) );
WP_CLI::log( 'Site settings filled.' );

/* ---------- Home */
fa_set( fa_page_id( 'home' ), array(
	'hero_title'           => 'Climate-resilient housing,',
	'hero_accent'          => 'delivered.',
	'hero_text'            => 'We turn global climate and housing commitments into practical, affordable action for communities.',
	'hero_primary_label'   => 'Our work in practice',
	'hero_secondary_label' => 'IC-ARCH 2027',
	'who_title'            => 'From understanding risk',
	'who_accent'           => 'to affordable action.',
	'who_text'             => 'FutureARCH brings research, policy and practice together to deliver resilient housing and sustainable communities.',
	'closing_title'        => 'Build future',
	'closing_accent'       => 'capacity',
	'closing_title_end'    => 'with us.',
	'closing_text'         => 'Partner with us, share expertise, speak at an event or support our research.',
) );
WP_CLI::log( 'Homepage filled.' );

/* ---------- About */
$a     = $c['about'];
$about = array(
	'intro_title'         => 'One question.',
	'intro_accent'        => 'How resilient housing gets delivered in practice.',
	'intro'               => $a['FOUNDER']['intro'],
	'profile'             => $a['FOUNDER']['profile'],
	'portrait'            => fa_seed_image( $public, '/images/founder-strategist.webp', $a['FOUNDER']['name'] ),
	'founder_name'        => $a['FOUNDER']['name'],
	'founder_role'        => $a['FOUNDER']['role'],
	'vision_lead'         => $a['VISION']['lead'],
	'credentials'         => $a['FOUNDER_CREDENTIALS'],
	'qualifications'      => implode( "\n", $a['QUALIFICATIONS']['items'] ),
	'qualifications_note' => $a['QUALIFICATIONS']['note'],
	'experience'          => $a['EXPERIENCE'],
	'policy'              => $a['POLICY'],
	'research_intro'      => $a['RESEARCH']['intro'],
	'publications'        => implode( "\n", $a['RESEARCH']['publications'] ),
	'research_note'       => $a['RESEARCH']['note'],
	'engagements_note'    => $a['ENGAGEMENTS_NOTE'],
	'network'             => $a['NETWORK'],
	'contact_text'        => $a['CONTACT_TEXT'],
);
foreach ( $a['VISION']['sections'] as $i => $v ) {
	$about[ 'vision_' . ( $i + 1 ) . '_title' ] = $v['title'];
	$about[ 'vision_' . ( $i + 1 ) . '_text' ]  = implode( "\n\n", $v['paras'] );
}
foreach ( $a['MISSION'] as $i => $m ) {
	$about[ 'mission_' . ( $i + 1 ) . '_title' ] = $m['title'];
	$about[ 'mission_' . ( $i + 1 ) . '_text' ]  = $m['text'];
}
fa_set( fa_page_id( 'about' ), $about );
WP_CLI::log( 'About page filled.' );

/* ---------- Events */
if ( ! get_posts( array( 'post_type' => 'fa_event', 'post_status' => 'any', 'numberposts' => 1 ) ) ) {
	foreach ( $c['events']['EVENTS'] as $e ) {
		$id = wp_insert_post( array( 'post_type' => 'fa_event', 'post_status' => 'publish', 'post_title' => $e['title'] ) );
		fa_set( $id, array(
			'event_date'  => str_replace( '-', '', $e['iso'] ),
			'format'      => $e['format'],
			'role'        => $e['role'],
			'description' => $e['text'],
			'host'        => $e['host'] ?? '',
		) );
	}
	WP_CLI::log( 'Events created.' );
}

/* ---------- Our Work themes */
if ( ! get_posts( array( 'post_type' => 'fa_theme', 'post_status' => 'any', 'numberposts' => 1 ) ) ) {
	$anchors = array( 'housing', 'planning', 'water', 'sdg' );
	foreach ( $c['work']['SERVICE_CATEGORIES'] as $i => $t ) {
		$id = wp_insert_post( array( 'post_type' => 'fa_theme', 'post_status' => 'publish', 'post_title' => $t['title'], 'menu_order' => $i ) );
		fa_set( $id, array(
			'focus_areas' => implode( "\n", $t['services'] ),
			'icon'        => $t['icon'],
			'anchor'      => $anchors[ $i ] ?? sanitize_title( $t['title'] ),
			'dark_card'   => 0,
		) );
		$img = fa_seed_image( $public, $t['image']['src'], $t['image']['alt'] );
		if ( $img ) {
			set_post_thumbnail( $id, $img );
		}
	}
	$f  = $c['work']['FINANCE_CATEGORY'];
	$id = wp_insert_post( array( 'post_type' => 'fa_theme', 'post_status' => 'publish', 'post_title' => $f['title'], 'menu_order' => count( $c['work']['SERVICE_CATEGORIES'] ) ) );
	fa_set( $id, array( 'focus_areas' => implode( "\n", $f['services'] ), 'icon' => 'finance', 'anchor' => 'finance', 'dark_card' => 1 ) );
	WP_CLI::log( 'Themes created.' );
}

/* ---------- Privacy Notice (an ordinary page, edited in the block editor) */
if ( ! get_page_by_path( 'privacy' ) ) {
	$html = '';
	foreach ( $c['privacy']['PRIVACY_SECTIONS'] as $s ) {
		$html .= "<!-- wp:heading -->\n<h2>" . esc_html( $s['title'] ) . "</h2>\n<!-- /wp:heading -->\n";
		foreach ( $s['paras'] as $p ) {
			$html .= "<!-- wp:paragraph -->\n<p>" . esc_html( $p ) . "</p>\n<!-- /wp:paragraph -->\n";
		}
	}
	$id = wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => 'Privacy Notice', 'post_name' => 'privacy', 'post_content' => $html ) );
	update_option( 'wp_page_for_privacy_policy', $id );
	WP_CLI::log( 'Privacy Notice page created.' );
}

WP_CLI::success( 'Content seeded.' );
