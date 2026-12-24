# gavanquimby.github.io

My portfolio site: https://gavanquimby.github.io

Plain HTML, CSS, and a little JavaScript, hosted on GitHub Pages. No build step.

## December 2026 redesign

I rebuilt the whole site. Here is what changed.

### Design

- New look in navy, gold, and IT gray, with Art Deco touches: a stepped frame on my headshot, gold trim on rounded photos, and the inline lettering on my name.
- A logo of my own (hair, glasses, and mustache), used in the menu, the footer, and the browser tab.
- New fonts: Big Shoulders for headings and Hanken Grotesk for text, both hosted in this repo.
- Same spacing between every section, and checked on screens from 360 to 2560 pixels wide.
- A new preview image for when the site is shared.

### Main page

Everything now runs in this order:

1. **Intro**, with a link to my resumé
2. **Currently on the Job at Penn State Hazleton**: what I do day to day, plus a photo slider from Penn State IT
3. **Education and Certifications**: CompTIA Security+, Network+, and A+ (valid through September 2029), Canva Essentials, my skills, and graduation
4. **Internship at Settlers Hospitality**: photos from the field, with a link to the full write-up
5. **My Personal Home Lab**: the photo backup server behind my Christmas tree
6. **Home AI Assistant**: progress so far, and a diagram of how my phone reaches it privately
7. **On My GitHub**, and more projects
8. **Two Terms as Student Government President**: my time as president, what CCSG is, the resolutions I helped pass, my teams, the campus garden, and awards
9. **Volunteerism**: THON 2025 and a service trip to Seattle
10. **Lately on LinkedIn**
11. **Let's Talk**

### Photo sliders

- Seven sliders, with previous, next, and pause buttons.
- Photos move on every 8 seconds. They stop when someone hovers, touches, or uses the keyboard, when the slider is off screen, or when a visitor's device asks for less motion.
- The awards slider waits for the reader, since there is more to read.

### Write-ups

- `homelab.html` and `settlers-hospitality.html` were restyled to match, with the same content.
- Older page addresses (`about.html`, `experience.html`, `leadership.html`, `portfolio.html`, `contact.html`) still work and lead to the right section.

### Behind the scenes

- Corrected the Patrick J. Rose Award to 2025.
- Photos load as you scroll and are sized for the web.
- Descriptions on every photo for screen readers, a skip link, and visible keyboard focus.
- Removed the old theme's styles, scripts, and fonts.

## What's in here

| File | What it does |
| --- | --- |
| `index.html` | The main page |
| `homelab.html`, `settlers-hospitality.html` | Longer write-ups |
| `site.css`, `pages.css` | Styles for the whole site, and for the write-ups |
| `site.js` | The phone menu and photo sliders |
| `img/`, `fonts/`, `documents/` | Photos, fonts, and PDFs |

## Making small changes

- **Slider speed:** change `SECONDS` in `site.js`.
- **LinkedIn posts:** three links and titles near the bottom of `index.html`, newest first.
- **Resumé:** replace `documents/gavan-quimby-resume.pdf` and keep the same file name.

Fonts are under the SIL Open Font License.
