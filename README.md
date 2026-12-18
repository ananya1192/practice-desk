# Practice Desk — Document Workspace UI Demo

A static, single-page UI prototype for **Practice Desk**, a document intelligence workspace designed for accounting practices.

The interface demonstrates a dashboard for managing client workspaces, viewing document statuses, selecting files, and interacting with an illustrative AI assistant.

## Tech Stack

- **HTML5** — Page structure
- **CSS3** — Styling, layout, and responsive design
- **JavaScript** — Client-side interactions

## Project Structure

```text
practice-desk/
│
├── index.html       # Main dashboard structure
├── style.css       # Styling and responsive layout
├── script.js       # Client-side interactions
└── README.md       # Project documentation
```

## Features Demonstrated

- Dashboard with document statistics.
- Client workspace selection.
- Sample document list with status indicators.
- File selection for PDF, PNG, and JPEG formats.
- Illustrative AI assistant interface.
- Client workspace overview.
- Responsive layout for different screen sizes.

## Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/ananya1192/practice-desk.git
   ```

2. Open the project folder:

   ```bash
   cd practice-desk
   ```

3. Open `index.html` in your browser.

   Alternatively, use the **Live Server** extension in VS Code.

## Deployment

This is a static frontend project and can be deployed using:

- GitHub Pages
- Netlify
- Vercel

No backend configuration is required to run the demonstration interface.

## Current Limitations

This project is currently a UI-only prototype.

- No authentication, firm membership, or tenant isolation.
- No backend, database, or persistent document storage.
- No OCR, document extraction, or indexing.
- File selection is local to the browser and does not upload documents.
- Assistant responses are generic and are not grounded in document content.
- Client switching changes the visible workspace label only.
- No background job queue, retries, or deduplication.
- No source citations, structured exports, or enforced access controls.

## Live Link
https://adorable-otter-b0329f.netlify.app
