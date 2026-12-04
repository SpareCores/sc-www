# Summary

<!-- In your own words: what this PR changes, and what the reviewer should focus on. -->

# Details

<!-- Optional: a longer description, e.g. an AI-generated overview. Mark AI-generated text, e.g. "From AI:". -->

# Checks

<!--
Tick only what was done. Leave a check that starts with "If …" unticked when its
condition doesn't hold. Where a line lists options below it, tick the ones you did.
Explain any other unticked check in the description.
The AI review and reading checks can't be skipped: without them, the PR isn't ready for review.
-->

AI review:

- [ ] If an AI session implemented the change: ran an AI review in that session
- [ ] Ran an AI review in a fresh session or a subagent, without the implementing session's context
- [ ] Read every changed line myself

Manual testing:

- If the change can affect what the site shows, ran it locally and checked the affected pages and components, including the pages that reuse them, at:
  - [ ] desktop width
  - [ ] tablet width
  - [ ] mobile width (e.g. in the browser's device toolbar)
- [ ] If the change affects server-side rendering or hydration: checked it in a local production build
- [ ] If the change needs Keeper API changes that are not deployed yet: tested against a local sc-keeper instead of the production Keeper API, and linked the sc-keeper PR in the description
- [ ] If the change works differently for guests and signed-in users (e.g. bookmarks, guest limits, the profile modal): checked both
- [ ] If the change affects a component with an embeddable widget: checked the widget on its `/embed/…` route and in the embed dialog's preview
- [ ] If an article or slides were added or changed: checked the rendered page (`/article/<id>` or `/assets/slides/…`), its images and links, and its card on the `/articles` or `/talks` page
- [ ] If the visual regression tests report differences: checked every diff in the `cypress-screenshots` artifact (against the branch's baselines) and, if the baselines changed, in the `visual-regression-vs-main` artifact (against `main`), confirmed that all of them are intended, and listed them in the description

Tests and documentation:

- [ ] If behavior changed: updated or added the affected unit specs and Cypress specs
- [ ] If visitors of sparecores.com notice the change: updated `CHANGELOG.md` following `.agents/changelog.md`
- [ ] If a feature described in the Web UI user guide changed: updated `docs/user-guide/`
- [ ] If environment variables or the local setup changed: updated `README.md` and `.env.example`
