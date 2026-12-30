<?php
/**
 * Starter content bundled in data/ (built from the website's own content by cms/build-plugin.sh):
 * creates the website pages, fills empty fields, and adds events and themes when there are none.
 * Never overwrites anything an editor has written.
 */

defined( 'ABSPATH' ) || exit;

function fah_starter_data() {
	$file = FAH_DIR . 'data/content.json';
	return is_readable( $file ) ? json_decode( (string) file_get_contents( $file ), true ) : null;
}

/** Import an image bundled in data/images once; reuse it afterwards. */
function fah_starter_image( $path, $alt ) {
	$name  = basename( $path );
	$found = get_posts( array( 'post_type' => 'attachment', 'post_status' => 'inherit', 'meta_key' => '_fah_source', 'meta_value' => $name, 'numberposts' => 1, 'fields' => 'ids' ) );
	if ( $found ) {
		return (int) $found[0];
	}
	$src = FAH_DIR . 'data/images/' . $name;
	if ( ! is_readable( $src ) ) {
		return 0;
	}
	require_once ABSPATH . 'wp-admin/includes/media.php';
	require_once ABSPATH . 'wp-admin/includes/file.php';
	require_once ABSPATH . 'wp-admin/includes/image.php';
	$tmp = wp_tempnam( $name );
	copy( $src, $tmp );
	$id = media_handle_sideload( array( 'name' => $name, 'tmp_name' => $tmp ), 0, $alt );
	if ( is_wp_error( $id ) ) {
		return 0;
	}
	update_post_meta( $id, '_wp_attachment_image_alt', $alt );
	update_post_meta( $id, '_fah_source', $name );
	return (int) $id;
}

/** Set fields that are still empty. */
/**
 * Writes the starter values. Normally only into empty fields, so nothing an editor wrote is lost.
 * With $replace, every field is set to the website's current value, including clearing fields the
 * website leaves empty (such as social links that are not set up yet).
 */
function fah_fill( $post_id, $values, $replace = false ) {
	foreach ( $values as $k => $v ) {
		$current = (string) get_post_meta( $post_id, $k, true );
		if ( $replace ? $current !== (string) $v : ( '' === $current && '' !== (string) $v ) ) {
			update_post_meta( $post_id, $k, $v );
		}
	}
}

function fah_ensure_page( $slug, $title, $content = '' ) {
	$page = get_page_by_path( $slug );
	if ( $page ) {
		if ( 'publish' !== $page->post_status ) {
			wp_update_post( array( 'ID' => $page->ID, 'post_status' => 'publish' ) );
		}
		return array( $page->ID, false );
	}
	$id = wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => $title, 'post_name' => $slug, 'post_content' => $content ) );
	return array( (int) $id, true );
}

/**
 * Returns a short summary for the admin notice.
 * $replace: bring WordPress in line with the website's current content (the "Replace" button) instead of
 * only filling gaps. Events are matched by title: existing ones are updated, missing ones added, and ones the
 * website no longer lists are moved to the Bin (recoverable), never deleted outright.
 */
function fah_import_starter_content( $replace = false ) {
	$GLOBALS['fah_importing'] = true; // one refresh at the end, not one per item
	@set_time_limit( 120 ); // phpcs:ignore WordPress.PHP.NoSilencedErrors -- images can take a moment on shared hosting
	$c    = fah_starter_data();
	$done = array();

	foreach ( fah_field_pages() as $slug => $title ) {
		list( , $created ) = fah_ensure_page( $slug, $title );
		if ( $created ) {
			$done[] = "Created the $title page.";
		}
	}
	if ( ! $c ) {
		$GLOBALS['fah_importing'] = false;
		return $done ?: array( 'Pages are in place. (This copy of the plugin has no starter text.)' );
	}

	/* Site settings */
	$site    = $c['site'];
	$contact = $site['CONTACT'];
	$social  = array();
	foreach ( $site['SOCIAL_LINKS'] as $s ) {
		$social[ $s['icon'] ] = $s['href'];
	}
	$defaults = $c['defaults'] ?? array();
	fah_fill( get_page_by_path( 'site-settings' )->ID, array(
		'email'         => $contact['email'],
		'phone'         => $contact['phones'][0]['number'] ?? '',
		'phone_country' => $contact['phones'][0]['country'] ?? '',
		'address'       => $contact['address'],
		'website'       => $contact['website']['href'],
		'linkedin'      => $social['linkedin'] ?? '',
		'x'             => $social['x'] ?? '',
		'facebook'      => $social['facebook'] ?? '',
		'instagram'     => $social['instagram'] ?? '',
		'youtube'       => $social['youtube'] ?? '',
		'footer_about'  => $defaults['footer_about'] ?? 'Research, policy and practice for resilient housing and sustainable communities.',
		'copyright'     => $defaults['copyright'] ?? $site['COPYRIGHT'],
	), $replace );

	/* Home */
	fah_fill( get_page_by_path( 'home' )->ID, $c['home'], $replace );

	/* About */
	$a        = $c['about'];
	$about_id = get_page_by_path( 'about' )->ID;
	$about    = array(
		'intro_title'         => $defaults['intro_title'] ?? 'One question.',
		'intro_accent'        => $defaults['intro_accent'] ?? 'How resilient housing gets delivered in practice.',
		'intro'               => $a['FOUNDER']['intro'],
		'profile'             => $a['FOUNDER']['profile'],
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
	if ( ! get_post_meta( $about_id, 'portrait', true ) ) {
		$about['portrait'] = (string) fah_starter_image( '/images/founder-strategist.webp', $a['FOUNDER']['name'] );
	}
	fah_fill( $about_id, $about, $replace );
	if ( $replace && defined( 'FAH_HOME_OPTION' ) ) {
		delete_option( FAH_HOME_OPTION ); // every homepage section back to the website's own text and photos
	}
	if ( $replace && function_exists( 'fah_page_reset_all' ) ) {
		fah_page_reset_all(); // and every inner page's sections
	}
	$done[] = $replace ? 'Home, Homepage, Other pages, About and Site settings now match the website.' : 'Filled empty fields on Home, About and Site settings.';

	/* Events */
	if ( $replace ) {
		$existing = array();
		foreach ( get_posts( array( 'post_type' => 'fa_event', 'post_status' => array( 'publish', 'draft', 'pending', 'private' ), 'numberposts' => -1 ) ) as $p ) {
			$existing[ html_entity_decode( $p->post_title, ENT_QUOTES, 'UTF-8' ) ] = $p->ID;
		}
		$keep  = array();
		$added = 0;
		foreach ( $c['events']['EVENTS'] as $e ) {
			$id = $existing[ $e['title'] ] ?? 0;
			if ( ! $id ) {
				$id = wp_insert_post( array( 'post_type' => 'fa_event', 'post_status' => 'publish', 'post_title' => $e['title'] ) );
				++$added;
			} elseif ( 'publish' !== get_post_status( $id ) ) {
				wp_update_post( array( 'ID' => $id, 'post_status' => 'publish' ) );
			}
			$keep[] = (int) $id;
			fah_fill( $id, array(
				'event_date'  => str_replace( '-', '', $e['iso'] ),
				'format'      => $e['format'],
				'role'        => $e['role'],
				'description' => $e['text'],
				'host'        => $e['host'] ?? '',
			), true );
		}
		$binned = 0;
		foreach ( $existing as $id ) {
			if ( ! in_array( (int) $id, $keep, true ) ) {
				wp_trash_post( $id );
				++$binned;
			}
		}
		$done[] = sprintf( 'Events now match the website: %d added, %d moved to the Bin.', $added, $binned );
	} elseif ( ! get_posts( array( 'post_type' => 'fa_event', 'post_status' => 'any', 'numberposts' => 1, 'fields' => 'ids' ) ) ) {
		foreach ( $c['events']['EVENTS'] as $e ) {
			$id = wp_insert_post( array( 'post_type' => 'fa_event', 'post_status' => 'publish', 'post_title' => $e['title'] ) );
			fah_fill( $id, array(
				'event_date'  => str_replace( '-', '', $e['iso'] ),
				'format'      => $e['format'],
				'role'        => $e['role'],
				'description' => $e['text'],
				'host'        => $e['host'] ?? '',
			) );
		}
		$done[] = 'Added ' . count( $c['events']['EVENTS'] ) . ' events.';
	}

	/* Blog posts: the website's articles become ordinary WordPress posts, so the team can edit, unpublish or delete them.
	   One is added only if no post with its address exists, in any status (a post moved to the Bin is not brought back). */
	$added_posts = 0;
	foreach ( (array) ( $c['posts'] ?? array() ) as $p ) {
		$exists = get_posts( array( 'post_type' => 'post', 'name' => $p['slug'], 'post_status' => array( 'publish', 'future', 'draft', 'pending', 'private', 'trash' ), 'numberposts' => 1, 'fields' => 'ids' ) );
		if ( $exists ) {
			continue;
		}
		$id = wp_insert_post( array(
			'post_type'    => 'post',
			'post_status'  => 'publish',
			'post_name'    => $p['slug'],
			'post_title'   => $p['title'],
			'post_excerpt' => $p['excerpt'],
			'post_content' => $p['html'],
			'post_date'    => $p['iso'] . ' 09:00:00',
		) );
		if ( $id && ! is_wp_error( $id ) ) {
			++$added_posts;
			if ( ! empty( $p['image']['src'] ) ) {
				$img = fah_starter_image( $p['image']['src'], $p['image']['alt'] ?? '' );
				if ( $img ) {
					set_post_thumbnail( $id, $img );
				}
			}
		}
	}
	if ( $added_posts ) {
		$done[] = sprintf( 'Added %d blog posts.', $added_posts );
	}

	/* Our Work themes */
	if ( ! get_posts( array( 'post_type' => 'fa_theme', 'post_status' => 'any', 'numberposts' => 1, 'fields' => 'ids' ) ) ) {
		$anchors = array( 'housing', 'planning', 'water', 'sdg' );
		foreach ( $c['work']['SERVICE_CATEGORIES'] as $i => $t ) {
			$id = wp_insert_post( array( 'post_type' => 'fa_theme', 'post_status' => 'publish', 'post_title' => $t['title'], 'menu_order' => $i ) );
			fah_fill( $id, array( 'focus_areas' => implode( "\n", $t['services'] ), 'icon' => $t['icon'], 'anchor' => $anchors[ $i ] ?? sanitize_title( $t['title'] ), 'dark_card' => '0' ) );
			$img = fah_starter_image( $t['image']['src'], $t['image']['alt'] );
			if ( $img ) {
				set_post_thumbnail( $id, $img );
			}
		}
		$f  = $c['work']['FINANCE_CATEGORY'];
		$id = wp_insert_post( array( 'post_type' => 'fa_theme', 'post_status' => 'publish', 'post_title' => $f['title'], 'menu_order' => count( $c['work']['SERVICE_CATEGORIES'] ) ) );
		fah_fill( $id, array( 'focus_areas' => implode( "\n", $f['services'] ), 'icon' => 'finance', 'anchor' => 'finance', 'dark_card' => '1' ) );
		$done[] = 'Added the Our Work themes.';
	}

	/* Privacy Notice: an ordinary page, edited in the block editor */
	if ( ! get_page_by_path( 'privacy' ) ) {
		$html = '';
		foreach ( $c['privacy']['PRIVACY_SECTIONS'] as $s ) {
			$html .= "<!-- wp:heading -->\n<h2 class=\"wp-block-heading\">" . esc_html( $s['title'] ) . "</h2>\n<!-- /wp:heading -->\n\n";
			foreach ( $s['paras'] as $p ) {
				$html .= "<!-- wp:paragraph -->\n<p>" . esc_html( $p ) . "</p>\n<!-- /wp:paragraph -->\n\n";
			}
		}
		list( $id ) = fah_ensure_page( 'privacy', 'Privacy Notice', $html );
		update_option( 'wp_page_for_privacy_policy', $id );
		$done[] = 'Created the Privacy Notice page.';
	}

	$GLOBALS['fah_importing'] = false;
	return $done;
}
