# Data Access Control Management System — Frontend

A role-based React + Vite frontend dashboard for the **FSD-25 Data Access Control Management System (AccessHub)**, built with **React**, **Vite**, **React Router**, and **Axios**, integrated with the Spring Boot REST API.

- Live Backend API (Render): https://dataaccesscontrolmanagementsystem-api.onrender.com
- Live Frontend (vercel) : https://data-access-control-management-syst-six.vercel.app
- Frontend Repository: https://github.com/priyabaskar02/DataAccessControlManagementSystem-Frontend
- Backend Repository: https://github.com/priyabaskar02/DataAccesscontrolManagementSystem-API

---

## 1. Features

- Login and registration screens
- JWT token storage and Axios authorization header
- Role-aware Admin and User dashboards
- Admin dataset creation, listing, editing, and deletion
- Admin access assignment and mapping list
- User assigned-dataset view
- Responsive layout

---

## 2. Application Architecture

- `src/services/api.js` — Centralized Axios instance, JWT Bearer header attachment, and response shape adapter.
- `src/context/AuthContext.jsx` — Persistent authentication state and login/logout actions.
- `src/components/ProtectedRoute.jsx` — Route guard enforcing authenticated and role-based navigation.
- `src/components/Layout.jsx` — Shared sidebar navigation and workspace shell.
- `src/pages/` — Role-scoped views for Auth, Admin (`Dashboard`, `Datasets`, `Access`), and User workflows.

---

## 3. Role Permissions

### `ADMIN` Permissions

- Sign in as an `ADMIN`
- Access `/admin/dashboard`, `/admin/datasets`, and `/admin/access`
- Create, edit, and delete datasets
- Assign dataset access to users and revoke existing mappings

### `USER` Permissions

- Sign in as a standard `USER`
- View datasets explicitly assigned to their user account
- Restricted from admin dataset and access-control management routes

---

## 4. Requirements

- Node.js 18+ (20+ recommended)
- Running/deployed Spring Boot backend
- Backend CORS must allow the frontend origin

---

## 5. Run Locally

1. Clone the repository (`git clone https://github.com/priyabaskar02/DataAccessControlManagementSystem-Frontend.git`) and open the folder in VS Code.
2. Open a terminal in the project folder.
3. Run `npm install`.
4. Create a `.env` file (or copy `.env.example` to `.env`).
5. Set `VITE_API_BASE_URL=https://dataaccesscontrolmanagementsystem-api.onrender.com`.
6. Run `npm run dev`.
7. Open the URL printed by Vite (usually `http://localhost:5173`).

For production, run `npm run build` and deploy the generated `dist` folder to a static hosting provider.

---

## 6. Backend API Integration

All endpoints match the Spring Boot backend (`DataAccesscontrolManagementSystem-API`):

| Method | Endpoint | Role | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new `USER` or `ADMIN` account |
| `POST` | `/api/auth/login` | Public | Authenticate user and receive JWT |
| `GET` | `/api/datasets` | Authenticated | List datasets (`ADMIN`: all, `USER`: assigned) |
| `POST` | `/api/datasets` | `ADMIN` | Create a new dataset |
| `GET` | `/api/datasets/{id}` | Authenticated | Get details of an authorized dataset |
| `PUT` | `/api/datasets/{id}` | `ADMIN` | Update an existing dataset |
| `DELETE` | `/api/datasets/{id}` | `ADMIN` | Delete a dataset |
| `POST` | `/api/access/assign` | `ADMIN` | Assign dataset access to a user |
| `GET` | `/api/access` | `ADMIN` | List all user-to-dataset access mappings |
| `DELETE` | `/api/access/{userId}/{datasetId}` | `ADMIN` | Revoke a user's access to a dataset |

> **API Adapter Note:** `src/services/api.js` normalizes common JSON response shapes across backend DTO variations. If your backend uses different paths or payload fields, update that file to match your controllers/DTOs. The backend enforces authorization; frontend route guards are only for navigation.

---

## 7. Authentication Mechanism

- The Spring Boot backend uses stateless JWT Bearer authentication (`Authorization: Bearer <token>`).
- On login or registration, the frontend stores the JWT in `localStorage` and attaches it to protected API requests via Axios.
- The backend enforces authorization on all protected endpoints; frontend route guards control UI navigation.

---

## 8. Project Folder Structure

```text
data-access-control-frontend/
├── index.html
├── package.json
├── .gitignore
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── components/
    │   ├── Layout.jsx
    │   └── ProtectedRoute.jsx
    ├── context/
    │   └── AuthContext.jsx
    ├── pages/
    │   ├── Access.jsx
    │   ├── AuthPages.jsx
    │   ├── Dashboard.jsx
    │   └── Datasets.jsx
    └── services/
        └── api.js

## 9. Security
Never commit your real .env file or database credentials.

This app stores the JWT in localStorage for straightforward Bearer-token integration. For stronger protection, HttpOnly secure cookies with matching backend CSRF/CORS configuration can be used.

A user only receives authorized datasets from the backend; frontend filtering is not relied on as a security boundary.


## 10. Suggested Deployment
Deploy dist as a static site (for example, Vercel, Render Static Site, or Netlify). Set VITE_API_BASE_URL in the hosting environment to https://dataaccesscontrolmanagementsystem-api.onrender.com and configure the backend CORS allowlist to include the deployed frontend URL.


