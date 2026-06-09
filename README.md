# Project Management SPA

A Single Page Application (SPA) built with Vanilla JavaScript, Vite, Tailwind CSS, and JSON Server.

The application implements a role-based authentication system where users can access different dashboards depending on their role:

- Manager: Full project management (Create, Read, Update, Delete).
- Collaborator: View assigned projects and update their status.

---

## Features

### Authentication

- Login with email and password.
- Session persistence using Local Storage.
- Role-based access control.
- Automatic redirection based on authentication state.

### Manager Dashboard

Managers can:

- View all reservations and movies.
- Create new reservations and movies.
- Edit project information.
- Update project status.
- Delete reservations and movies.

### Collaborator Dashboard

Collaborators can:

- View assigned reservations.
- View movies.
- Create reservations.
- Logout from the application.

### Routing

- Client-side routing using the History API.
- Protected routes.
- 404 page handling.
- Programmatic navigation.

---

## Technologies


| Tool | Purpose |
|------|---------|
| **Vanilla JavaScript (ES Modules)** | All app logic, no framework |
| **Vite** | Dev server + build tool |
| **Tailwind CSS v4** | Styling via utility classes |
| **JSON Server** | Simulated REST API (fake backend) |

---


### Frontend

- Vanilla JavaScript (ES Modules)
- Vite
- Tailwind CSS

### Backend

- JSON Server

### Browser APIs

- Fetch API
- Local Storage
- History API

---

## Project Structure

.
├── backend
│   └── db.json
├── frontend
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── public
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src
│   │   ├── assets
│   │   │   ├── hero.png
│   │   │   ├── javascript.svg
│   │   │   └── vite.svg
│   │   ├── components
│   │   │   ├── header.js
│   │   │   ├── renderMovies.js
│   │   │   └── renderReservations.js
│   │   ├── main.js
│   │   ├── pages
│   │   │   ├── adminPage.js
│   │   │   ├── collaboratorPage.js
│   │   │   ├── createMovie.js
│   │   │   ├── createReservation.js
│   │   │   ├── editMovie.js
│   │   │   ├── editReservation.js
│   │   │   └── loginPage.js
│   │   ├── router
│   │   │   └── router.js
│   │   ├── services
│   │   │   ├── api.js
│   │   │   └── authService.js
│   │   ├── store
│   │   │   └── authStore.js
│   │   ├── style.css
│   │   └── utils
│   │       └── helpers.js
│   └── vite.config.js
└── README.md