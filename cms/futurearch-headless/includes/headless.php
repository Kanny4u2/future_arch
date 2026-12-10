<?php
/**
 * WordPress as an editor only: visitors go to the website, "View" links open the website,
 * and the content feed is never cached by LiteSpeed (Hostinger's default cache).
 */

defined( 'ABSPATH' ) || exit;

/** Where a WordPress item lives on the website. */
function fah_site_path( $post ) {
	$post = get_post( $post );
	if ( ! $post ) {
		return '/';
	}
	switch ( $post->post_type ) {
		case 'post':
			return '/blog/' . $post->post_name;
		case 'fa_event':
			return '/events';
		case 'fa_theme':
			$anchor = get_post_meta( $post->ID, 'anchor', true );
			return '/work' . ( $anchor ? '#' . rawurlencode( $anchor ) : '' );
		case 'page':
			$map = array( 'about' => '/about', 'privacy' => '/privacy' );
			return $map[ $post->post_name ] ?? '/';
	}
	return '/';
}

/* "View post" and permalinks point at the website, for published content. */
function fah_filter_link( $link, $post ) {
	$post = get_post( $post );
	$next = fah_next_url();
	if ( ! $next || ! $post || 'publish' !== $post->post_status ) {
		return $link;
	}
	return $next . fah_site_path( $post );
}
add_filter( 'post_link', 'fah_filter_link', 10, 2 );
add_filter( 'post_type_link', function ( $link, $post ) {
	return in_array( $post->post_type, array( 'fa_event', 'fa_theme' ), true ) ? fah_filter_link( $link, $post ) : $link;
}, 10, 2 );
add_filter( 'page_link', function ( $link, $id ) {
	$post = get_post( $id );
	return $post && in_array( $post->post_name, array( 'home', 'about', 'privacy', 'site-settings' ), true ) ? fah_filter_link( $link, $post ) : $link;
}, 10, 2 );

/* Visitors of the WordPress address are sent to the website. Admin, login, REST API and previews keep working. */
add_action( 'template_redirect', function () {
	$next = fah_next_url();
	if ( ! $next || '1' !== get_option( 'fah_redirect', '1' ) || is_preview() || is_robots() || is_feed() ) {
		return;
	}
	if ( is_user_logged_in() && ( is_singular() && 'publish' !== get_post_status() ) ) {
		return; // drafts can only be seen here
	}
	$path = is_singular() ? fah_site_path( get_queried_object_id() ) : '/';
	wp_redirect( $next . $path, 301, 'FutureARCH' ); // phpcs:ignore WordPress.Security.SafeRedirect -- the site's own address
	exit;
} );

/* Search engines index the website, not this editor. */
add_filter( 'wp_robots', function ( $robots ) {
	if ( fah_next_url() ) {
		$robots['noindex']  = true;
		$robots['nofollow'] = true;
	}
	return $robots;
} );

/* Never let a page cache (LiteSpeed on Hostinger) serve old content to the website. */
add_filter( 'rest_post_dispatch', function ( $response, $server, $request ) {
	$route = $request->get_route();
	if ( 0 === strpos( $route, '/wp/v2/' ) ) {
		do_action( 'litespeed_control_set_nocache', 'FutureARCH content feed' );
		$response->header( 'X-LiteSpeed-Cache-Control', 'no-cache' );
		$response->header( 'Cache-Control', 'no-store, max-age=0' );
	}
	return $response;
}, 10, 3 );
