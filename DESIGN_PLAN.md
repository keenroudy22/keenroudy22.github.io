# Portfolio redesign plan

## Goal
A credible, modern technology portfolio for job applications that shows Kinnon's implementation experience, product work, and personal curiosity in under a minute of scanning.

## Research and decisions
- Nielsen Norman Group: https://www.nngroup.com/articles/ux-design-portfolios/ . Its research concerns UX hiring, not IT hiring; apply the transferable principles of scanability, clear individual responsibility, and project context.
- Brittany Chiang: https://brittanychiang.com/ . Reference for explicit professional focus, contextual skills and work history. Do not copy its composition or language.
- Lee Robinson: https://leerob.com/ . Reference for direct personal voice and restrained navigation.
- MyGolfLinks official listing: https://apps.apple.com/us/app/mygolflinks/id6787204431 . Verify the public product description and link to the actual app. Do not invent usage or revenue figures.

## Design and content
1. Charcoal canvas, warm white type, restrained blue accent. System sans-serif plus monospace for short metadata; no font service required.
2. Lead with Kinnon, current role, concise value and resume/contact links.
3. Resume-backed professional scope and an interactive, accessible explanation of onboarding work.
4. Feature MyGolfLinks: product context, cofounder role, responsibilities, actual app image and outbound links. No collaborator names or coding-tool disclosures.
5. Reverse-chronological experience, exact education, compact personal experiments, short technology-first about section with one family photo.
6. Keep the original PDF and CNAME unchanged. Retain project URLs and all existing unrelated project files.

## Checks
- Desktop and narrow mobile visual inspection; no horizontal overflow.
- Keyboard/mobile navigation, workflow tabs, email copy feedback, external links.
- All content remains readable with JavaScript disabled; reduced-motion preference respected.
- Local assets and anchors resolve. JavaScript syntax valid. Public download matches the PDF hash.
- Deploy an atomic commit and verify public assets after publication.

## Preview process
Owner: this Codex portfolio redesign chat. Temporary localhost-only static server explicitly authorized by Kinnon. Run in retained terminal session, logging to ../portfolio-preview.log. Stop with Ctrl+C in that session. No installed service or startup task.

## Verification completed
- Browser checked at 1440px, 390px, and 320px, with no horizontal overflow.
- Workflow click and arrow-key navigation, mobile menu close-on-navigation, and email copy passed.
- Script-disabled check showed all three stages and the navigation readable.
- Images loaded, no browser error/warning logs observed.
- Local asset/anchor/unique-ID checks and JavaScript syntax passed.
- All three public experiment URLs returned HTTP 200.
- Resume SHA-256 remained 16c738893ee07e88227aee75b1560bb1e22afdd4df9616a3ccaa87f3ffe8ca83.
