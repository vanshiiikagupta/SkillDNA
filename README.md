# SkillDNA

SkillDNA maps skills to project, report and coursework evidence. It is a static frontend built with HTML, CSS and JavaScript.

## Run locally

Open `index.html` directly for local text imports and the sample workspace. For hosting or GitHub import, you can also serve it locally:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Publish to GitHub Pages

1. Extract the ZIP and upload its contents to the root of your GitHub repository.
2. In the repository settings, open **Pages** and choose **Deploy from a branch**.
3. Select your main branch and the root folder, then save.

## Demo

1. Open **Skill map** and select a node to read the matching evidence.
2. Use **Evidence library** to remove the sample entries if you want a fresh workspace.
3. Select **Add evidence** and paste source text, choose a supported text/code file, or enter a public GitHub repository URL.
4. Open **Career paths**, select a target role and review suggested practice projects.

## How analysis works

A keyword catalog maps source text to skills and shows matching excerpts. A skill is demonstrated when two or more sources mention it, developing with one source, and an opportunity with zero. These labels reflect evidence coverage and do not certify proficiency.

Source text and the selected role are saved in browser local storage. Text imports do not leave the browser. Public GitHub imports make browser requests to GitHub for metadata, languages and the README, subject to API availability and rate limits. For PDF and Word reports, paste an excerpt. Each source is analyzed up to 120,000 characters. No installation, account or API key is required.
