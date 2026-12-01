# FIT B25 Election Portal

A small, dependency-free website for the B25 Level 2 representative election.
It is plain HTML, CSS and JavaScript — no build step, no frameworks, no external
CDN requests.

## Pages

- `index.html` — the whole portal: overview, rules, voting mechanics, candidates and results notice.
- `styles.css` — layout, colours and responsive design.
- `app.js` — candidate data, filters, countdown and the vote link.

## Run locally

Open `index.html` in a browser, or serve the folder with any static server:

```powershell
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Customise before publishing

Everything editable lives at the top of `app.js`:

- `election.voteUrl` — paste the Google Form link. Until then the vote button
  explains that the link is not configured.
- `election.opensAt` / `election.closesAt` — ISO dates such as
  `2027-04-11T08:00:00`. Leave them empty to hide the countdown.
- `election.resultsUrl` — optional link to a results document or sheet.
- `candidates` — replace the placeholder nominees (copied from the B24
  reference site) with the real B25 list. Each entry has `name`, `index`,
  `degree` (`AI`, `IT` or `ITM`) and `gender`. If you have photos, add a
  `photo: "images/name.jpg"` field; the card falls back to initials if the
  image cannot load.

Update the hard-coded seat numbers in `index.html` if the B25 rules differ
from the reference election.

## Publish

Push to `main` on <https://github.com/Aaqil-cyber999/B25-reps>, then enable
**Settings → Pages → Deploy from a branch → main / root**. The site will be
served at <https://aaqil-cyber999.github.io/B25-reps/>.
