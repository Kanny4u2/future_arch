# Editing the site in WordPress

The website's content is edited in WordPress, using the **FutureARCH Headless** plugin. The Next.js site reads the content and shows it in its own design. WordPress is only the editing screen: visitors never see it.

## Put it on Hostinger (or any WordPress)

1. Build the plugin with `npm run cms:plugin`. This creates `dist/futurearch-headless.zip`, with the site's current text and photos bundled inside.
2. In WordPress, go to **Plugins → Add New → Upload Plugin**, choose the zip, then **Install** and **Activate**. Activation sets up everything itself:
   - It creates the Home, About, Site settings and Privacy Notice pages.
   - It fills in all the current content, events, themes and photos.
   - It switches permalinks to "Post name".
   - It stops LiteSpeed from caching the content.
3. Open **FutureARCH** in the WordPress menu and follow its three steps:
   1. Type the website's address and press **Save**.
   2. Copy the two lines shown into your Next.js app's environment variables, then redeploy the app. On Hostinger: hPanel → your Node.js app → Environment variables.
   3. Press **Test connection**. "Connected" means it works.

Once connected:

- Anyone who opens the WordPress address is sent to the website.
- "View" links in WordPress open the real website pages.
- Search engines are told to ignore WordPress.

## How editors use it

Open **FutureARCH website → Start here**. It lists every part of the website as a card, in plain words, each with
**Edit** and **View on website**, and marks the cards that already have saved changes. In an editor:

- the sections of the page are listed on the left, with how many fields are changed in each;
- every field shows what the website shows now, with a short hint under the tricky ones (photo descriptions, captions, links);
- a changed field turns amber and gets **Restore original**; **Undo all changes in this section** asks for a second click;
- links offer a list of the website's pages, and say which page they open;
- photos are chosen or uploaded from the Media Library, with a preview;
- list items fold to one line with their name, and can be moved, removed or added;
- the search box finds any text on the page and jumps to it;
- titles and descriptions for search engines show their length against what Google displays;
- the bar at the bottom says when there are unsaved changes, and leaving the page asks first.

The technical set-up (website address, secret, connection test) is under **Connection (set-up)**, for admins only.

## What is editable where

| On the site                                            | In WordPress                                                                                  |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| Blog list and articles                                 | **Posts**. Only published posts appear on the website: drafts, scheduled, pending, private and password-protected posts stay hidden, and an unpublished post's address shows "not found". The website refreshes as soon as a post is published, unpublished or goes live at its scheduled time. The featured image becomes the card photo. The plugin adds the website's three starting articles as ordinary posts (never re-adding one that was deleted). |
| Events page, and the engagements on the About page     | **Events**                                                                                    |
| Our Work cards, and the themes on the homepage         | **Our Work themes**. The featured image is the photo; Page Attributes → Order sets the order. |
| Every homepage section: text, links, lists and photos  | **FutureARCH → Homepage** (one tab per section; add, remove and reorder rows; image picker) |
| Header menu and button, footer links, floating buttons, contact form, page titles and descriptions for search engines, small shared labels | **FutureARCH → Other pages → Site-wide** |
| Inner pages: text, links, lists and photos             | **FutureARCH → Other pages** (choose the page, then a tab per section): About, Our Approach, Our Focus, the seven pillar pages, Research, Knowledge Hub, SDGs, Academy, Work With Us, the visits gallery, Global Engagement, Global Dialogue, Support Our Mission, Events (banner, event labels, event record), Our Work (banner, phone story, How We Work, Find out more, gallery), Blog (banner, article labels, book review), Contact, Leadership |
| About page: intro, portrait, vision, mission, founder  | **FutureARCH → About page**                                                                   |
| Email, phone, address, social media links, footer text | **FutureARCH → Site settings**                                                                |
| Privacy Notice                                         | **FutureARCH → Privacy Notice** (the normal block editor)                                     |

A saved change shows on the website on its next page load.

On **Homepage** and **Other pages**, every field shows what the website shows now. Only changes are saved, so updates to the website's own text still come through where nobody changed it; emptying a field and saving goes back to the website's text, so the page is never blank; "Reset this section" drops the edits for one section, and **Replace with the website's current content** on the FutureARCH screen drops them all. The design (layout, colours, fonts) is not editable, so the site cannot be broken from WordPress.

Still written in code (`content/`): the SDG goal lists and icons (official UN artwork rules), the globe's countries, and the design. In lists, an edited list replaces the website's list, so after adding, removing or moving rows each row is saved in full.

## Local development

```bash
npm run cms:setup   # first time only: WordPress in wordpress/ (SQLite, git-ignored), prints the admin password
npm run cms         # WordPress at http://localhost:8080/wp-admin
npm run dev         # the site at http://localhost:3000
```

The local WordPress links the plugin straight from `cms/futurearch-headless`, so edits to it apply at once.

## How it fits together

- `cms/futurearch-headless/` is the plugin source:
  - `includes/schema.php` lists every field.
  - `includes/fields.php` draws the edit screens and serves the fields in the REST API under `acf`.
  - `includes/connection.php` holds the Connection screen and the refresh-on-save.
  - `includes/headless.php` handles the redirects, links and cache headers.
  - `includes/starter-content.php` holds the first-run import.
- `cms/build-plugin.sh` bundles the starter content (`cms/export-content.mjs`) and photos, then zips the plugin.
- `lib/wp.ts` fetches from the WordPress REST API. If `WORDPRESS_URL` is not set, or WordPress does not answer, every page falls back to the built-in content in `content/`, so the site always builds.
- `app/api/revalidate` is where WordPress asks the site to refresh. It checks `REVALIDATE_SECRET`.
