<<<<<<< HEAD
# Web Engineering

## Run locally

1. Make sure PostgreSQL is running and `backend/.env` contains `PORT`, `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, and `DB_NAME`.
2. In `backend`, run `npm.cmd run migration:run` once to create the items table, then `npm.cmd run dev` to start the API at the configured port (3000 by default).
3. In `frontend/frontend`, run `npm.cmd run dev` and open the Vite URL it prints. The frontend proxies `/api` requests to the backend.

The backend exposes `GET /health` and `GET`/`POST /api/items`.
=======
# test-repo
>>>>>>> a7c943ecdd0144643c21b08b6e57d8411e31d4dc
