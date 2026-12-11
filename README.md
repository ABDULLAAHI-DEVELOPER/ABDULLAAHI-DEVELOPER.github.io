# Abdilahi | Software Developer Portfolio

Live: https://abdullaahi-developer.github.io/

A professional portfolio in plain HTML, CSS and JavaScript (no build step). Dark glass design, one cyan accent, accessible project modals with four tabs, and all content in one place.

## Edit your content

Everything you need to change is in **one object at the top of `js/main.js`** called `SITE`:

- `profile`: name, location, photo, rotating titles, intro, about text, education, skill groups
- `education.year`: the graduation year — currently `[CONFIRM: graduation year]`, replace it with the real year (e.g. `'2024'`)
- `contact`: WhatsApp number (digits only, with country code), email, GitHub link
- `expertise`: the four cards in the Expertise section
- `projects`: for each project — name, short and full descriptions, tech, links, screenshots, modules,
  `problemSolving` (4-6 short points) and `architecture` (`points`, a `diagram` key and a `caption`)

An empty link (`''`) hides its button. The contact form stays hidden until a WhatsApp number or email is filled in.

The GitHub handle `ABDULLAAHI-DEVELOPER` and all repository links must stay as they are — only the display name is "Abdilahi".

## Where "Somaliland" and "Kenya" belong

- Your location is **Nairobi, Kenya** everywhere (profile, hero, footer, meta tags, README).
- "Somaliland" appears **only** as a project fact (UNISCO is built for Somaliland); "Kenya" appears only inside project facts (Sema Kenya).
- Do not add origin statements ("from ...") anywhere.

## Project modal tabs

Each project modal has four tabs: **Overview | Problem Solving | Architecture | Screenshots & Modules**.

- The screenshot gallery and module cards live in the last tab, unchanged.
- Tabs are keyboard accessible: focus a tab and use Left/Right arrows, Home and End.
- Deep links still work:
  - `#project/unisco` opens the project on the Overview tab
  - `#project/unisco/architecture` opens it directly on a specific tab
  - tab keys are `overview`, `problem-solving`, `architecture`, `screenshots`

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
(`https://github.com/ABDULLAAHI-DEVELOPER/truck-accounting`, marked `TODO` in `js/main.js`).
When the repository is up, replace that `github` value with the real link — the button, its
primary styling and the end-of-modal action row update automatically.

## Facts marked [CONFIRM]

Search `js/main.js` for `CONFIRM` — currently:

1. `profile.education.year` — the graduation year at Amoud University (BIT program).

Already filled in:

1. `contact.email` — `cabdallejeesto@gmail.com`.
2. `contact.whatsapp` — `+252636276247` (stored as digits `252636276247`; the WhatsApp button and the
   "Send on WhatsApp" form action both use it).

The only remaining placeholder on the site is the truck project's GitHub link, marked `TODO` in
`js/main.js` (see the Truck Accounting section above).

## Publish changes

Commit and push to the `main` branch. GitHub Pages updates the live site within a minute or two.
No build step, no dependencies to install — everything is plain HTML, CSS and JavaScript.
