<?php
/** Events and Our Work themes. */

defined( 'ABSPATH' ) || exit;

add_action( 'init', 'fah_register_content_types' );

function fah_register_content_types() {
	register_post_type( 'fa_event', array(
		'label'         => 'Events',
		'labels'        => array( 'singular_name' => 'Event', 'add_new_item' => 'Add event', 'edit_item' => 'Edit event', 'all_items' => 'All events' ),
		'public'        => true,
		'show_in_rest'  => true,
		'rest_base'     => 'events',
		'menu_icon'     => 'dashicons-calendar-alt',
		'menu_position' => 5,
		'supports'      => array( 'title', 'thumbnail' ),
		'has_archive'   => false,
		'rewrite'       => array( 'slug' => 'event' ),
	) );

	register_post_type( 'fa_theme', array(
		'label'         => 'Our Work themes',
		'labels'        => array( 'singular_name' => 'Theme', 'add_new_item' => 'Add theme', 'edit_item' => 'Edit theme', 'all_items' => 'All themes' ),
		'public'        => true,
		'show_in_rest'  => true,
		'rest_base'     => 'themes',
		'menu_icon'     => 'dashicons-screenoptions',
		'menu_position' => 6,
		'supports'      => array( 'title', 'thumbnail', 'page-attributes' ),
		'has_archive'   => false,
		'rewrite'       => array( 'slug' => 'theme' ),
	) );
}

/* Events: newest first in the admin, and sortable by date through the REST API. */
add_action( 'pre_get_posts', function ( $q ) {
	if ( is_admin() && $q->is_main_query() && 'fa_event' === $q->get( 'post_type' ) && ! $q->get( 'orderby' ) ) {
		$q->set( 'meta_key', 'event_date' );
		$q->set( 'orderby', 'meta_value' );
		$q->set( 'order', 'DESC' );
	}
} );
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

/* Admin list columns: the event date and the theme order, so editors can see them at a glance. */
add_filter( 'manage_fa_event_posts_columns', function ( $cols ) {
	return array_slice( $cols, 0, 2, true ) + array( 'fah_date' => 'Event date' ) + $cols;
} );
add_action( 'manage_fa_event_posts_custom_column', function ( $col, $id ) {
	if ( 'fah_date' === $col ) {
		$d = get_post_meta( $id, 'event_date', true );
		echo $d ? esc_html( date_i18n( 'j F Y', strtotime( $d ) ) ) : '—';
	}
}, 10, 2 );
add_filter( 'manage_fa_theme_posts_columns', function ( $cols ) {
	return array_slice( $cols, 0, 2, true ) + array( 'fah_order' => 'Order' ) + $cols;
} );
add_action( 'manage_fa_theme_posts_custom_column', function ( $col, $id ) {
	if ( 'fah_order' === $col ) {
		echo (int) get_post_field( 'menu_order', $id );
	}
}, 10, 2 );
add_action( 'pre_get_posts', function ( $q ) {
	if ( is_admin() && $q->is_main_query() && 'fa_theme' === $q->get( 'post_type' ) && ! $q->get( 'orderby' ) ) {
		$q->set( 'orderby', 'menu_order' );
		$q->set( 'order', 'ASC' );
	}
} );
