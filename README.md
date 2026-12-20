# NexaDigital – Digital Solutions Agency

Internship Module 04 – Week 4

An original demonstration studio built with HTML5, CSS, vanilla JavaScript, inline SVG and a canvas illustration. Profiles, projects and quotes are fictional. Only the theme preference uses local storage.

## Run locally

Open index.html directly or run `python -m http.server 8000 --bind 127.0.0.1` here and visit http://127.0.0.1:8000/. No build or runtime dependencies are required.

## Project map

- index.html — agency introduction, services, process, sample work and feedback
- about.html — principles, process and demo team
- services.html — expandable scopes with preselected contact links
- portfolio.html — filterable gallery and keyboard accessible dialogs
- faq.html — combined category and text search with animated answers
- contact.html — validated inquiry form
- 404.html and favicon.svg — error page and brand mark
- assets/css — shared styles and responsive overrides
- assets/js — navigation, themes, animation and page interactions
- assets/images and assets/icons — original vector artwork and inline icon notes
- tests/check.cjs — local browser checks

## Contact inquiries

The public endpoint https://formspree.io/f/mjyravoj is configured in assets/js/contact.js. The script submits form data asynchronously by POST, locks the send button during each attempt and times out after 20 seconds. Failed attempts preserve the fields. Only an HTTP success resets the form. No submission data is saved to local storage.

The project owner manually verified actual email delivery through Formspree. To repeat the check, confirm the recipient in Formspree, send a consented test with a unique message and check both the dashboard and recipient inbox, including spam. HTTP acceptance alone does not confirm email delivery.

The provider processes submissions subject to its own retention, spam filtering and free plan limits. Browser validation is for usability. Configure provider controls before public use.

## Browser tests

With Node.js, Chrome and Edge installed, run these commands from the project root with the configured endpoint.

```
npm.cmd install --prefix .audit-tools/browser --no-save playwright-core
node tests/check.cjs
```

Checks cover seven documents, local file targets, overflow at seven widths from 320 to 1920 pixels, mobile navigation, theme reload, filters, keyboard interaction, validation, duplicate prevention, simulated HTTP 422 and 200 responses, reset behavior and local storage and browser errors. Browser tests intercept HTTPS requests locally without sending inquiries. Manually check visual contrast, touch targets, reduced motion and the full Tab sequence before release.

Both Chrome and Edge passed the local suite. Firefox, Safari, physical devices, and screen readers were not tested. Automated tests mock Formspree responses.

## GitHub Pages

After approval, commit the project excluding .audit-tools, push to a public GitHub repository on main and open Settings → Pages. Select Deploy from a branch, main and /(root), then Save. Open the published URL after the workflow succeeds and check each page. For nested missing URLs, relative paths in 404.html may need a repository-specific base URL. See [GitHub Pages configuration](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Limitations and future work

JavaScript enables filtering, dialogs and submission. Public hosting remains unverified. Add cross-engine regression checks, a repository-specific social preview and approved case studies before a real launch.
