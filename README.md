# Weekly Thermostat Installation Reporting Dashboard

A full-stack web application built for **Emmet** to track, edit, save, and print weekly progress reports for connected thermostat installations (**Tarn Habitat** / EDF).

## Features

- **Weekly KPI Overview:** Tracks housing metrics across three categories:
  - *Engagement & Visits:* Committed, visited, and remaining properties.
  - *Installation Progress:* Compatible, equipped, and remaining properties.
  - *Issues & Losses:* Tenant refusals, missing connections, and isolated incompatibilities.
- **Progress Indicators:** High-visibility percentage cards for installation progress, technical visit progress, and loss rate.
- **Inline Editing:** Click directly on any week number, KPI value, percentage, or residence entry to edit it in place.
- **Interactive Installation Chart:** Built with **Chart.js** to visualize monthly installation trends, including an animated load and a collapsible **Edit** panel to update data points.
- **Ongoing Residences List:** Editable table tracking up to 17 active residences.
- **Dark Mode:** Built-in theme toggle with preference saved in `localStorage`.
- **Print-Ready Reports:** Dedicated **Enregistrer et imprimer** button paired with A4 landscape `@media print` styling for clean PDF/print exports.
- **Database Persistence:** Node.js + Express backend connected to a local SQLite database to store and retrieve report values.

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript, Chart.js
- **Backend:** Node.js, Express, CORS
- **Database:** SQLite (`sqlite3`)

## Project Structure

```text
internship_project/
├── index.html          # Main dashboard layout and report sections
├── style.css           # Screen styling, dark mode, and A4 landscape print rules
├── code.js             # Inline editing, Chart.js setup, localStorage, and API calls
├── drag.js             # Experimental chart point-dragging logic
├── data.json           # Default initial metrics, residences, and chart coordinates
├── server.js           # Express API server (port 3000)
├── database.js         # SQLite connection and table initialization
├── emmet.db            # Local SQLite database file
├── package.json        # Project metadata and dependencies
└── *.png               # Branding and layout assets (Emmet2.png, edf.png, bigbox.png)