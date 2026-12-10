# Editing the site in WordPress

The website's content is edited in a local WordPress. The Next.js site reads it and shows it in the site's own design. WordPress is only the editing screen: visitors never see it.

## Start

```bash
npm run cms      # WordPress at http://localhost:8080/wp-admin
npm run dev      # the site at http://localhost:3000
```

The first time on a new machine, run `npm run cms:setup`. It installs WordPress into `wordpress/`, which git ignores, fills it with the site's current content, and prints the admin password. It needs PHP 8, WP-CLI and Node. It uses SQLite, so no MySQL is needed.

## What is editable where

| On the site                                            | In WordPress                                                                                          |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| Blog list and articles                                 | **Posts**. The featured image becomes the card photo.                                                 |
| Events page, and the engagements on the About page     | **Events**. Date, format, role, description, organiser.                                               |
| Our Work cards, and the themes on the homepage         | **Our Work themes**. Focus areas, icon, photo (featured image), card order (Page Attributes → Order). |
| Homepage hero, "Who we are" intro, closing band        | **Pages → Home**                                                                                      |
| About page: intro, portrait, vision, mission, founder  | **Pages → About** (tabs along the top of the fields)                                                  |
| Email, phone, address, social media links, footer text | **Pages → Site settings**                                                                             |
| Privacy Notice                                         | **Pages → Privacy Notice** (the normal block editor)                                                  |

A saved change shows on the site on the next page load. WordPress tells the site to refresh, through `/api/revalidate`.

Still written in code (`content/`): the homepage figures, the globe and its region cards, "How we work", the featured cards, the gallery, the event record panel and the partner strip.

## How it fits together

- `cms/futurearch-content.php` defines the content types and the field screens. It is linked into `wordpress/wp-content/mu-plugins`, so it is always on. Fields use Advanced Custom Fields (free).
- `lib/wp.ts` fetches from the WordPress REST API. If `WORDPRESS_URL` is not set, or WordPress is not running, every page falls back to the built-in content in `content/`, so the site always builds.
- `.env.local` holds `WORDPRESS_URL` and `REVALIDATE_SECRET`. The secret must match `FUTUREARCH_REVALIDATE_SECRET` in `wordpress/wp-config.php`.
- `cms/seed.php` copies the built-in content into WordPress. It is safe to re-run: it rewrites the Home, About and Site settings fields, and adds events and themes only when there are none.
