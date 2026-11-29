# just4meed.com

Placeholder homepage for Just4Me Education, served by GitHub Pages at https://just4meed.com.

- `index.html`: the homepage (no forms, `noindex` for now).
- `sample/`: sample content page (click-to-play videos, lesson PDFs, podcast demo).
- `level-setting/`: Level Setting page for testers, with the Reading and Math level checks (`reading/`, `math/`). Questions are in `items-reading.js` and `items-math.js`; `check.js` runs both checks and keeps everything in the page's memory (nothing saved or sent). Results download as one HTML file or print to PDF.
- `games/dig-site/`: Dig Site, an example learning game linked from the sample page. The parent picks grade (3-8), subject, topic and grid size; the student answers questions to earn digs and uncover fossils. Questions are in `questions.js` (Maryland, sample content); `dig.js` runs the game in the page's memory (nothing saved or sent).
- `research/`: The Research Behind Just4Me, a parent-friendly summary of the peer-reviewed research behind Just4Me's design, with a linked citation for every claim. `search.js` filters the topics as the visitor types (in the page only, nothing sent).
- `privacy/`: the privacy notice for families. Update it whenever the site starts using a new outside service.
- `fonts/`: the site's fonts, stored here so pages load nothing from Google.
- `CNAME`: tells GitHub Pages to serve this site at just4meed.com.
- The sample demo lives separately at https://demo.just4meed.com (repo `just4me-education-demo`).

## Security

- `SECURITY.md`: what the site allows, how to add videos, audio, PDFs and links safely, and how to report a problem.
- `styles.css`, `sample/styles.css`, `site.js`: page styles and scripts, kept in files so the security policy can block all inline and injected code.
- `.well-known/security.txt`: public security contact (renew `Expires` yearly).
- `.github/workflows/security-check.yml`: checks every change, runs the browser tests in Chrome and Chromium, and checks the live site weekly.
- `tests/browser_tests.py`: browser tests that visitors can read every page, follow links, use the Copy, podcast and video buttons, load nothing from other sites until a video is played, open PDFs and watch videos (including accessibility, keyboard, mobile and dark mode), and that injected code is blocked.
- `docs/security/`: GitHub settings checklist, and a checklist for a move to Wix.
