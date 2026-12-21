JSON-Driven Personal Portfolio Website

Author: Kent Clark Rosales  
Section:AIBR1  
Program:Bachelor of Science in Information Technology  
Institution:Caraga State University – Main Campus

Description
A responsive personal portfolio website that presents personal information, skills, education, selected projects, and contact links. Portfolio content is stored in `data/portfolio.json` and loaded with JavaScript `fetch()` before being rendered into the page.

Technologies
- HTML5
- CSS3 (Flexbox, Grid, media queries)
- Vanilla JavaScript
- Static JSON
- GitHub Pages

Features
- JSON-driven portfolio content and dynamic project cards
- Fetch loading feedback and readable error state
- Responsive mobile navigation
- Dark/light theme switch
- Project category filters
- Back-to-top navigation
- Active section navigation indicator
- Keyboard focus styles and reduced-motion support

Folder structure
```text
Rosales_Kent_AIBR1/
├── index.html
├── README.md
├── data/
│   └── portfolio.json
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── profile.jpg
    ├── project1.svg
    ├── project2.svg
    └── project3.svg
```

Run locally
Because the site uses `fetch()` to load JSON, run it through a local web server rather than opening `index.html` directly.

For example, with Python installed:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

JSON modification demonstration
1. Open `data/portfolio.json`.
2. Add another object to the `projects` array with `title`, `description`, `image`, `technologies`, `link`, and `category`.
3. Save the file and refresh the website.
4. The new project should appear without changing `index.html` or the JavaScript rendering function.

GitHub repository and live site
- Repository: https://github.com/kentclarkrosales2006-art/kent-clark-rosales-portfolio
- Live site: Add the GitHub Pages URL after deployment.

Deployment
1. Create a public GitHub repository named `kent-clark-rosales-portfolio`.
2. Upload the contents of this folder to the repository root (make sure `index.html` is at the root).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/(root)`, then save.
5. Wait for GitHub Pages to publish, then test the live URL on desktop and mobile.

Notes
Project descriptions are based on the project information and repositories supplied for this portfolio. Verify the live project links and review all content before final submission. Capture screenshots of the deployed desktop and mobile layouts for the assignment.
