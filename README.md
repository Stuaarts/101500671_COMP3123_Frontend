## Frontend – Employee Manager (Lucas)

This is my React frontend for COMP 3123 Assignment 2. It talks to the Node/Express backend and shows login/signup, employee list, CRUD, search, and profile picture upload.

### How I run it locally
- From this folder:
  - `npm install`
  - Create `.env` based on `.env.example`
    - `REACT_APP_BACKEND_URL=http://localhost:5000/api` (or my deployed backend `/api` URL)
  - `npm start`
- App runs at `http://localhost:3000`

### What the markers should see
- After login:
  - Employee list with search by department/position
  - Add, view, update, delete employee
  - File upload for profile picture
- Auth token and user info are stored in `localStorage` so refresh keeps me logged in.

### Docker (when used with my backend repo)
- In the main assignment folder (where `docker-compose.yml` lives):
  - `docker-compose up --build`
- This starts:
  - Frontend on `http://localhost:3000`
  - Backend on `http://localhost:5000/api`
  - MongoDB and mongo-express on `http://localhost:8081`

### For submission
- `node_modules` is removed before zipping.
- GitHub repo includes:
  - This README
  - Source code in `src/`
  - `.env.example` so the backend URL can be configured easily.
