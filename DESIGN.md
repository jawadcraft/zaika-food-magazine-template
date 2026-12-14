# ZA’IKA — Design Direction

## The brief
A premium Pakistani food publication for home cooks who want dependable recipes and
readers who want to understand where those recipes come from. The site must drive one
action: **open a recipe and cook it**. Emotional register: warm, assured, rooted in place,
never nostalgic in a costume-y way. Proof available: complete recipes with real
measurements, regional attribution, illustrative PKR costs and practical kitchen tools.

## Chosen direction: Saffron & Ink
A contemporary Pakistani food atlas built from warm parchment, deep plum ink, saffron,
pomegranate and pistachio. Fraunces gives the publication a serious editorial voice;
Instrument Sans keeps the interface quiet and legible; Noto Nastaliq Urdu carries the
marginal script. Photography is arch-cropped, set against route lines and coordinates.
Surfaces are ruled and bordered rather than softly floating.

The supplied references were treated as structural prompts only. The composition,
palette, type system, motifs and content are original to ZA’IKA.

### Three directions considered
1. **Saffron & Ink (chosen)** — a food atlas: plum cover, saffron accents, arch frames,
   route-line details, regional explorer, typographic pantry and time-based recipe finder.
2. **Quiet Gallery** — a pale, minimal white-card system with centred display type. It
   was rejected because it erased the regional character and read as a generic template.
3. **Bazaar Poster** — saturated spice colours, stacked display type, sticker labels.
   Energetic, but it fought long-form reading and made the recipe tools harder to use.

## The homepage argument
1. **Atlas hero** — a deep plum cover with a cream Fraunces headline, “Every dish
   remembers a place”, an arch-cropped table photograph, a printed cover card and a city
   ticker. One primary action: explore the recipe index.
2. **Regional Table** — an interactive, keyboard-accessible rail of the five regional
   kitchens with a large arch photograph, a description, recipe links and a story link.
3. **Spice Cabinet** — six typographic, colour-coded spice tiles with Urdu, notes and
   clipped ticket corners. No photography; the type and colour carry the section.
4. **Cook by the Clock** — an accurate time-bracket finder (≤30 min, 30–60 min, 1–2 hours,
   slow) with four curated recipes per bracket and real tested timings.
5. **The Edit** — three editor’s picks in an asymmetric grid.
6. **The Index** — a pistachio board of sections, a seasonal collection and the most-cooked
   list, all text-and-thumbnail led.
7. **The Journal** — one large lead story plus two compact story rows.
8. **The Letter** — a plum newsletter band with a giant Urdu watermark and a cream form.
9. **Footer** — parchment, a rule in pomegranate, the ZA’IKA monogram, a full sitemap and
   the legal disclaimer.

## Masthead and megamenus
The sticky masthead is flat parchment with a pomegranate top rule, an uppercase nav in
Instrument Sans and a pomegranate “Join the Table” action. Three distinct menus open
beneath it:

- **The Magazine** — cream panel: intro, Cook/Read link columns and a tall Winter Table
  feature with imagery.
- **The Regions** — pistachio panel: a large serif index of the five regional kitchens,
  Urdu names, recipe counts, a faint route map and a “By dish” column.
- **The Kitchen** — deep plum panel: four tool cards (planner, shopping list, cooking
  school, saved recipes) and a compact “Tonight, quickly” recipe list.

All three support click, keyboard tabbing, Escape-to-close and focus restoration.

## Design tokens
- **Field:** parchment `#F2E7D8`, warm paper `#FFF8EC`, clay `#EADCCB`
- **Ink:** charcoal-plum `#241720`, muted `#5E4A53`, quiet `#6E5966`
- **Brand:** plum `#3B1F2E`, deep plum `#23101B`
- **Accents:** saffron `#E0A33B`, pomegranate `#A93445` / `#7F2434`, pistachio `#DDE4C9`,
  clay `#C99477`
- **Type:** Fraunces (display and headlines), Instrument Sans (body and UI), Noto Nastaliq
  Urdu (Urdu names and marginal script)
- **Form:** 3–10px card radii, square buttons, 1px rules, minimal shadow, arch image masks
- **Motion:** 160–360ms, ease-out; reduced-motion safe; no scroll-jacking

## Craft rules
- Every interactive target has a visible `:focus-visible` state; the three megamenus and
  overlays close on Escape and return focus to their trigger.
- Keyboard support: arrow keys move the Regional Table and Clock tabs; the tab/panel
  relationship uses ARIA tabs.
- Contrast: all body and small-label colour pairs meet WCAG AA against their actual
  surfaces; saffron is reserved for large text, buttons and decorative marks.
- No image is used as the primary visual for two different recipes, articles, authors,
  categories or collections. The image audit is 116 primary uses / 116 unique files.
- No stock photography, fake testimonials, invented review counts or percentage claims.
- Prices are illustrative PKR estimates, labelled as such in the recipe summary, planner
  and footer.
- Reduced motion, 200% zoom, keyboard navigation and dark mode are part of the design,
  not an afterthought.
