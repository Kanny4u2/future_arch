<?php
/**
 * Every editable field, grouped by where it is edited. The Next.js site (lib/wp.ts) reads these
 * names from the REST API under `acf`, so keep the names stable.
 *
 * Field types: text, textarea, lines (one item per line), url, email, date, select, checkbox, image.
 */

defined( 'ABSPATH' ) || exit;

/** Pages the plugin owns: slug => title. Their edit screens show fields instead of the content editor. */
function fah_field_pages() {
	return array(
		'home'          => 'Home',
		'about'         => 'About',
		'site-settings' => 'Site settings',
	);
}

function fah_schema() {
	static $schema = null;
	if ( null !== $schema ) {
		return $schema;
	}

	$vision = array();
	for ( $i = 1; $i <= 3; $i++ ) {
		$vision[] = array( 'name' => "vision_{$i}_title", 'label' => "Card $i: title" );
		$vision[] = array( 'name' => "vision_{$i}_text", 'label' => "Card $i: text", 'type' => 'textarea', 'rows' => 7, 'help' => 'Leave a blank line between paragraphs. The first paragraph shows on the card; the rest sits behind "Read more".' );
	}
	$mission = array();
	for ( $i = 1; $i <= 4; $i++ ) {
		$mission[] = array( 'name' => "mission_{$i}_title", 'label' => "Pillar $i: title" );
		$mission[] = array( 'name' => "mission_{$i}_text", 'label' => "Pillar $i: text", 'type' => 'textarea', 'rows' => 3 );
	}

	$schema = array(
		'event' => array(
			'post_type' => 'fa_event',
			'boxes'     => array(
				'Event details' => array(
					array( 'name' => 'event_date', 'label' => 'Date', 'type' => 'date' ),
					array( 'name' => 'format', 'label' => 'Format', 'help' => 'Online, or the city.' ),
					array( 'name' => 'role', 'label' => 'FutureARCH role', 'help' => 'For example: Featured keynote speaker.' ),
					array( 'name' => 'description', 'label' => 'Description', 'type' => 'textarea', 'rows' => 3 ),
					array( 'name' => 'host', 'label' => 'Organiser', 'help' => 'For example: Organised by The Venetian Forum.' ),
				),
			),
		),
		'theme' => array(
			'post_type' => 'fa_theme',
			'boxes'     => array(
				'Theme card' => array(
					array( 'name' => 'focus_areas', 'label' => 'Focus areas', 'type' => 'lines' ),
					array( 'name' => 'icon', 'label' => 'Icon', 'type' => 'select', 'choices' => array(
						'design'      => 'Housing',
						'engineering' => 'Planning',
						'delivery'    => 'Water',
						'quality'     => 'SDGs',
						'finance'     => 'Finance',
					) ),
					array( 'name' => 'anchor', 'label' => 'Link name', 'help' => 'Short word used in links, e.g. housing → /work#housing.' ),
					array( 'name' => 'dark_card', 'label' => 'Dark card without photo', 'type' => 'checkbox' ),
				),
			),
		),
		'home'  => array(
			'page'  => 'home',
			'boxes' => array(
				'Hero (top of the homepage)' => array(
					array( 'name' => 'hero_title', 'label' => 'Headline' ),
					array( 'name' => 'hero_accent', 'label' => 'Headline, green part' ),
					array( 'name' => 'hero_text', 'label' => 'Intro', 'type' => 'textarea', 'rows' => 2 ),
					array( 'name' => 'hero_primary_label', 'label' => 'Main button text' ),
					array( 'name' => 'hero_secondary_label', 'label' => 'Second button text' ),
				),
				'Who we are' => array(
					array( 'name' => 'who_title', 'label' => 'Headline' ),
					array( 'name' => 'who_accent', 'label' => 'Headline, green part' ),
					array( 'name' => 'who_heading', 'label' => 'Section heading (e.g. Research and Advice for Safer, Affordable Homes)' ),
					array( 'name' => 'who_text', 'label' => 'Intro', 'type' => 'textarea', 'rows' => 2 ),
				),
				'Closing band (bottom of every page)' => array(
					array( 'name' => 'closing_title', 'label' => 'Headline, first part' ),
					array( 'name' => 'closing_accent', 'label' => 'Headline, green word' ),
					array( 'name' => 'closing_title_end', 'label' => 'Headline, after the green word' ),
					array( 'name' => 'closing_text', 'label' => 'Intro', 'type' => 'textarea', 'rows' => 2 ),
				),
			),
		),
		'about' => array(
			'page'  => 'about',
			'boxes' => array(
				'Intro' => array(
					array( 'name' => 'intro_title', 'label' => 'Headline' ),
					array( 'name' => 'intro_accent', 'label' => 'Headline, green part' ),
					array( 'name' => 'intro', 'label' => 'Intro paragraph', 'type' => 'textarea' ),
					array( 'name' => 'profile', 'label' => 'Profile paragraph', 'type' => 'textarea' ),
					array( 'name' => 'portrait', 'label' => 'Portrait', 'type' => 'image' ),
					array( 'name' => 'founder_name', 'label' => 'Name on the portrait' ),
					array( 'name' => 'founder_role', 'label' => 'Role on the portrait' ),
				),
				'Vision' => array_merge(
					array( array( 'name' => 'vision_lead', 'label' => 'Vision statement', 'type' => 'textarea', 'rows' => 3 ) ),
					$vision
				),
				'Mission' => $mission,
				'Founder & Chair' => array(
					array( 'name' => 'credentials', 'label' => 'Name with credentials' ),
					array( 'name' => 'qualifications', 'label' => 'Qualifications', 'type' => 'lines' ),
					array( 'name' => 'qualifications_note', 'label' => 'Qualifications note', 'help' => 'Leave empty to hide.' ),
					array( 'name' => 'experience', 'label' => 'Professional experience', 'type' => 'textarea' ),
					array( 'name' => 'policy', 'label' => 'Policy contributions', 'type' => 'textarea' ),
					array( 'name' => 'research_intro', 'label' => 'Research intro', 'type' => 'textarea', 'rows' => 2 ),
					array( 'name' => 'publications', 'label' => 'Publications', 'type' => 'lines' ),
					array( 'name' => 'research_note', 'label' => 'Research note', 'help' => 'Leave empty to hide.' ),
					array( 'name' => 'engagements_note', 'label' => 'Engagements note', 'help' => 'The engagements list itself comes from Events. Leave empty to hide.' ),
					array( 'name' => 'network', 'label' => 'Leadership and advisory network', 'type' => 'textarea', 'rows' => 2 ),
					array( 'name' => 'contact_text', 'label' => 'Contact text', 'type' => 'textarea', 'rows' => 2 ),
				),
			),
		),
		'site'  => array(
			'page'  => 'site-settings',
			'boxes' => array(
				'Contact details' => array(
					array( 'name' => 'email', 'label' => 'Email', 'type' => 'email' ),
					array( 'name' => 'phone', 'label' => 'Phone' ),
					array( 'name' => 'phone_country', 'label' => 'Phone label', 'help' => 'For example: UK.' ),
					array( 'name' => 'address', 'label' => 'Office address', 'type' => 'textarea', 'rows' => 2 ),
					array( 'name' => 'website', 'label' => 'Website address', 'type' => 'url' ),
				),
				'Social media' => array(
					array( 'name' => 'linkedin', 'label' => 'LinkedIn', 'type' => 'url', 'help' => 'Leave a link empty to hide its icon.' ),
					array( 'name' => 'x', 'label' => 'X', 'type' => 'url' ),
					array( 'name' => 'facebook', 'label' => 'Facebook', 'type' => 'url' ),
					array( 'name' => 'instagram', 'label' => 'Instagram', 'type' => 'url' ),
					array( 'name' => 'youtube', 'label' => 'YouTube', 'type' => 'url' ),
				),
				'Footer' => array(
					array( 'name' => 'footer_about', 'label' => 'Footer intro', 'type' => 'textarea', 'rows' => 2 ),
					array( 'name' => 'copyright', 'label' => 'Copyright line' ),
				),
			),
		),
	);
	return $schema;
}

/** The field groups that apply to a post. */
function fah_groups_for( $post ) {
	$post = get_post( $post );
	if ( ! $post ) {
		return array();
	}
	$groups = array();
	foreach ( fah_schema() as $key => $group ) {
		if ( isset( $group['post_type'] ) && $post->post_type === $group['post_type'] ) {
			$groups[ $key ] = $group;
		} elseif ( isset( $group['page'] ) && 'page' === $post->post_type && $post->post_name === $group['page'] ) {
			$groups[ $key ] = $group;
		}
	}
	return $groups;
}

/** Flat list of fields for a post. */
function fah_fields_for( $post ) {
	$fields = array();
	foreach ( fah_groups_for( $post ) as $group ) {
		foreach ( $group['boxes'] as $box ) {
			foreach ( $box as $f ) {
				$fields[ $f['name'] ] = $f + array( 'type' => 'text' );
			}
		}
	}
	return $fields;
}
