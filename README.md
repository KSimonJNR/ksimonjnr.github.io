# Kennedy

Personal site for Kennedy (GitHub: [KSimonJNR](https://github.com/KSimonJNR), profile name Kennedy-dev). GitHub Pages serves this repository from the root. There is no build step.

- `index.html` — page
- `style.css` — layout and theme
- `script.js` — menu, scroll reveal, and the DSA timeline
- `.nojekyll` — leave Jekyll off so Pages serves the files as they are

## Update the DSA timeline

Edit `DSA_SERIES`, `DSA_TIMELINE`, and `DSA_NOT_YET` at the top of `script.js`. The journey section renders from those arrays.

`DSA_SERIES` is the daily #DSA / #100DaysOfCode post on X. `DSA_TIMELINE` is what [DSA-Journey](https://github.com/KSimonJNR/DSA-Journey) actually contains, plus the series when it is ahead of the repo. `DSA_NOT_YET` is the README checklist that is not implemented yet.
