# Visual brief: Polina Semak portfolio website

Nov 16, 2026 · @Polina Semak

## Essence

A light, airy portfolio website for Polina, aimed at owners of architecture studios: B&W photos with grain, a warm grey background, thin electric-blue details, one solid blue section and sand effects. The air is not empty: every gap works as negative space, and everything reads clearly at first glance.

The main goal has not changed: in 10 seconds the client understands what Polina does and leaves an inquiry. The full plan of pages and blocks is in the document "Project plan: portfolio website" ([project-plan.md](project-plan.md)). This brief describes only the look and the motion.

Main feeling: **precise, quiet, with character**. Polina describes herself as architectural, curious, quietly bold and human. The site should behave the same way: grid and order on the outside, warmth in the photos and the microcopy.

## Color palette

B&W and warm grey fill almost everything. Electric blue is used for small details and for one solid section (the reference is the blue from NZK). The HEX values below are starting points; we will pick the final ones by eye in Figma.

| Role | Starting HEX | Where we use it |
| --- | --- | --- |
| Background | #E9E7E2 (warm grey, not cold) | the whole page |
| Surface | #F4F3EF | cards, form |
| Text | #111110 | H1, headings, main text |
| Secondary text | #6F6C66 | mono captions in brackets (not lighter, so they stay readable) |
| Hairline | #C9C6BF | dividers, grid |
| Electric blue | #1D3BFF | lines, numbering, blueprint grid, links, button, one solid section |

Rules for blue: lines are 1 px, numbering runs 01 to 09, and the blueprint grid is very faint (see the Grid section). The request button is one of the few solid blue objects, with white text (check contrast, at least 4.5:1). One section can be solid electric blue (Polina approved this). I recommend the final call to action (block 09): the blue panel makes the button and the form stand out. Text and lines there are cream-white (#F4F3EF), the grain and the grid stay (a light grid on blue), and the button inverts: light button with blue text. The rest of the site is light, so blue stays an accent.

## Typography

Two fonts, no italic accents (Polina's choice: grotesk + mono). The font names are my proposal; both are free on Google Fonts: grotesk **Inter Tight**, mono **IBM Plex Mono**.

| Level | Font and size | Details |
| --- | --- | --- |
| H1 | Inter Tight, 600, 72-96 px (40-48 px on phone) | tight tracking -3%, line height 0.95, no more than three lines |
| Block H2 | Inter Tight, 600, 36-44 px | one per block |
| Body text | Inter Tight, 400, 17-18 px | line height 1.5, column width up to 60 characters |
| Numbering | IBM Plex Mono, 13 px, blue | 01, 02... |
| Captions in brackets | IBM Plex Mono, 12-13 px, uppercase | for example (Vancouver, WA), (01) |

Hierarchy rules: no more than three levels in one block (heading, text, mono caption). The key phrase, the price and the button are never set in mono. Mono is only for numbering and captions. We never make the main content grey and small in monospace, like in nothing brand.

## Sand effect

Sand dissolves only the edges of big letters and gives grain to B&W photos. The text itself stays clean and readable (Polina's choice: "the edges of H1 turn into sand"). It is the signature of the site, not a background for everything.

**Where we use it**

- The edges of H1 on the first screen: the letters are solid in the center, and within 10-15% of the letter width they dissolve into small dots.
- One big decorative word or number per section (for example "01" or "(Work)"), where the sand can be stronger.
- Grain on B&W photos and project screenshots, like film grain.

**Where we do not**

- Body text, package prices, buttons, form fields, mono captions.
- Anything the client must read in a short moment.

**How to make it**

- In Figma: a Noise layer, or a grain effect on the letter edges through a mask. The text stays real text, not a picture.
- In code later: text + CSS mask with noise (SVG feTurbulence), so accessibility and text selection stay.
- Check: H1 is readable from arm's length on a phone. If not, we reduce the effect.

## Grid and blueprint details

The layout is built on an even grid, and empty cells stay on purpose ("even grid with negative margins"). Every empty cell has a job: numbering, a mono caption, a registration cross, a thin line, or deliberate silence that is aligned with the grid (like in Lucir and Olivia Williams).

- **Frame.** 12 columns, container up to 1440 px, text column up to 1100 px (from the plan). Vertical rhythm step is 8 px.
- **Blueprint grid.** Small cell (about 40 px), 1 px electric-blue lines, 6-8% opacity. Only in the hero and in the block margins, never under body text or the form. Small + crosses sit at some grid corners, like registration marks on a technical drawing.
- **Numbering.** Every section has a number 01-09 in the left margin (blue mono). List rows (Services, FAQ) are divided by thin lines, like in Creative Brief and Olivia Williams.
- **Process steps.** "01 / 02 / 03..." with vertical dividers, like in Serrina.
- **Captions in brackets.** Mono, uppercase, in block corners: (01 - Work), (Vancouver, WA 14:32), (Scroll), (Available from ...). Their job is to add character, not to carry important information.

## Photos, microcopy and details about Polina

The warmth of the site lives in the photos and the microcopy (Polina's choice). The main text stays dry and factual, as in the plan.

- **Live time in Vancouver, WA.** A small mono caption in the corner of the first screen or in the header: (Vancouver, WA 14:32). An analog clock with hands sits next to it.
- **The wristwatch.** Polina loves simple analog watches with hands: it is part of her personality. A thin analog clock with hands, drawn in a quiet blue-black line, 1 px, no digits on the dial, showing the real Vancouver time (use the America/Los\_Angeles time zone). Put it in the hero or in the About block, together with the photo.
- **Photos.** B&W with strong grain, no decorative posing. A portrait next to the text in About, not full screen. If there is a second photo (a hand with a watch, a work desk, a sketch), it adds a human touch.
- **Microcopy with character.** Warm and a little funny, but short and to the point: under the form button, on the 404 page, in the message after sending. Written in simple English, no invented phrases. We choose examples of the tone together with Polina in Figma.
- **Science touch.** The blueprint grid and the captions are a nod to her physics education and her university drawings. We do not have to mention it in the site text, only if Polina wants one line in About.

## Animation

Motion should be gentle and have an idea: the site "comes into focus from sand" while you scroll. This is Polina's animation business card for the "with animations" package ($7000), so it must look polished, not loud.

| Element | What happens | Starting parameters |
| --- | --- | --- |
| Section reveal | The block looks "assembled from sand": first grainy and a little blurred, then it gathers into sharp text and image | opacity 0 to 1, move 12-16 px up, blur 6 to 0 px, 700-900 ms, ease-out, each element of the block delayed by 60-80 ms, plays once |
| Focus on scroll | A block entering the view becomes sharp, the one just passed gets slightly quieter | opacity 0.6 to 1 for images only, text never gets darker than the 4.5:1 contrast |
| Sand grain | Very light flicker of grain on the edges of H1 and on photos | 6-8 s loop, movement within 1-2 px, no movement under text and prices |
| Cursor loupe | A small circle follows the mouse, inside it there is a little more detail and sharper grain, "by millimeters" | circle 56-72 px, 1 px blue outline, magnification 1.04x-1.08x, soft lag behind the cursor; only on a computer with a mouse, not on a phone |

Fixed rules: the request button, prices and form fields never disappear and never wait for animation. The first screen shows its text within 300 ms. With the system setting "reduce motion" (prefers-reduced-motion) everything is static. We animate only transform and opacity (and the short blur at reveal), so the site stays fast on a phone.

## References: what we take

Closest to Polina: NZK, Nazarkind, Creative Brief, Serrina, and the general B&W + blue vibe with a sand "raisin", like grain in B&W photos.

| Reference | We take | We do not take |
| --- | --- | --- |
| NZK, Nazarkind | clear blue next to B&W photos, a thin line-circle and frame, tight tracking in headings, a lot of space where every place is still used | solid blue fill of the whole background, handwritten font |
| Creative Brief | numbered list in rows with thin lines, small explaining text on the right | red color and cow-skin background |
| Serrina | simple structure, steps 01, 02, 03 with vertical lines (goes into "How I work"), collage-like photo overlap | elegant serif fonts, mocha color, glossy background |
| Lucir | cream/warm background, mono captions, uneven card grid (ours will be even) | giant cropped name across the whole screen (Polina chose calmer) |
| nothing brand | air as calm, B&W photos, mono captions | small mono text with wide gaps is hard to read, so not for the main text |
| Saachi portfolio | grainy dissolve of letters as the sand effect | the whole headline blurred (unreadable) |
| Olivia Williams | service rows with lines and "from $...", FAQ accordion, simple form | many small photos scattered over the page (too much for a client who must decide) |
| Semblance of Order, NICE One | small captions in brackets in the corners, a photo inside the letters in one decorative word | red text over a face, script accent |

## What not to do

These rules protect the main goal: the studio owner trusts the site fast and leaves a request. If beauty conflicts with this, the request wins.

- Do not make H1, prices, the button or form fields grainy, blurred or grey.
- Do not write important text in small mono. Mono is only for numbering and captions.
- Always keep one main button on the first screen, and never hide the form under an animation.
- Do not add more than two accents on one screen (grain, blueprint grid, loupe and watch together are already a lot). Each screen has either the grid + numbering, or the grain, but not everything at once.
- Do not scatter decorative photos so that the eyes "fly apart" (Polina wrote this in the review of studio websites).
- Do not show invented numbers or reviews as real: ClearPath and the building materials supplier are concept projects, we label them so, and the only real website client is Tustan Locksmith.
- Do not make more than one solid blue section: the rest of the site is light, otherwise blue stops being an accent.

## Home: how each block looks

Nine blocks from the plan, in order. The text inside comes from the "Project plan"; here we describe only the look.

| No. | Block | How it looks |
| --- | --- | --- |
| 01 | First screen | Warm grey background with a very faint blueprint grid. H1 with sand edges, a subtitle, one electric-blue button. Mono captions in the corners: (Portfolio 2026), (Vancouver, WA 14:32), and a thin analog clock. One grainy B&W project image, shifted on the grid. |
| 02 | Proof line | One line under the button, with a thin blue line above and a mono number next to it. The text is in the normal font, not mono. |
| 03 | First work (ClearPath) | A large screenshot on most of the grid. B&W with grain by default; on hover, on a computer, the color comes back. Caption (Concept project), two sentences and a link to the case. |
| 04 | What stops studios from getting inquiries | Four rows 01-04, each with a short heading and one sentence, divided by thin lines, like in Creative Brief. A lot of air between rows, but each row sits in its own place on the grid. |
| 05 | Second work (supplier) | A smaller card, shifted on the grid to one side from the previous one, so the blocks do not melt together. The same B&W style, caption (Concept project). |
| 06 | How I work | Five steps 01-05 in a row, with vertical blue lines between them, like in Serrina. Above steps 1-4 a mono caption (about 2 weeks), above step 5 (about 3 weeks). On a phone the steps become a column. |
| 07 | What you offer | Three package rows with thin lines and the price on the right (like the service list of Olivia Williams): $2500, $4000-5500, $7000. Not mono and no grain: pure readability. |
| 08 | A bit about you | B&W portrait with grain on the left, text on the right, a mono line about Semak Agency. The watch and the Vancouver time live here if they are not in the hero. |
| 09 | Final call to action | The solid electric-blue section. A short form (name, email, message) with thin light outlines. A light button with blue text, and under it a mono line (Taking 1 project at a time). Light grain and a light blueprint grid stay on the blue. |

## Figma and what we still need

The first page in Figma is Home. We work in this order: first color variables and text styles from this brief, then the grid and components (button, list row, mono caption, project card), then the 9 blocks on frames of 1920 px and 402 px, without animation (we describe it later with a prototype). The text of the blocks comes from the "Project plan: portfolio website": [project-plan.md](project-plan.md)

**What we still need from Polina**

- [ ] A link to the Figma file with the projects (she is preparing it)
- [ ] A B&W portrait in high quality and, if there is one, a second photo (a hand with a watch, a work desk)
- [ ] High-quality screenshots of ClearPath, the building materials supplier, Tustan Locksmith and the Tustan locksmith web app
- [ ] The name of the concept building materials supplier
- [ ] Confirm the colors by eye: are the warm grey and the blue the ones she has in mind
- [ ] The wording about Semak Agency, the date for "I take new projects from...", the reply time, and the tool for booking a call (from the plan)

**Details to confirm**

- Which section becomes electric blue: I recommend the final call to action (09), but it can be another one, for example How I work. Polina confirms.
