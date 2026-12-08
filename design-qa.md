# Portfolio browser-feedback QA

**Final result: passed**

Reviewed December 1, 2026. Local preview: http://127.0.0.1:4173/ . Production has not been changed.

## Visual truth and evidence

The selected concept remains `../../site-review-2026-11-29/personal-concept-1.png` (1487 × 1058). The user's subsequent annotated screenshots and explicit changes supersede its copy, navigation and section order. Closest same-viewport pre-change reference: `qa/revision-2026-11-30/home-desktop-final.jpg` (1127 × 5199). Previous report retained at `qa/feedback-2-2026-11-30/previous-design-qa.md`.

Latest evidence in `qa/feedback-2-2026-11-30/`:

| Capture | CSS viewport | Image pixels | State |
| --- | --- | --- | --- |
| home-desktop.png | 1127 × 752 | 1127 × 5135 | Default homepage |
| home-tablet.png | 768 × 1024 | 768 × 5411 | Four-column then three-column timeline |
| home-mobile.png | 390 × 844 | 390 × 6468 | Vertical timeline, mobile navigation closed |
| about-desktop.png | 1127 × 752 | 1127 × 4033 | Experience precedes narrative chapters |
| about-mobile.png | 390 × 844 | 390 × 5327 | Mobile About |
| labs-desktop.png | 1127 × 752 | 1127 × 3068 | Four project cards, initial QA example |
| labs-mobile-clean.png | 390 × 844 | 390 × 4433 | Fresh mobile default state |
| article-mobile.png | 390 × 844 | 390 × 2943 | Short price-floor guide |
| case-desktop.png | 1127 × 752 | 1127 × 2463 | AI workflow case study |

Images are 1 pixel per CSS pixel; no density correction required. Overview images are scaled only for inspection. `hero-comparison.jpg` places equal 1127 × 752 crops from pre-change and current states side by side, then scales the combined image equally. Focused evidence: `journey-desktop.png`, `journey-tablet.png`, `home-desktop-footer.png`, `home-mobile-footer.png`. The résumé was rendered and inspected at 1.5× in `resume-final.png`.

## Findings and fixes

No actionable P0/P1/P2 findings remain within this revision.

- Repeated chapter labels and headlines replaced with a distinct transition bar and section heading. Hero CTA now navigates to About.
- Missing 2020–2022 engineering role added in chronological order. Seven columns remain legible at 1127px; tablet uses four plus three; mobile uses a vertical route. Changed early AdOps labels to “Campaign delivery” and “Account ownership.”
- Footer compressed to one desktop band, with licensed Phosphor social icons, GitHub and labeled Gmail link. Mobile links form two rows. Removed extra divider/name row and tagline.
- About experience moved before all three narrative chapters. Removed print control. Gmail recipient URL inspected in the actual rendered link.
- Long content replaced with brief problem/approach/example/result sections and useful tables. Employer references removed outside permitted web sections. Homepage source link and unnecessary prose em dashes removed.
- Labs expanded to four inspectable project/workflow cards, with real development states. GitHub README/status mismatch resolved by labeling Clip-It in development.

## Required fidelity surfaces

- **Typography:** retained self-hosted DM Sans and selected hero scale/line breaks. Timeline uses 19px desktop titles, compact 12px details with space for the long employer name. Mobile titles/cards and article tables inspected without clipping.
- **Spacing/layout:** selected hero proportions retained in equal-viewport comparison. Timeline, carousel, request exploration and experiments remain in the approved order. Footer height reduced. Cards align in two desktop columns and one mobile column.
- **Colors/tokens:** retained paper background, dark ink, electric blue and pale-blue sections. Current career station remains blue; new status labels are quieter than project titles.
- **Images/icons:** original generated hero kept at the same crop and sharpness. Added social/project icons copied from the installed Phosphor package, not custom approximations. Career connector is a semantic diagram, not replacement artwork.
- **Copy/content:** user-supplied engineering role used without invented duties. Article and project claims reviewed against owner evidence, official platform references and current repository status. Source and measurement limitations retained in detail pages. See `docs/content-review-2026-12-01.md`.

## Interaction and technical verification

- Hero “My journey” clicked; actual destination `/about/` verified.
- About heading order verified: experience, delivery, yield, build. No print button. Gmail link has recipient, new-tab target and safe rel attributes. Did not open or send a Gmail message.
- Mobile Menu → Insights → Articles → price-floor guide tested. Article source-context disclosure opens.
- Spendwise details disclosure opens. Campaign QA flags June 29 vs June 30, then reports a match after selecting June 30 and rerunning.
- Carousel Next advances indicator to 02; request Bids tab displays the revised question. Prior automatic rotation, pause, focus, hover and reduced-motion implementation remain unchanged; earlier QA records those checks.
- Homepage document width equals viewport at 1127, 768, 390 and 320px. Labs, About and price-floor article also have no horizontal page overflow at 390px.
- Browser console checked: no captured error/warning entries.
- `npm run build:github`: passes, 15 pages, 479 internal asset/link/anchor checks. Final build has no duplicate-content warning.
- `npm run test:sites`: passes, 15 pages and 479 checks.
- `npm run test:experiments`: pricing arithmetic, boundaries and campaign comparison pass.
- Both generated outputs checked for employer scope, visible email and Hyderabad removal. `git diff --check` passes.
- Updated one-page résumé visually inspected with new role and consistent typography; no clipped content.

## Comparison history and limits

The user-flagged repeated copy, missing role, excessive footer space and overly long articles were the substantive pre-change findings. The new captures demonstrate their corrections; no new layout defects were found. A mobile screenshot taken immediately after viewport/focus changes included the browser focus state; `labs-mobile-clean.png` is the fresh default-state final reference.

Full screen-reader testing, Gmail account behavior, and end-to-end execution of the showcased external projects were not performed. These are not claimed as verified. Existing reported career outcomes retain evidence limitations. No public deployment was made.

## Implementation checklist

- [x] Apply all sixteen comments across relevant pages.
- [x] Verify technical copy and project status without inventing proof.
- [x] Check desktop, tablet, mobile and small-screen layout.
- [x] Test affected navigation, disclosures and QA interactions.
- [x] Build and validate local and GitHub-path output.
- [x] Leave the local homepage open for review.

Final result: passed
