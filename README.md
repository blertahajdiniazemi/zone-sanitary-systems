# Zone Sanitary Systems — flow system build (Albanian)

A complete website for Zone Group Sanitary Systems. Plain HTML, CSS and
JavaScript. No build tools, no dependencies, no monthly fees.

Double-click `index.html` to see it. Everything works offline except the
web fonts, which need an internet connection.

This is the sibling of the Zone Real Estate site and shares its bones —
same motion timing, same card and button proportions, same "one data
file you edit" structure. What changed is the palette, the typography,
and the one idea the whole page is built around.

---

## The design decisions

**The page is one pipe run.** A hairline enters below the hero, turns
through every section joint, and leaves at the footer — left to right,
then right to left, serpentining down the page with a pulse travelling
through it and a valve node on each crossing. This is what the wave
dividers were on the real estate site, rebuilt as the thing this company
actually sells. If you add a section later, put a `.joint` between it and
the one before, and alternate `.joint--rev` so the run keeps zig-zagging.

**Palette: instrument, not aquarium.** The obvious answer for a plumbing
company is a bright blue with water splashing about. This uses near-black
teal with turquoise as *signal* — it appears where something happens: a
valve, an active state, a primary action. Large areas of bright turquoise
would make it a pool company. The restraint is the point.

**Type: engineered, not literary.** Real Estate uses Fraunces, a serif,
because property is warm. This uses Archivo, which is a signage face —
squarer, more industrial, and it holds up at the big sizes. Body text
stays Outfit and data stays DM Mono, both carried over from the sibling
site, which is what keeps the two feeling related.

**Signature: the pressure column.** Down the right edge on desktop. It
fills as you scroll, and the head is a real spring simulation — it
overshoots when you stop and settles back, the way a line does when a
valve closes. Same engine as the liquid gauge on the other site, with
the amplitude turned way down, because this one is meant to read as an
instrument rather than a lava lamp.

**No numbers we can't stand behind.** There are no completed-installation
counts, no years of experience, no response times, no "24/7", no
guarantees, no testimonials. If you want to add any of those later, add
the real ones.

---

## The motion system, piece by piece

| Effect | Where | How |
|---|---|---|
| Ambient masses | Behind everything | Three blurred masses on 43s–67s cycles. Unequal periods, so the combined pattern effectively never repeats. |
| Technical grid | Behind the hero | Fades out below the fold via a mask, so it reads as drafting paper rather than a spreadsheet. |
| Surfacing | All content | Rises into place on an overshoot curve. Squarer and shorter than the real estate site — this brand is precise. |
| Pipe run | Between sections | Two bordered boxes, not SVG: borders stay a true hairline at any screen width where a stretched viewBox would not. |
| Pressure column | Right edge, desktop | Spring-simulated head with a small velocity-driven ripple. |
| Hero schematic | Hero, right | The four stages light in order, hold, clear, repeat. Supply reaching drain. |
| Process nodes | Flow sections | Light in sequence when the row scrolls in, so six cards read as one route. |
| Card top edge | Hover | A supply line runs across the top, left to right. |
| Pointer wake | Desktop only | A faint cool light lagging behind the cursor. |

All of it stops under **prefers-reduced-motion**, with content left
visible and in place, and the flow indicators holding their lit state
instead of pulsing. Nothing gets stuck invisible.

---

## The files

| File | What it is | Do you edit it? |
|---|---|---|
| `content.js` | Your phone number, all interface text, and every service | **Yes — this is your file** |
| `images/` | The service illustrations | **Yes — swap in photos** |
| `index.html` | Page structure | No |
| `style.css` | All visual design and CSS animation | Only to change the look |
| `script.js` | Builds the page from your data | No |
| `flow.js` | The motion engine | No |

---

## Step 1 — Your contact details

Top of `content.js`:

```js
const DISPLAY_PHONE = "+383 49 588 211";
const CALL_PHONE    = "+38349588211";
const WHATSAPP      = "38349588211";
const EMAIL         = "info@zonegroup-ks.com";
```

**DISPLAY_PHONE** is what visitors see — reformat it however you like.
**CALL_PHONE** is what actually gets dialled: country code, then digits
only, no spaces. **WHATSAPP** is the same thing without the `+`.

⚠️ **This is currently the Zone Real Estate number.** If Sanitary Systems
has its own line, change all three. If it doesn't, leave them.

**EMAIL** is where emailed requests land. Change it to a real inbox
someone reads, or the email button sends requests into a void.

---

## Step 2 — Add or change a service

Each service is one block in the `services` list:

```js
{
  id: "bojlere",
  icon: "bojler",
  title: "Bojlerë & ujë i ngrohtë",
  kicker: "Ngrohje uji",
  summary: "Rreshti i shkurtër që del në kartelë.",
  headline: "Rreshti i madh kur hapet paneli.",
  intro: "Një ose dy fjali që shpjegojnë qasjen.",
  scope:   [ "Çfarë përfshin — pika për pikë" ],
  outcome: [ "Çfarë përfiton klienti praktikisht" ],
  note: "Opsionale. Del si kuti e theksuar.",
  image: "images/bojlere.svg"
},
```

- **To add one:** copy a block from `{` to `}` including the comma after
  it, paste, change the values.
- **To remove one:** delete the whole block and its comma.

`scope` is what you do. `outcome` is what the customer gets — keep those
two apart, because the panel prints them side by side and it stops the
copy turning into one long shopping list.

`note` is for honest caveats. It's used on the leak and blockage services
to say plainly that not everything can be found without opening something
up. Keep that habit.

**Available icons:** `sanitare`, `hidraulike`, `ujesjelles`, `kanalizim`,
`tubacione`, `wc`, `dush`, `bojler`, `riparim`, `rrjedhje`,
`mirembajtje`, `renovim`. They're drawn at the top of `script.js` if you
want to add another.

---

## Step 3 — The rest of the content

Everything else on the page is a list further down `content.js`:

| List | What it drives |
|---|---|
| `systemFlow` | "Nga furnizimi te shkarkimi" — the six stages |
| `newBuild` | "Instalime për objekte të reja" |
| `renovationFlow` | The renovation project stages |
| `repairIssues` | The problem chips in the service section |
| `buildings` | "Për çdo lloj objekti" |
| `reasons` | "Pse Zone Sanitary Systems" |
| `steps` | "Si funksionon" — the eight numbered steps |
| `quoteOptions` | The service chips in the form |
| `buildingTypes` | The object dropdown in the form |

The three flow lists are designed for **six** items in a 3×2 grid. Five
or seven will still work, they just won't sit as squarely.

---

## Step 4 — The images

The site ships with drawn schematics so it looks finished straight away,
and because inventing photos of projects that don't exist isn't an option.
They're line drawings of real arrangements — a manifold, a drainage stack
with its vent, a wall-hung WC — in the site palette.

**Once you have photos of your own work, use them.** Real installations
will always beat drawings here. Photograph the tidy pipe runs before the
walls close: organised pipework is the single most convincing thing this
kind of company can show.

1. Put the files in the `images` folder.
2. Name them simply, with no spaces and **no Albanian special characters**
   — `bojler-montim.jpg`, not `bojlerë montim.jpg`. Web servers handle ë
   and ç in filenames badly.
3. Change that service's `image:` line to match exactly.

Resize photos to about 1400px wide first. Straight-from-the-phone photos
are often 5MB each and will make the site slow.

If a filename doesn't match, that service shows a placeholder panel rather
than a broken image.

---

## Step 5 — How the form actually works

There's no server behind this site, so the form doesn't pretend to submit
anything. It checks the fields, assembles the request, and hands it to
**WhatsApp** or **email** — where the visitor can see exactly what's
being sent before they send it.

That means nothing is stored anywhere and nothing can be lost in a
database you'd have to maintain. It also means **a request only reaches
you when the visitor presses send in WhatsApp or their mail app.**

The two buttons at the top of the form set whether it's an offer request
or a service call. That word ends up in the first line of the message, so
you can tell at a glance which kind it is.

---

## Step 6 — Put it online with GitHub Pages (free)

1. Create a new **public** repository on GitHub, e.g. `zone-sanitary-systems`.
2. Upload all these files, keeping `images` as a folder.
3. Go to **Settings → Pages**.
4. Set **Source** to `Deploy from a branch`, branch `main`, folder
   `/ (root)`. Save.
5. Live in a minute or two at
   `https://yourusername.github.io/zone-sanitary-systems/`

## Step 7 — Your own domain (optional)

Real Estate sits on `realestate.zonegroup-ks.com`, so the matching
subdomain here would be something like `sanitary.zonegroup-ks.com`.

1. Add a file named `CNAME` — no extension — containing just your domain
   on one line.
2. Point the domain at GitHub. Their guide lists the exact records:
   https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site
3. Back in **Settings → Pages**, enter your domain and tick **Enforce
   HTTPS** once it appears (usually within an hour).

## Making updates later

Edit `content.js`, upload it to your repository, done. You can edit it
directly on GitHub — click the file, click the pencil, edit, commit. The
live site updates within a minute or two.

---

## Tuning the look

All the colours are tokens at the top of `style.css`, in `:root`. Change
one there and it changes everywhere — they are not repeated in the
components.

```css
--background: #081416;   /* the page */
--surface:    #102124;   /* cards, panels, forms */
--primary:    #27BFC4;   /* actions, active states, valves */
--secondary:  #78DDE0;   /* supporting highlights, hover, labels */
--text:       #F1FAFA;   /* body copy */
```

Everything else is derived from those five: `--text-mid`, `--text-dim`
and `--text-faint` are the same white at lower opacity, and `--line`,
`--line-soft` and `--line-lit` are the secondary turquoise at low
opacity. That's why the interface stays in key — there are no
one-off hex values scattered through the file.

- **To calm the background down:** find `.field__mass` and lower the
  opacity values in the gradients, or raise the animation durations.
- **To change the pipe pulse speed:** `.joint__flow::after` has
  `animation: pulse-run 7s linear infinite`. Raise the 7s to slow it.
- **To turn the pipe run off entirely:** delete the `.joint` blocks from
  `index.html`. Nothing else depends on them.
- **To turn off the pointer wake:** delete the `<div class="wake">` line
  from `index.html`.
- **To soften the settle:** `--settle` is the overshoot curve. Lower the
  third number (currently `1.28`) toward `1` to take the bounce out.

---

## Security and privacy

- GitHub Pages serves over HTTPS automatically. Nothing to configure.
- No database, no login, no server code, so the usual ways sites get
  broken into don't apply.
- Nothing about visitors is collected or stored. They read the page and
  contact you.

---

## One thing to keep an eye on

The credibility of this site rests on it *not* overclaiming. It currently
avoids response times, guarantees, certifications and project counts, and
says out loud that some leaks can't be located without opening something
up. That restraint is doing real work — it's what separates this from
every emergency-plumber template. If you add claims later, add ones you
can back up.

## Languages (SQ / EN) and Zone Group navigation

Albanian stays the default; English is built in and needs no setup, service or build step.

- **Switching:** the SQ / EN switch sits in the Zone Group bar at the top of the page and in the group band at the bottom. The English page can also be opened directly: `https://sanitary-systems.zonegroup-ks.com/?lang=en`.
- **Remembered everywhere:** the choice is kept in the address (`?lang=en`), in a cookie shared by every `*.zonegroup-ks.com` site, and in localStorage. Every link to another Zone Group website carries the language, so visitors continue in the same language from site to site.
- **Zone Group bar:** the bar above the site header links back to the main website and opens a panel with all 14 companies by field; this company is marked "You are here".
- **`i18n/en.js`** is this site's English dictionary (exact Albanian text → English). When you change or add Albanian text in the HTML or content files, update the same sentence there; any text not listed stays in Albanian on the English page.
- **`images/en/`** holds the English copies of the illustrations that contain text; the English page swaps them in automatically.
- **Form messages** (the email or WhatsApp text the form prepares) are written in the visitor's language.
- **`zg/`** holds the shared Zone Group files (`zg-i18n.js` language engine, `zg-nav.js` group bar and company panel, `zg.css`). They are identical in all 15 repositories; if you ever change them, copy the same files to every repository.

## License

Copyright © 2026 Zone Group. All rights reserved.

This is not open-source software. The code, text, images and design in
this repository and on the website built from it may not be copied,
modified, redistributed or reused, in whole or in part, without written
permission from Zone Group. See [`LICENSE`](LICENSE) for the full terms.

To request permission, write to info@zonegroup-ks.com.
