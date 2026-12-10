<?php
/**
 * Edit screens for the fields in schema.php, saving them as post meta,
 * and exposing them to the website through the REST API under `acf`.
 */

defined( 'ABSPATH' ) || exit;

/* ------------------------------------------------------------------ classic edit screen for field-only content */

function fah_is_field_screen( $post ) {
	$post = get_post( $post );
	if ( ! $post ) {
		return false;
	}
	if ( in_array( $post->post_type, array( 'fa_event', 'fa_theme' ), true ) ) {
		return true;
	}
	return 'page' === $post->post_type && array_key_exists( $post->post_name, fah_field_pages() );
}

add_filter( 'use_block_editor_for_post', function ( $use, $post ) {
	return fah_is_field_screen( $post ) ? false : $use;
}, 10, 2 );

// The Home, About and Site settings pages are edited through their fields only.
add_action( 'edit_form_after_title', function ( $post ) {
	if ( 'page' === $post->post_type && array_key_exists( $post->post_name, fah_field_pages() ) ) {
		echo '<style>#postdivrich{display:none}</style>';
		echo '<p class="fah-lead">Edit the fields below and press <strong>Update</strong>. The website shows the change on its next page load.</p>';
	}
} );

/* ------------------------------------------------------------------ meta boxes */

add_action( 'add_meta_boxes', function ( $post_type, $post ) {
	foreach ( fah_groups_for( $post ) as $key => $group ) {
		$first = true;
		foreach ( $group['boxes'] as $title => $fields ) {
			add_meta_box(
				'fah_' . $key . '_' . sanitize_key( $title ),
				$title,
				'fah_render_box',
				$post_type,
				'normal',
				'high',
				array( 'fields' => $fields, 'nonce' => $first )
			);
			$first = false;
		}
	}
}, 10, 2 );

function fah_render_box( $post, $box ) {
	if ( $box['args']['nonce'] ) {
		wp_nonce_field( 'fah_save', 'fah_nonce' );
	}
	echo '<div class="fah-fields">';
	foreach ( $box['args']['fields'] as $f ) {
		$f     += array( 'type' => 'text', 'help' => '', 'rows' => 4 );
		$id    = 'fah_' . $f['name'];
		$name  = 'fah[' . $f['name'] . ']';
		$value = get_post_meta( $post->ID, $f['name'], true );

		echo '<div class="fah-field fah-type-' . esc_attr( $f['type'] ) . '">';
		if ( 'checkbox' === $f['type'] ) {
			printf(
				'<label><input type="hidden" name="%1$s" value="0"><input type="checkbox" id="%2$s" name="%1$s" value="1" %3$s> %4$s</label>',
				esc_attr( $name ), esc_attr( $id ), checked( (string) $value, '1', false ), esc_html( $f['label'] )
			);
		} else {
			printf( '<label class="fah-label" for="%s">%s</label>', esc_attr( $id ), esc_html( $f['label'] ) );
			switch ( $f['type'] ) {
				case 'textarea':
				case 'lines':
					printf( '<textarea id="%s" name="%s" rows="%d" class="large-text">%s</textarea>', esc_attr( $id ), esc_attr( $name ), (int) $f['rows'], esc_textarea( $value ) );
					if ( 'lines' === $f['type'] && ! $f['help'] ) {
						$f['help'] = 'One item per line.';
					}
					break;
				case 'date':
					$iso = preg_match( '/^\d{8}$/', (string) $value ) ? substr( $value, 0, 4 ) . '-' . substr( $value, 4, 2 ) . '-' . substr( $value, 6, 2 ) : '';
					printf( '<input type="date" id="%s" name="%s" value="%s">', esc_attr( $id ), esc_attr( $name ), esc_attr( $iso ) );
					break;
				case 'select':
					printf( '<select id="%s" name="%s">', esc_attr( $id ), esc_attr( $name ) );
					foreach ( $f['choices'] as $k => $label ) {
						printf( '<option value="%s" %s>%s</option>', esc_attr( $k ), selected( $value, $k, false ), esc_html( $label ) );
					}
					echo '</select>';
					break;
				case 'image':
					$url = $value ? wp_get_attachment_image_url( (int) $value, 'medium' ) : '';
					printf(
						'<div class="fah-image" data-target="%1$s"><img src="%2$s" alt="" %3$s><input type="hidden" id="%1$s" name="%4$s" value="%5$s"><button type="button" class="button fah-image-pick">Choose image</button> <button type="button" class="button-link fah-image-clear" %3$s>Remove</button></div>',
						esc_attr( $id ), esc_url( (string) $url ), $url ? '' : 'hidden', esc_attr( $name ), esc_attr( $value )
					);
					break;
				default:
					$type = in_array( $f['type'], array( 'url', 'email' ), true ) ? $f['type'] : 'text';
					printf( '<input type="%s" id="%s" name="%s" value="%s" class="large-text">', $type, esc_attr( $id ), esc_attr( $name ), esc_attr( $value ) );
			}
		}
		if ( $f['help'] ) {
			echo '<p class="description">' . esc_html( $f['help'] ) . '</p>';
		}
		echo '</div>';
	}
	echo '</div>';
}

/* ------------------------------------------------------------------ saving */

add_action( 'save_post', function ( $post_id ) {
	if ( ! isset( $_POST['fah_nonce'], $_POST['fah'] ) || ! wp_verify_nonce( sanitize_key( $_POST['fah_nonce'] ), 'fah_save' ) ) {
		return;
	}
	if ( wp_is_post_revision( $post_id ) || wp_is_post_autosave( $post_id ) || ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}
	$input = wp_unslash( (array) $_POST['fah'] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- sanitised per field below
	foreach ( fah_fields_for( $post_id ) as $name => $f ) {
		if ( array_key_exists( $name, $input ) ) {
			update_post_meta( $post_id, $name, fah_sanitize( $f, $input[ $name ] ) );
		}
	}
} );

function fah_sanitize( $f, $value ) {
	$value = is_string( $value ) ? $value : '';
	switch ( $f['type'] ) {
		case 'textarea':
		case 'lines':
			return sanitize_textarea_field( $value );
		case 'url':
			return esc_url_raw( trim( $value ) );
		case 'email':
			return sanitize_email( $value );
		case 'date':
			return preg_match( '/^(\d{4})-(\d{2})-(\d{2})$/', $value, $m ) ? $m[1] . $m[2] . $m[3] : '';
		case 'checkbox':
			return '1' === $value ? '1' : '0';
		case 'select':
			return array_key_exists( $value, $f['choices'] ) ? $value : (string) array_key_first( $f['choices'] );
		case 'image':
			return (string) absint( $value );
		default:
			return sanitize_text_field( $value );
	}
}

/* ------------------------------------------------------------------ REST API: fields under `acf` */

add_action( 'rest_api_init', function () {
	register_rest_field( array( 'page', 'fa_event', 'fa_theme' ), 'acf', array(
		'get_callback' => function ( $item ) {
			$out = array();
			foreach ( fah_fields_for( $item['id'] ) as $name => $f ) {
				$v = get_post_meta( $item['id'], $name, true );
				if ( 'checkbox' === $f['type'] ) {
					$v = '1' === (string) $v;
				} elseif ( 'image' === $f['type'] ) {
					$v = $v ? (string) wp_get_attachment_url( (int) $v ) : '';
				} else {
					$v = (string) $v;
				}
				$out[ $name ] = $v;
			}
			return (object) $out;
		},
		'schema'       => array( 'type' => 'object', 'context' => array( 'view', 'edit' ) ),
	) );
} );

/* ------------------------------------------------------------------ admin assets */

add_action( 'admin_enqueue_scripts', function ( $hook ) {
	$on_edit = in_array( $hook, array( 'post.php', 'post-new.php' ), true ) && fah_is_field_screen( get_post() ?: (int) ( $_GET['post'] ?? 0 ) ); // phpcs:ignore WordPress.Security.NonceVerification
	$on_new  = 'post-new.php' === $hook && in_array( get_current_screen()->post_type ?? '', array( 'fa_event', 'fa_theme' ), true );
	$on_ours = false !== strpos( $hook, 'futurearch' );
	if ( ! $on_edit && ! $on_new && ! $on_ours ) {
		return;
	}
	wp_enqueue_media();
	wp_enqueue_style( 'fah-admin', FAH_URL . 'assets/admin.css', array(), FAH_VERSION );
	wp_enqueue_script( 'fah-admin', FAH_URL . 'assets/admin.js', array( 'jquery' ), FAH_VERSION, true );
} );

/* Mark the plugin's pages in the Pages list. */
add_filter( 'display_post_states', function ( $states, $post ) {
	if ( 'page' === $post->post_type && array_key_exists( $post->post_name, fah_field_pages() ) ) {
		$states['fah'] = 'Website content';
	}
	return $states;
}, 10, 2 );
