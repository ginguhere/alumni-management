# Alumni Website MVP V1

A minimal, production-ready Alumni Website with a public directory and a secure admin panel.

## Features
- **Public**: View verified alumni cards.
- **Admin**: Secure login, add/edit/delete alumni, toggle verification.
- **Stack**: React (Vite+Tailwind) + Node.js (Express+MongoDB).

## Local Setup

### Prerequisites
- Node.js installed
- MongoDB URI (Atlas or Local)

### Backend Setup
1. Navigate to `backend/`:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment:
   - Copy `.env.example` (or create `.env`):
     ```env
     MONGO_URI=your_mongodb_connection_string
     PORT=5000
     JWT_SECRET=your_jwt_secret
     ADMIN_EMAIL=admin@example.com
     ADMIN_PASSWORD_HASH=$2b$10$y2kFEm0vTDlVtpsawiVuYuh0ZymYgI59xAV58IuNLHdsO4pNCmVrm
     # Default password is: admin123
     ```
4. Start Server:
   ```bash
   node server.js
   ```

### Frontend Setup
1. Navigate to `frontend/`:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment:
   - Create `.env`:
     ```env
     VITE_API_URL=http://localhost:5000/api
     ```
4. Start Development Server:
   ```bash
   npm run dev
   ```

## API Endpoints
- `GET /api/alumni` - Public verified alumni
- `POST /api/admin/login` - Admin login
- `GET /api/alumni/all` - Admin list all
- `POST /api/alumni` - Add alumni
- `PUT /api/alumni/:id` - Verify/Update
- `DELETE /api/alumni/:id` - Delete

## Deployment

### Backend (Render)
1. Push code to GitHub.
2. Create Web Service on Render.
3. Connect repo.
4. Set Build Command: `npm install` (inside backend folder if separate repos, or use Root Directory setting).
5. Set Start Command: `node server.js`.
6. Add Environment Variables (`MONGO_URI`, `JWT_SECRET`, etc).

### Frontend (Vercel)
1. Push code to GitHub.
2. Validate Vercel Project.
3. Set Root Directory to `frontend`.
4. Vercel likely auto-detects Vite.
5. Add Environment Variable: `VITE_API_URL` (Your Render Backend URL).

