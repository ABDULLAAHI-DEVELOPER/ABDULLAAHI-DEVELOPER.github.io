# Abdilahi | Software Developer Portfolio

Live: https://abdilahi-developer.github.io/

A professional portfolio in plain HTML, CSS and JavaScript (no build step). Dark glass design, one cyan accent, accessible project modals with per-project tabs, and all content in one place.

## Edit your content

Everything you need to change is in **one object at the top of `js/main.js`** called `SITE`:

- `profile`: name, location, photo, rotating titles, intro, about text, education, skill groups
- `education.year`: the graduation year — set to `2026`
- `contact`: WhatsApp number (digits only, with country code), email, GitHub link
- `expertise`: the four cards in the Expertise section
- `projects`: for each project — name, short and full descriptions, tech, links, screenshots, modules,
  `problemSolving` (4-6 short points) and `architecture` (`points`, a `diagram` key and a `caption`)
- `thesis`: the graduation project — one featured card in its own **Thesis Project** section (right
  after Projects), opening the same modal as the projects with its own tabs:
  - `github`: while it is empty, every "View on GitHub" button renders **disabled** with the tooltip
    "Repository coming soon". Paste the real repository URL (marked `[CONFIRM: GitHub repository URL]`
    in a comment) to enable them all at once (card, modal header, overview and end rows).
  - `demo`: optional (marked `[CONFIRM: live demo URL, optional]` in a comment). Paste a real URL and
    a "Live Demo" button appears on the card and in the modal; leave `''` to hide it.
  - `pdf`: optional. Set a link (e.g. `'assets/projects/thesis/thesis.pdf'`) to show a
    "Read the thesis (PDF)" button. Leave `''` to hide it.
  - `tabLabels`: the four thesis tabs. The keys are also the deep-link slugs.

An empty link (`''`) hides its button. The contact form stays hidden until a WhatsApp number or email is filled in.

The GitHub handle `` and all repository links must stay as they are — only the display name is "Abdilahi".

## Where "Somaliland" and "Kenya" belong

- Your location is **Nairobi, Kenya** everywhere (profile, hero, footer, meta tags, README).
- "Somaliland" appears **only** as a project fact: UNISCO is built for Somaliland, and the thesis
  platform (Digital Health & Fitness) was made for Borama Town, Somaliland. "Kenya" appears only
  inside project facts (Sema Kenya).
- Do not add origin statements ("from ...") anywhere.

## Project modal tabs

Each software project modal has four tabs: **Overview | Problem Solving | Architecture | Screenshots & Modules**.

The thesis entry defines its own labels through `tabLabels`: **Overview | Problem & Objectives | Methodology & Design | Modules & Screenshots**.
Other projects keep the default labels — add a `tabLabels` object to any project to relabel its tabs.

- The screenshot gallery and module cards live in the last tab, unchanged.
- Tabs are keyboard accessible: focus a tab and use Left/Right arrows, Home and End.
- Deep links still work:
  - `#project/unisco` opens the project on the Overview tab
  - `#project/unisco/architecture` opens it directly on a specific tab
  - tab keys are `overview`, `problem-solving`, `architecture`, `screenshots`
- Thesis deep links use the thesis tab keys:
  - `#project/thesis` — Overview
  - `#project/thesis/problem-objectives` — Problem & Objectives
  - `#project/thesis/methodology` — Methodology & Design
  - `#project/thesis/modules-screenshots` — Modules & Screenshots

Closing the thesis modal returns to `#thesis`; closing a project modal returns to `#projects`.

## Replace the images

1. Put your photo in `assets/` (for example `assets/me.jpg`) and set `profile.photo` to that path.
2. Put real screenshots in `assets/projects/<project>/` and change the file names in that project's
   `screenshots` list and in each module's `image`. PNG, JPG, WEBP and SVG all work.
3. Keep screenshots around 1600 x 1000 pixels and module images around 400 x 300 for the best look.

### Truck Accounting screenshots (project id: `truck-accounting`)

Done. The nine gallery shots (`shot-1.webp` … `shot-9.webp`) are in `assets/projects/truck-accounting/`
and listed in the project's `screenshots` array in `js/main.js` (the card cover uses the first one).
Module cards keep their icons and render without images — a module without `image` renders fine.

Still to do: the truck project's **View on GitHub** button points to a placeholder repo URL
(`https://github.com//truck-accounting`, marked `TODO` in `js/main.js`).
When the repository is up, replace that `github` value with the real link — the button, its
primary styling and the end-of-modal action row update automatically.

### Thesis screenshots and module images (folder: `assets/projects/thesis/`)

Done. The eight gallery shots (`shot-1.webp` … `shot-8.webp`) are in the folder and are picked up
**automatically** — `shot-1.webp` is the featured card cover, and every file found becomes a gallery
shot, in number order (up to `shot-8.webp`). All shots are padded to 1600 x 1000 (16:10) on the
app's dark background, so the gallery and card cover never crop them.

| File | What it shows |
| --- | --- |
| `shot-1.webp` | Home: exercise preview library (becomes the card cover) |
| `shot-2.webp` | User registration (Create Account tab) |
| `shot-3.webp` | User login |
| `shot-4.webp` | Exercise categories in English |
| `shot-5.webp` | The same interface switched to Somali |
| `shot-6.webp` | Feedback and rating form (star selection) |
| `shot-7.webp` | Comments section |
| `shot-8.webp` | Administrator: exercise management |

`logo.webp` in the same folder is the app icon. It shows as the card cover only while no
screenshot exists, and it also sits at the **top-right corner of the thesis card wearing a small
graduation cap** (`.thesis-corner` / `.thesis-cap`, built in `js/main.js` and styled in
`css/style.css` — remove that block or set `thesis.logo` to `''` to hide the corner decoration).

Still optional:

- **Module images:** save them as `module-1.webp`, `module-2.webp`, … in the same folder, then add
  `image: 'assets/projects/thesis/module-1.webp'` (and so on) to the matching module in
  `SITE.thesis.modules` in `js/main.js`. A module without an `image` still renders fine, icon only.
- You can also list screenshots by hand in `SITE.thesis.screenshots` like the other projects — a
  manual list always wins over auto-detection.

Module order in `SITE.thesis.modules` (1 to 7): User Registration, User Login, Exercise Content,
Language Switching, Feedback and Rating, Comments, Administrator.

Keep screenshots around 1600 x 1000 pixels and module images around 400 x 300 pixels, in WebP
(a JPG can be renamed to `.webp` after converting, or listed manually).

## Facts marked [CONFIRM]

Search `js/main.js` for `CONFIRM` — currently:

1. `thesis.github` — `[CONFIRM: GitHub repository URL]`, a comment next to the empty `github` value.
   Until a real URL is pasted there, the "View on GitHub" buttons stay disabled with the
   "Repository coming soon" tooltip.
2. `thesis.demo` — `[CONFIRM: live demo URL, optional]`, a comment next to the empty `demo` value.
   The "Live Demo" button appears only when a real URL is pasted there.
3. `[CONFIRM: survey and interview sample size, optional]` — a comment on the requirements point
   of the Methodology & Design tab. Add the real numbers to that point only if you want them shown.
4. `[CONFIRM: key findings from testing, optional]` — a comment on the testing point of the
   Methodology & Design tab. The book describes the testing approach only (unit, integration,
   system, acceptance); do not add results the book does not state.

Already filled in:

1. `profile.education.year` — `2026` (BIT, Amoud University).
2. `contact.email` — `cabdallejeesto@gmail.com`.
3. `contact.whatsapp` — `+252636276247` (stored as digits `252636276247`; the WhatsApp button and the
   "Send on WhatsApp" form action both use it).

The truck project's GitHub link is the only other placeholder, marked `TODO` in `js/main.js`
(see the Truck Accounting section above).

## Publish changes

Commit and push to the `main` branch. GitHub Pages updates the live site within a minute or two.
No build step, no dependencies to install — everything is plain HTML, CSS and JavaScript.
