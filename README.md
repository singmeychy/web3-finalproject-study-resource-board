# JomnesHub — INFO 653 Final Project

**Team:** Team09

**Members:**
1. Chy Singmey
2. Kin Kimcheng
3. Sorn Vitou

JomnesHub is a database-driven study resource board where students discover, share, and organize curated learning materials (title, description, video or document link, category, status, and optional cover image). Built with **Node.js + Express + MySQL** (backend API) and **React + Vite** (frontend).

## Features
- **Authentication & Sessions:** Register, log in (with username or email), and log out using `bcryptjs` password hashing and HTTP-only `express-session` cookies.
- **Resource Library (`/library`):** Browse published resources, search by keyword (title/description), filter by any of the 20 subject categories, and filter by media type (`All Types`, `Videos`, `Documents`).
- **Resource Details (`/resources/:id`):** View full descriptions, embedded YouTube/HTML5 video players for video links, document preview cards for external guides/notes, and direct links.
- **Dashboard & Management (`/dashboard`, `/my`):** Logged-in users get a personal dashboard with stats, quick access to drafts, and a **My Resources** page with `All` / `Published` / `Drafts` filters, edit links, and delete confirmation.
- **Create & Edit Resources (`/resources/new`, `/resources/:id/edit`):** Owner-only create, update, and delete enforced on both the React UI and Express/MySQL API.
- **Visibility Control (`draft` vs `published`):** `published` resources appear in the public library; `draft` resources are visible only to their owner.
- **Image Uploads:** Optional JPEG/PNG cover image (max 2 MB) validated by both MIME type and binary file signature, saved under randomized filenames. When no image is provided, cards and detail pages render cleanly without an image block.
- **Feedback & Error Handling:** Flash notifications, inline validation messages, empty-state cards, and friendly "not found" pages.

## Project Layout
```text
study-board/
├── database/
│   ├── schema.sql              # Drops/recreates study_board DB & 3 tables (users, categories, resources)
│   └── seed.sql                # 20 categories, 1 demo user, 200 resources (180 published, 20 drafts)
├── server/
│   ├── .env.example            # Environment variable template
│   ├── package.json
│   ├── scripts/
│   │   ├── create-demo-user.js # Hashes and sets the demo account password
│   │   └── ...                 # Seed/media helper scripts
│   ├── uploads/                # Uploaded & seeded resource images served at /uploads
│   └── src/
│       ├── app.js              # Express app, session, CORS, static uploads, error handler
│       ├── db.js               # MySQL connection pool (mysql2/promise)
│       ├── middleware/
│       │   ├── auth.js         # requireLogin guard
│       │   └── upload.js       # multer config + JPEG/PNG magic-byte signature check
│       └── routes/
│           ├── auth.js         # /api/auth/*
│           └── resources.js    # /api/resources/*
├── client/
│   ├── package.json
│   ├── vite.config.js          # Proxies /api and /uploads to http://localhost:3001
│   └── src/
│       ├── App.jsx             # Routes (/, /library, /dashboard, /my, /resources/*, /login, /register)
│       ├── AuthContext.jsx     # Session state and flash messages
│       ├── api.js              # Fetch wrapper with credentials: 'include'
│       ├── components/         # SiteNavbar, Sidebar, ResourceCard, PreviewModal, Icons, etc.
│       ├── pages/              # Landing, Library, Dashboard, MyResources, Details, ResourceForm, Login, Register, NotFound
│       └── utils/mediaHelper.js# Video (YouTube/direct) vs Document link detection
├── CONTRIBUTIONS.md            # Team contribution summary
├── README.md                   # Project setup and documentation
└── TESTING.md                  # Manual test checklist
```

## Requirements
- **Node.js** 18+ (20/22 recommended)
- **MySQL** 8+ (CLI or MySQL Workbench)

## Setup

### 1. Create and seed the database
Run `database/schema.sql` followed by `database/seed.sql` using either the MySQL CLI or MySQL Workbench:

**Option A — MySQL CLI:**
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

**Option B — MySQL Workbench:**
1. Connect to your local MySQL server (e.g., `root@localhost:3306`).
2. Open and run `database/schema.sql` (creates `study_board` with `users`, `categories`, and `resources`).
3. Open and run `database/seed.sql` (inserts 20 categories, 1 `demo` user, and 200 study resources — 180 published and 20 drafts).

> **Note:** Do not re-run `schema.sql` after registering new users or creating resources, because it starts with `DROP DATABASE IF EXISTS study_board;`.

### 2. Configure and start the backend
```bash
cd server
cp .env.example .env   # On Windows PowerShell: copy .env.example .env
```
Edit `server/.env` and set your MySQL credentials (`DB_USER`, `DB_PASSWORD`, `DB_NAME=study_board`) and a random `SESSION_SECRET`.

Then install dependencies, optionally initialize the demo account password, and start the server:
```bash
npm install
npm run demo-user      # Sets the "demo" user password (defaults to Demo1234)
npm run dev            # Runs with --watch on http://localhost:3001 (or use: npm start)
```

### 3. Start the frontend (second terminal)
```bash
cd client
npm install
npm run dev            # Starts Vite on http://localhost:5173
```

Open **http://localhost:5173** in your browser. Vite proxies `/api` and `/uploads` requests to `http://localhost:3001` so session cookies work seamlessly as same-origin.

## Demo Account
`database/seed.sql` inserts a `demo` user with a placeholder `password_hash` that cannot log in until hashed. To enable it:
```bash
cd server
npm run demo-user                 # Sets password to: Demo1234
npm run demo-user -- MyOwnPass1   # Or choose a custom password
```
On `/login`, you can enter `demo` / `Demo1234` (or click **Quick Fill Demo**). You can also register any new student account at `/register`.

## Frontend Routes
| Path | Access | Purpose |
|---|---|---|
| `/` | Public | Landing page with overview and subject highlights |
| `/library` | Public | Browse, search, and filter published resources (`/browse` redirects here) |
| `/resources/:id` | Public (drafts: owner only) | Resource details, video player / document preview, edit/delete for owner |
| `/login`, `/register` | Public | Sign in or create a new student account |
| `/dashboard` | Logged-in | User stats, recent drafts, and recent resources |
| `/my` | Logged-in | Manage your published and draft resources |
| `/resources/new` | Logged-in | Share a new study resource |
| `/resources/:id/edit` | Owner only | Edit an existing resource |

## API Summary
| Method | Path | Auth | Purpose |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Create account (validates username, email, password >= 8 chars) |
| `POST` | `/api/auth/login` | Public | Log in with username or email |
| `POST` | `/api/auth/logout` | Public | Destroy session and clear `connect.sid` cookie |
| `GET` | `/api/auth/me` | Public | Return current session user or `{ user: null }` |
| `GET` | `/api/resources` | Public | List published resources (supports `?q=` and `?category=`) |
| `GET` | `/api/resources/categories` | Public | List all categories ordered by name |
| `GET` | `/api/resources/mine` | Login | List all resources (published + drafts) owned by current user |
| `GET` | `/api/resources/:id` | Public (drafts: owner) | Fetch single resource details |
| `POST` | `/api/resources` | Login | Create resource (`multipart/form-data` with optional `image`) |
| `PUT` | `/api/resources/:id` | Owner | Update resource (`multipart/form-data`; supports `remove_image=true`) |
| `DELETE` | `/api/resources/:id` | Owner | Delete resource and remove uploaded image file if present |

## Security Notes
- Passwords hashed with `bcryptjs` (10 salt rounds); plaintext passwords are never stored.
- Session authentication via `express-session` (`httpOnly: true`, `sameSite: 'lax'`).
- Parameterized SQL queries (`?` placeholders) via `mysql2/promise` across all routes.
- Server-side validation for usernames, emails, passwords, URLs (`http`/`https`), status enum (`draft`/`published`), positive integer IDs, and category existence.
- Ownership verified on the server for `PUT` and `DELETE` (both in route logic and `WHERE id = ? AND user_id = ?`), plus `draft` access restricted to the owner.
- Image uploads checked with `multer` (2 MB max, MIME whitelist) and `checkImageSignature` (verifies PNG/JPEG magic bytes) with random hex filenames.
- Centralized error handler hides stack traces, SQL errors, and credentials from clients.

## Known Limitations
- Sessions use the default in-memory `express-session` store (restarting the Node server logs users out; database records remain persisted in MySQL).
- No password reset, email verification, admin role, or server-side pagination.
- Configured for local development only.
