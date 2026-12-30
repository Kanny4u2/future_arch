<?php
/**
 * FutureARCH → Start here: the first screen editors see. One card per part of the website, in plain words,
 * with "Edit" and "View on website", and a note on the cards that already have saved changes.
 */

defined( 'ABSPATH' ) || exit;

/** A link to the edit screen of one of the plugin's field pages (About page, Site settings, Privacy Notice). */
function fah_dash_page_link( $slug ) {
	$p = get_page_by_path( $slug );
	return $p ? get_edit_post_link( $p->ID, 'raw' ) : '';
}

function fah_dash_has_edits( $key ) {
	if ( 'home' === $key ) {
		return (bool) fah_home_edits();
	}
	return function_exists( 'fah_page_edits' ) && (bool) fah_page_edits( $key );
}

function fah_dash_pages_link( $key ) {
	return admin_url( 'admin.php?page=futurearch-pages&edit=' . rawurlencode( $key ) );
}

/** Groups of cards: [ title, intro, cards[ name, what, edit url, view path, edits key ] ]. */
function fah_dash_groups() {
	return array(
		array(
			'The pages of the website',
			'Text, buttons, links and photos on each page.',
			array(
				array( 'Homepage', 'Every section of the front page, from the top banner to the closing band.', admin_url( 'admin.php?page=futurearch-home' ), '/', 'home' ),
				array( 'About', 'The About page’s headings, photos and boxes.', fah_dash_pages_link( 'about' ), '/about', 'about' ),
				array( 'About: founder profile', 'Dr Sindhu’s introduction, vision, mission, qualifications and publications.', fah_dash_page_link( 'about' ), '/about', '' ),
				array( 'Our Focus and the seven pillars', 'The pillars page, and each pillar’s own page.', fah_dash_pages_link( 'our-focus' ), '/our-focus', 'our-focus' ),
				array( 'Pillar pages', 'Heading, introduction, photos and research priorities of each pillar.', fah_dash_pages_link( 'pillar' ), '/our-focus/housing-finance', 'pillar' ),
				array( 'Our Approach', 'The six-stage cycle and what each stage produces.', fah_dash_pages_link( 'our-approach' ), '/our-approach', 'our-approach' ),
				array( 'Research', 'Featured research, the chart and the research programmes.', fah_dash_pages_link( 'research' ), '/research', 'research' ),
				array( 'Knowledge Hub', 'Resource types and the visual data.', fah_dash_pages_link( 'knowledge' ), '/knowledge', 'knowledge' ),
				array( 'Global Engagement', 'Regions and documented engagement.', fah_dash_pages_link( 'global-engagement' ), '/global-engagement', 'global-engagement' ),
				array( 'Global Dialogue', 'Featured dialogues and how each event works.', fah_dash_pages_link( 'global-dialogue' ), '/global-dialogue', 'global-dialogue' ),
				array( 'Work With Us', 'Programmes, partners and how to start.', fah_dash_pages_link( 'work-with-us' ), '/work-with-us', 'work-with-us' ),
				array( 'FutureARCH Academy', 'Ways to learn and the 2027 summer school.', fah_dash_pages_link( 'academy' ), '/academy', 'academy' ),
				array( 'Sustainable Development Goals', 'The texts on the goals page (the goals and icons follow UN rules).', fah_dash_pages_link( 'sdg' ), '/sdg', 'sdg' ),
				array( 'Support Our Mission', 'Ways to support, how support is used and the enquiry card.', fah_dash_pages_link( 'donate' ), '/donate', 'donate' ),
				array( 'Our Work', 'Banner, phone story, How We Work, Find out more and the gallery.', fah_dash_pages_link( 'work' ), '/work', 'work' ),
				array( 'Events page', 'Banner, labels and the event record.', fah_dash_pages_link( 'events' ), '/events', 'events' ),
				array( 'Blog page', 'Banner, list labels and the book review.', fah_dash_pages_link( 'blog' ), '/blog', 'blog' ),
				array( 'Contact', 'The contact page’s heading, text and photo.', fah_dash_pages_link( 'contact' ), '/contact', 'contact' ),
				array( 'Leadership', 'The leadership page and its principles.', fah_dash_pages_link( 'leadership' ), '/about/leadership', 'leadership' ),
			),
		),
		array(
			'Things you add to',
			'New items appear on the website as soon as you publish them.',
			array(
				array( 'Events', 'Add an event, or update one. Shown on the Events and About pages.', admin_url( 'edit.php?post_type=fa_event' ), '/events', '' ),
				array( 'Blog posts', 'Write an article and press Publish to put it on the website. Drafts, scheduled and password-protected posts stay hidden until they are published. The featured image becomes its card photo.', admin_url( 'edit.php' ), '/blog', '' ),
				array( 'Our Work themes', 'The five cards in What We Do and on the Our Work page.', admin_url( 'edit.php?post_type=fa_theme' ), '/work', '' ),
				array( 'Visits gallery', 'Photos of visits and meetings, on the Events and Work With Us pages.', fah_dash_pages_link( 'visits' ), '/events#visits', 'visits' ),
				array( 'Photos and files', 'Upload photos once, then choose them in any photo field.', admin_url( 'upload.php' ), '', '' ),
			),
		),
		array(
			'Across the whole website',
			'Shown on every page.',
			array(
				array( 'Menu, footer, contact form and search engines', 'The header menu, footer links, floating buttons, the contact form and each page’s title in Google.', fah_dash_pages_link( 'site' ), '/', 'site' ),
				array( 'Contact details and social media', 'Email, phone, address, social media links and the footer text.', fah_dash_page_link( 'site-settings' ), '/contact', '' ),
				array( 'Privacy Notice', 'The privacy text, written like an ordinary page.', fah_dash_page_link( 'privacy' ), '/privacy', '' ),
			),
		),
	);
}

function fah_render_dashboard() {
	$site = untrailingslashit( (string) fah_next_url() );
	?>
	<div class="wrap fah-dash">
		<h1>Edit the FutureARCH website</h1>
		<p class="fah-lead">Choose what you want to change. Everything you save here appears on the website a moment later.</p>

		<ol class="fah-dash-how">
			<li><strong>Open</strong> a page below.</li>
			<li><strong>Change</strong> any text or photo. Each field shows what the website shows now; changed fields turn amber.</li>
			<li><strong>Save changes</strong> at the bottom, then <strong>View on website</strong> to check.</li>
		</ol>

		<?php if ( ! $site && current_user_can( 'manage_options' ) ) : ?>
			<div class="notice notice-warning inline"><p>The website is not connected yet. <a href="<?php echo esc_url( admin_url( 'admin.php?page=futurearch-connection' ) ); ?>">Open Connection (set-up)</a></p></div>
		<?php endif; ?>

		<?php foreach ( fah_dash_groups() as $group ) : ?>
			<h2 class="fah-dash-group"><?php echo esc_html( $group[0] ); ?></h2>
			<p class="fah-dash-intro"><?php echo esc_html( $group[1] ); ?></p>
			<div class="fah-dash-grid">
				<?php foreach ( $group[2] as $card ) : ?>
					<?php
					list( $name, $what, $edit, $path, $key ) = $card;
					if ( ! $edit ) {
						continue;
					}
					$changed = $key && fah_dash_has_edits( $key );
					?>
					<div class="fah-dash-card">
						<h3>
							<a href="<?php echo esc_url( $edit ); ?>"><?php echo esc_html( $name ); ?></a>
							<?php if ( $changed ) : ?><span class="fah-dash-badge">Your changes are live</span><?php endif; ?>
						</h3>
						<p><?php echo esc_html( $what ); ?></p>
						<p class="fah-dash-actions">
							<a class="button button-primary" href="<?php echo esc_url( $edit ); ?>">Edit</a>
							<?php if ( $site && '' !== $path ) : ?>
								<a class="button" href="<?php echo esc_url( $site . $path ); ?>" target="_blank" rel="noopener">View on website ↗</a>
							<?php endif; ?>
						</p>
					</div>
				<?php endforeach; ?>
			</div>
		<?php endforeach; ?>

		<p class="fah-dash-foot">
			Not sure where something is? Open the page and use the search box at the top to find any text.
			The design (layout, colours, fonts) is fixed, so nothing here can break the look of the website.
		</p>
	</div>
	<?php
}

add_action( 'admin_enqueue_scripts', function ( $hook ) {
	if ( 'toplevel_page_futurearch' === $hook ) {
		wp_enqueue_style( 'fah-dash', FAH_URL . 'assets/dashboard.css', array(), FAH_VERSION );
	}
} );
