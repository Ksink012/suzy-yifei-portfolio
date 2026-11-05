# Portfolio research and redesign audit

2026-11-05. Research preceded implementation. Direction: a personal designer portfolio with editorial typography and generous artwork, retaining the existing interactive entrance and T-Mobile storytelling. Design variance 8, motion 6, density 3.

## First-party references

### Dennis Snellenberg
https://www.dennissnellenberg.com/

Reviewed live home page, navigation and project list. Strong personal-name hierarchy, direct designer/developer positioning, sparse navigation, and clear work titles with contribution labels. Borrow the clarity of identity and the disciplined project index. Do not copy the portrait, typography composition or branded interactions.

### Rauno Freiberg
https://rauno.me/

Reviewed live home page. Identity is stated directly; work, craft and writing have distinct destinations. Large type and restrained interface detail make authorship visible. Borrow concise personal positioning and purposeful links. Do not copy the yellow treatment or horizontal composition.

### Lusion
https://lusion.co/

Reviewed first-party page content and attempted visual load. The studio explicitly foregrounds 3D storytelling and interactive experiences; featured works have clear craft labels. Heavy loading prevented a complete animation audit. Borrow a hierarchy where motion demonstrates the work, with clear work metadata. Do not import a studio-scale visual world into a personal portfolio.

## Existing site audit

- Identity: Suzy Yifei Liu. Existing wordmark retained. Space Grotesk, monochrome shell, original artwork colors, T-Mobile magenta.
- Routes: same-page #portfolio, #work, #about and #contact; project dialogs; source/demo links. Preserve these.
- Preserved signatures: interactive monochrome voxel entrance and particles, layered T-Mobile gateway, original project poster, bilingual UI, keyboard access and reduced-motion behavior.
- Weak points: generic introductory copy; technical projects reduced to three interchangeable text cards; design archive thumbnails too small; dramatic T-Mobile sequence disconnected from understated surrounding page; generic about/contact copy; inconsistent text sizes and neutral colors; large hidden-on-entry sections compromise immediate content availability.
- Technical content evidence is largely repository documentation. Do not invent interface screenshots, project outcomes, commercial status, or ownership.
- Baseline metadata: retain title and description, existing hosting identity and access. No existing structured-data or analytics migration is required by this bounded redesign.

## Implementation decisions

1. Lead the main portfolio with the actual name and a concise description of the practice, using one shared grid and type scale.
2. Keep T-Mobile first, preserve its poster colors and layer motion, shorten the scroll sequence and quiet ancillary copy.
3. Present visual work with two generous image compositions and an expanded archive, preserving original images.
4. Give technical experiments a compact editorial index with descriptions and technologies. No fabricated product mockups.
5. Replace vague promotional about/contact language with direct personal information and a real email entry point.
6. Use motion for image reveal, hover feedback and existing project storytelling. Avoid custom cursors, loading gates and decorative icon cards.

## Validation targets

Desktop and 390px layouts; image aspect ratios; all archive items reachable; all three technical details; project dialog gallery and Escape return; language switching; entrance controls; no horizontal overflow or console errors. Build with the Sites helper and publish the same verified source.

## Final refinement and verification

The final page uses fewer small labels, retains the original wordmark, and introduces the personal name directly. Large artwork pairings replace small uniform thumbnails; code experiments remain documented work rather than invented UI demonstrations. About/contact sections remain visible without IntersectionObserver gates.

Verified desktop and 390px behavior: all archive items, filters, project sources, case poster, gallery navigation, Escape, bilingual text, email target, page width and browser errors. Lusion is a content/positioning reference only: its full animation did not finish loading during research.

## Approved interactive extensions

All four later concepts were explicitly approved by the user. Each interaction serves the content: voxel navigation connects the entrance to work categories; an ad journey explains the service; original pages/photos receive medium-specific inspection; a process perspective exposes genuine team artifacts and recorded contribution. Motion is limited to the existing sculptural/scroll narrative, one moving demonstration ad and page transitions. Keyboard alternatives and reduced-motion handling remain available.
