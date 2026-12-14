# Magadh Institute of Technology, Patna — College Website

A responsive static website for **Magadh Institute of Technology (MIT Patna)** built with HTML, CSS, and vanilla JavaScript.

## Live Demo

- **GitHub Pages:** https://rahulkumarraj5921.github.io/college-website/

## Features

- **Campus Overview & Highlights:** Quick institutional details, live date/time clock, and scrolling latest-updates ticker.
- **Course Catalog & Search:** Loads course offerings from `data.json` with keyword search, department filtering (`Engineering`, `Computer Applications`, `Diploma`, `Management`), course details modal, and shortlisting.
- **Notice Board:** Filterable announcements by category (`Exam`, `Admission`, `Event`, `General`).
- **Faculty Directory:** Department-wise faculty profiles with qualifications and experience.
- **Admission Enquiry Form:** Client-side form validation for name, email, 10-digit Indian mobile number, course selection, and message.

## Project Structure

```text
college-website/
├── index.html      # Main HTML page
├── data.json       # Courses, notices, and faculty data
├── css/
│   └── style.css   # Layout and responsive styling
└── js/
    └── script.js   # Data loading, filtering, modal, and form validation
```

## Running Locally

Because `js/script.js` fetches `data.json` via `fetch("data.json")`, you can serve the folder with any static server (it also includes a `backupData` fallback if opened directly):

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
