# Kennedy

My site. I'm Kennedy (Simon Kennedy Thomas). GitHub: [KSimonJNR](https://github.com/KSimonJNR). GitHub Pages serves this repository from the root. There is no build step.

- `index.html` — page
- `style.css` — layout and the light and dark themes (gold accents)
- `script.js` — theme toggle, mobile menu, scroll reveal, active nav link, and the DSA timeline
- `.nojekyll` — leave Jekyll off so Pages serves the files as they are

The theme follows the visitor's system setting and remembers the toggle in `localStorage`. The GitHub stats cards swap to match the theme.

## Update the DSA timeline

Edit `DSA_SERIES`, `DSA_TIMELINE`, and `DSA_NOT_YET` at the top of `script.js`. The journey section renders from those arrays. The dated milestones list is plain HTML in the Journey section of `index.html`.

`DSA_SERIES` is the daily #DSA / #100DaysOfCode post on X. `DSA_TIMELINE` is what [DSA-Journey](https://github.com/KSimonJNR/DSA-Journey) actually contains, plus the series when it is ahead of the repo. `DSA_NOT_YET` is the README checklist that is not implemented yet.
