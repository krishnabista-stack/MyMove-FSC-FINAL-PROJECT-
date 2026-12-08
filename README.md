# MyMove30

A 30-day workout planner and progress tracker built with HTML, CSS and vanilla JavaScript.

## Run locally
1. Extract the ZIP and open this folder in Visual Studio Code.
2. Open index.html using Live Server (or run python -m http.server 8000 from this folder and visit http://localhost:8000).
3. Enter a name and choose one of the four workout plans.

## Source files
- index.html: demo sign-in
- dashboard.html: personalized home
- plans.html: workout library
- progress.html: interactive calendar and completion tracker
- contact.html: contact details
- style.css: responsive design
- script.js: workout data, user interface logic and localStorage

No backend, package installation or database is required. Sign-in is a browser-local demo, not secure authentication. Contact information is illustrative.

## Push to GitHub
Create an empty GitHub repository called MyMove30 (do not initialize it with a README). Open the VS Code terminal in this folder and run:

    git init
    git add .
    git commit -m "Initial MyMove30 project"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/MyMove30.git
    git push -u origin main

Replace YOUR-USERNAME with your actual GitHub username.

To host the static website, enable GitHub Pages from the repository settings, using the main branch and root folder.

## Viva
HTML provides the page structure, CSS handles layout and appearance, and JavaScript manages the workout data, events, calendar and progress. Progress is completed days divided by 30, multiplied by 100. localStorage keeps browser-local data across page refreshes.
