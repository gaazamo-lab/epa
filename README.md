# Masterclass event page — Ghana School of Law

One page for the **Legal Enforcement & Trial Advocacy Masterclass (EPA Offences Edition)**, with
four tabs: **Register**, **Programme**, **Timetable** and **About**. One link to share, one QR code
to scan at the door. The page opens on **Register**, so anyone scanning at the entrance lands
straight on the sign-in.

Plain HTML, CSS and JavaScript — no build step, no dependencies to install.

```
index.html          the event page
qr.html             printable sheet of QR codes (organisers only)
vercel.json         static hosting settings
assets/
  data.js           ALL the content and settings — edit this file
  app.js            renders the page, handles the tabs and deep links
  styles.css        styling — colours sampled from the flyer
                    (navy #01143c, row grey #f6f6f8, gold #a17f1e, rule #cdcbbe)
                    fonts: Archivo (title), Cinzel (crest wordmark), Poppins (everything else)
  qrcode.js         offline QR code generator (MIT, Kazuhiko Arase)
  qr.js             builds the QR sheet
  logo.png          GSL crest
source-material/    original Word documents and flyer (not deployed)
```

## Deploying to Vercel

The project is a static site, so there is nothing to build.

**Option A — from this folder (quickest)**

```bash
npm i -g vercel
cd web_page
vercel          # first run: answer the prompts, choose "Other" as the framework
vercel --prod   # publish
```

**Option B — from GitHub**

Push this folder to a repository, then in Vercel choose *Add New → Project*, import the repo and
deploy. Framework preset: **Other**. Build command: *(leave empty)*. Output directory: *(leave empty)*.

Either way you get a link such as `https://gsl-masterclass.vercel.app` — that is the link to share
and to put behind the QR codes. You can rename it under *Project → Settings → Domains*.

## The registration form

Attendance is captured in a separate system. The Register tab's button opens it in a new tab:

```js
attendanceUrl: 'https://forms.gslaw.school/surveys/32',
```

Change that line in [assets/data.js](assets/data.js) if the form moves. Leave it empty and the
button turns into a disabled "coming soon" instead.

## QR codes

Open `/qr.html` on the deployed site (for example `https://your-site.vercel.app/qr.html`).

- The **page address** box is pre-filled with the site's own address; change it if you are
  generating codes for a different domain.
- You get a code for each tab, plus one code per teaching day. Tick **include one code per session**
  for a code per individual session (44 codes).
- **Print sheet** prints them three to a row, ready to cut out and post.

Each code carries the link plus the section, so scanning it opens the page already on the right tab:

| Link                              | Opens                                              |
| --------------------------------- | -------------------------------------------------- |
| `.../` or `.../#register`         | Registration / attendance (the default tab)         |
| `.../#program`                    | Opening programme                                   |
| `.../#schedule`                   | Full timetable                                      |
| `.../#schedule/w1-wed`            | Timetable, scrolled to Week One Wednesday           |
| `.../#schedule/w2-fri-s3`         | Timetable, highlighting Week Two Friday, Session III |
| `.../#about`                      | About the masterclass                               |

Day codes are `w1`/`w2` + `mon`–`fri`; session codes add `-s1`, `-s2` or `-s3`.

The codes are generated in the browser, so no data is sent anywhere and the sheet works offline.
`qr.html` is marked `noindex`, but it is reachable by anyone who knows the address — it only contains
links to the public page.

## Editing the content

Everything the organisers change lives in [assets/data.js](assets/data.js):

| What                              | Where                                   |
| --------------------------------- | --------------------------------------- |
| Title, edition, date, venue, phone | `CONFIG`                               |
| Opening line-up (and its icons)   | `PROGRAM`                               |
| Guests to be acknowledged         | `GUESTS`                                |
| Timetable                         | `SCHEDULE`, `SESSION_TIMES`, `BREAKS`   |
| Fields on the registration form   | `REGISTRATION_FIELDS`                   |
| About tab                         | `STRANDS`, `LIFECYCLE`, `OUTCOMES`, `FACILITATORS` |

Day ids in `SCHEDULE` (`w1-mon`, `w2-fri`, …) are what the QR links point at — if you change one,
reprint the affected codes.

The Programme tab reproduces the printed flyer: masthead, navy time column, grey rows, gold
sub-lines and the closing lines. Each line-up row takes its drawing from `icon:` — one of
`welcome`, `mic`, `speaker`, `presentation`, `lectern`, `ribbon`, `camera`. The drawings are
vectors in `app.js` (`ICONS`), so they stay sharp at any size.

## Previewing locally

Open `index.html` in a browser, or serve the folder:

```bash
npx http-server .    # then open http://localhost:8080
```
