# Natalia Torres — portfolio

A retro, tech-meets-outdoors portfolio for Natalia's social video production and UGC work. Pixel landscapes and forest-green panels frame real video work, historical social metrics, and testimonials.

## Editing

This is a plain HTML, CSS, and JavaScript site, with no build dependencies.

- `index.html`: copy, projects, and contact links.
- `styles.css`: layout, colors, typography, and responsive styles.
- `assets/`: local images and video assets.
- `script.js`: small progressive enhancements.

Forty-six videos and their poster images are hosted locally. All eight cards use the same video picker (`.episodes`); tapping a thumbnail swaps the in-card player, label, and stats. Without JavaScript the thumbnails link directly to the video files. Videos load only when played; native controls work without JavaScript. Original Instagram links are available below the corresponding cards.

## Updating work

Each `.video-card` in `index.html` contains its video, poster, written summary, and optional metric badges. Put new media in `assets/`, use descriptive filenames, keep `preload="none"` and `playsinline`, and update the video label and summary. Include captions in video exports or add a WebVTT track for new spoken content.

To add a local video to a case study, add an `<li>` to that card's `.episodes` list with `href` (video), `data-poster`, `data-label`, `data-title`, and `data-stats` (`views|likes|comments|shares`; leave a value empty to hide that stat), then update the video count in `.episodes-label`. Keep local videos ordered by views from highest to lowest and update the default player, poster, and stats to match the first clip. Keep original Instagram links in the same order as their thumbnails. The welcome tile selects its clip by video URL, independent of the order.

The sixteen case-study metric sets were matched to the original Canva case-study video IDs and their adjacent statistics. They are historical snapshots, not live counters. Do not mix metrics between clips. The outdoor reel stats come from Natalia and her public Instagram posts (December 2026); views and shares come from Natalia, as do all four stats for outdoor explainer video 5. For the four GitHub Universe 2026 reels (videos 5–8), views and shares come from Natalia, and likes and comments come from GitHub’s public Instagram posts (December 2026).

Tech + AI community views and shares come from Natalia, and likes and comments come from the supplied public Instagram posts (December 2026).

The Dodo clips and posters come from the seven Instagram reels supplied by Natalia. Their exact views (`video_view_count`), likes (`edge_liked_by.count`), and comments (`edge_media_to_comment.count`) are public Instagram embed snapshots retrieved December 3, 2026. Exact counts remain in `data-stats`; comma-separated numbers display in compact notation so they fit the cards. Shares are unavailable and are hidden, not assumed zero.

The “23M views on featured videos (approx.)” stat rounds the 23,280,786 views summed once per video across the 46 local picker entries to the nearest million: the previous 9,955,500 plus 13,325,286 from The Dodo. It excludes unlisted work and is not a career-total estimate or a count of unique viewers; recalculate it when view counts change.

Photos, videos, brand logos, testimonials, and factual source copy come from Natalia's existing portfolio, https://nataliabtorres.com/. Testimonial excerpts preserve the original wording and attribution. Pixel landscape graphics and the site layout were created for this redesign. Google Fonts supplies Pixelify Sans, Press Start 2P, and DM Sans, with local system fallbacks.

The résumé download in the welcome and About sections uses `assets/natalia-torres-resume.pdf`, a text-based PDF created from Natalia's supplied résumé screenshots. To update both links, replace this file with the latest public-facing PDF at the same path.

## Preview

Run `python3 -m http.server 8000` from this directory, then open `http://localhost:8000`.

## Publishing

The GitHub Actions workflow deploys on pushes to `main` or a manual dispatch. In repository **Settings → Pages**, select **GitHub Actions** as the source. The intended URL is https://natcat8.github.io/.

No custom domain is configured. The existing nataliabtorres.com site and DNS are unchanged.
