<?php
/**
 * Plugin Name: FutureARCH content model
 * Description: Content types and edit screens for the FutureARCH Next.js site: Events, Our Work themes,
 *              and fields on the Home, About and Site settings pages. Saving anything refreshes the site.
 *
 * Kept in the Next.js repo (cms/) and linked into wp-content/mu-plugins, so it is always active.
 * Field groups need Advanced Custom Fields (free). Every group is exposed in the REST API under `acf`.
 */

defined( 'ABSPATH' ) || exit;

/* ------------------------------------------------------------------ content types */

add_action( 'init', function () {
	register_post_type( 'fa_event', array(
		'label'         => 'Events',
		'labels'        => array( 'singular_name' => 'Event', 'add_new_item' => 'Add event', 'edit_item' => 'Edit event' ),
		'public'        => true,
		'show_in_rest'  => true,
		'rest_base'     => 'events',
		'menu_icon'     => 'dashicons-calendar-alt',
		'menu_position' => 5,
		'supports'      => array( 'title', 'thumbnail' ),
		'has_archive'   => false,
	) );

	register_post_type( 'fa_theme', array(
		'label'         => 'Our Work themes',
		'labels'        => array( 'singular_name' => 'Theme', 'add_new_item' => 'Add theme', 'edit_item' => 'Edit theme' ),
		'public'        => true,
		'show_in_rest'  => true,
		'rest_base'     => 'themes',
		'menu_icon'     => 'dashicons-screenoptions',
		'menu_position' => 6,
		'supports'      => array( 'title', 'thumbnail', 'page-attributes' ),
		'has_archive'   => false,
	) );
} );

/* ------------------------------------------------------------------ field helpers */

function fa_field( $group, $name, $label, $type = 'text', $extra = array() ) {
	return array_merge( array(
		'key'   => "field_fa_{$group}_{$name}",
		'name'  => $name,
		'label' => $label,
		'type'  => $type,
	), $extra );
}

function fa_lines( $group, $name, $label ) {
	return fa_field( $group, $name, $label, 'textarea', array( 'instructions' => 'One item per line.', 'rows' => 5, 'new_lines' => '' ) );
}

function fa_para( $group, $name, $label, $rows = 4 ) {
	return fa_field( $group, $name, $label, 'textarea', array( 'rows' => $rows, 'new_lines' => '' ) );
}

function fa_tab( $group, $name, $label ) {
	return fa_field( $group, "tab_$name", $label, 'tab' );
}

function fa_on_page( $slug ) {
	$page = get_page_by_path( $slug );
	return array( array( array( 'param' => 'page', 'operator' => '==', 'value' => $page ? (string) $page->ID : '0' ) ) );
}

function fa_group( $key, $title, $location, $fields ) {
	acf_add_local_field_group( array(
		'key'                   => "group_fa_$key",
		'title'                 => $title,
		'fields'                => $fields,
		'location'              => $location,
		'show_in_rest'          => 1,
		'position'              => 'acf_after_title',
		'hide_on_screen'        => array( 'the_content' ),
	) );
}

/* ------------------------------------------------------------------ field groups */

add_action( 'acf/init', function () {
	if ( ! function_exists( 'acf_add_local_field_group' ) ) {
		return;
	}

	fa_group( 'event', 'Event details', array( array( array( 'param' => 'post_type', 'operator' => '==', 'value' => 'fa_event' ) ) ), array(
		fa_field( 'event', 'event_date', 'Date', 'date_picker', array( 'required' => 1, 'display_format' => 'j F Y', 'return_format' => 'Ymd' ) ),
		fa_field( 'event', 'format', 'Format', 'text', array( 'placeholder' => 'Online, or a city' ) ),
		fa_field( 'event', 'role', 'FutureARCH role', 'text', array( 'placeholder' => 'Featured keynote speaker' ) ),
		fa_para( 'event', 'description', 'Description', 3 ),
		fa_field( 'event', 'host', 'Organiser', 'text', array( 'placeholder' => 'Organised by …' ) ),
	) );

	fa_group( 'theme', 'Theme card', array( array( array( 'param' => 'post_type', 'operator' => '==', 'value' => 'fa_theme' ) ) ), array(
		fa_lines( 'theme', 'focus_areas', 'Focus areas' ),
		fa_field( 'theme', 'icon', 'Icon', 'select', array( 'choices' => array(
			'design'      => 'Housing',
			'engineering' => 'Planning',
			'delivery'    => 'Water',
			'quality'     => 'SDGs',
			'finance'     => 'Finance',
		), 'default_value' => 'design' ) ),
		fa_field( 'theme', 'anchor', 'Link anchor', 'text', array( 'instructions' => 'Short id used in links, e.g. housing → /work#housing.' ) ),
		fa_field( 'theme', 'dark_card', 'Dark card (no photo)', 'true_false', array( 'ui' => 1 ) ),
	) );

	fa_group( 'site', 'Site settings', fa_on_page( 'site-settings' ), array(
		fa_tab( 'site', 'contact', 'Contact details' ),
		fa_field( 'site', 'email', 'Email', 'email' ),
		fa_field( 'site', 'phone', 'Phone', 'text' ),
		fa_field( 'site', 'phone_country', 'Phone label', 'text', array( 'placeholder' => 'UK' ) ),
		fa_para( 'site', 'address', 'Office address', 2 ),
		fa_field( 'site', 'website', 'Website address', 'url' ),
		fa_tab( 'site', 'social', 'Social media' ),
		fa_field( 'site', 'linkedin', 'LinkedIn URL', 'url' ),
		fa_field( 'site', 'x', 'X URL', 'url' ),
		fa_field( 'site', 'facebook', 'Facebook URL', 'url' ),
		fa_field( 'site', 'instagram', 'Instagram URL', 'url' ),
		fa_field( 'site', 'youtube', 'YouTube URL', 'url' ),
		fa_tab( 'site', 'footer', 'Footer' ),
		fa_para( 'site', 'footer_about', 'Footer intro', 2 ),
		fa_field( 'site', 'copyright', 'Copyright line', 'text' ),
	) );

	$home = array(
		fa_tab( 'home', 'hero', 'Hero' ),
		fa_field( 'home', 'hero_title', 'Headline' ),
		fa_field( 'home', 'hero_accent', 'Headline, green part' ),
		fa_para( 'home', 'hero_text', 'Intro', 2 ),
		fa_field( 'home', 'hero_primary_label', 'Main button text' ),
		fa_field( 'home', 'hero_secondary_label', 'Second button text' ),
		fa_tab( 'home', 'who', 'Who we are' ),
		fa_field( 'home', 'who_title', 'Headline' ),
		fa_field( 'home', 'who_accent', 'Headline, green part' ),
		fa_para( 'home', 'who_text', 'Intro', 2 ),
		fa_tab( 'home', 'closing', 'Closing band' ),
		fa_field( 'home', 'closing_title', 'Headline' ),
		fa_field( 'home', 'closing_accent', 'Headline, green word' ),
		fa_field( 'home', 'closing_title_end', 'Headline, after the green word' ),
		fa_para( 'home', 'closing_text', 'Intro', 2 ),
	);
	fa_group( 'home', 'Homepage', fa_on_page( 'home' ), $home );

	$about = array(
		fa_tab( 'about', 'intro', 'Intro' ),
		fa_field( 'about', 'intro_title', 'Headline' ),
		fa_field( 'about', 'intro_accent', 'Headline, green part' ),
		fa_para( 'about', 'intro', 'Intro paragraph' ),
		fa_para( 'about', 'profile', 'Profile paragraph' ),
		fa_field( 'about', 'portrait', 'Portrait', 'image', array( 'return_format' => 'url', 'preview_size' => 'medium' ) ),
		fa_field( 'about', 'founder_name', 'Founder name' ),
		fa_field( 'about', 'founder_role', 'Founder role' ),
		fa_tab( 'about', 'vision', 'Vision' ),
		fa_para( 'about', 'vision_lead', 'Vision statement', 3 ),
	);
	for ( $i = 1; $i <= 3; $i++ ) {
		$about[] = fa_field( 'about', "vision_{$i}_title", "Vision card $i: title" );
		$about[] = fa_para( 'about', "vision_{$i}_text", "Vision card $i: text", 6 );
	}
	$about[] = fa_tab( 'about', 'mission', 'Mission' );
	for ( $i = 1; $i <= 4; $i++ ) {
		$about[] = fa_field( 'about', "mission_{$i}_title", "Mission $i: title" );
		$about[] = fa_para( 'about', "mission_{$i}_text", "Mission $i: text", 3 );
	}
	$about = array_merge( $about, array(
		fa_tab( 'about', 'founder', 'Founder & Chair' ),
		fa_field( 'about', 'credentials', 'Name with credentials' ),
		fa_lines( 'about', 'qualifications', 'Qualifications' ),
		fa_field( 'about', 'qualifications_note', 'Qualifications note' ),
		fa_para( 'about', 'experience', 'Professional experience' ),
		fa_para( 'about', 'policy', 'Policy contributions' ),
		fa_para( 'about', 'research_intro', 'Research intro', 2 ),
		fa_lines( 'about', 'publications', 'Publications' ),
		fa_field( 'about', 'research_note', 'Research note' ),
		fa_field( 'about', 'engagements_note', 'Engagements note', 'text', array( 'instructions' => 'The engagements list itself comes from Events.' ) ),
		fa_para( 'about', 'network', 'Leadership and advisory network', 2 ),
		fa_para( 'about', 'contact_text', 'Contact text', 2 ),
	) );
	fa_group( 'about', 'About page', fa_on_page( 'about' ), $about );
} );

/* ------------------------------------------------------------------ editor comfort */

// Vision card text: a blank line starts a new paragraph (the site splits on it).
add_filter( 'acf/prepare_field/name=vision_1_text', 'fa_paragraph_hint' );
add_filter( 'acf/prepare_field/name=vision_2_text', 'fa_paragraph_hint' );
add_filter( 'acf/prepare_field/name=vision_3_text', 'fa_paragraph_hint' );
function fa_paragraph_hint( $field ) {
	$field['instructions'] = 'Leave a blank line between paragraphs. The first paragraph shows on the card; the rest sits behind "Read more".';
	return $field;
}

// Events list in date order, newest first, in the admin.
add_action( 'pre_get_posts', function ( $q ) {
	if ( is_admin() && $q->is_main_query() && 'fa_event' === $q->get( 'post_type' ) && ! $q->get( 'orderby' ) ) {
		$q->set( 'meta_key', 'event_date' );
		$q->set( 'orderby', 'meta_value' );
		$q->set( 'order', 'DESC' );
	}
} );

// Allow the Next.js site to sort events by date through the REST API.
add_filter( 'rest_fa_event_query', function ( $args, $request ) {
	if ( 'event_date' === $request->get_param( 'orderby' ) ) {
		$args['meta_key'] = 'event_date';
		$args['orderby']  = 'meta_value';
	}
	return $args;
}, 10, 2 );
add_filter( 'rest_fa_event_collection_params', function ( $params ) {
	$params['orderby']['enum'][] = 'event_date';
	return $params;
} );

/* ------------------------------------------------------------------ refresh the site on save */

function fa_ping_next() {
	if ( ! defined( 'FUTUREARCH_NEXT_URL' ) || ! defined( 'FUTUREARCH_REVALIDATE_SECRET' ) ) {
		return;
	}
	// Send once, at the end of the request, after every field has been saved.
	if ( has_action( 'shutdown', 'fa_send_ping' ) ) {
		return;
	}
	add_action( 'shutdown', 'fa_send_ping' );
}
function fa_send_ping() {
	wp_remote_post( rtrim( FUTUREARCH_NEXT_URL, '/' ) . '/api/revalidate', array(
		'blocking' => false,
		'timeout'  => 2,
		'headers'  => array( 'x-revalidate-secret' => FUTUREARCH_REVALIDATE_SECRET ),
	) );
}
add_action( 'acf/save_post', 'fa_ping_next', 20 );
add_action( 'save_post', function ( $id ) {
	if ( wp_is_post_revision( $id ) || wp_is_post_autosave( $id ) ) {
		return;
	}
	fa_ping_next();
}, 20 );
add_action( 'deleted_post', 'fa_ping_next' );
add_action( 'trashed_post', 'fa_ping_next' );
