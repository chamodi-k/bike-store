# Deploying CK Bike Parts to Netlify

This project now runs as:
- **Frontend** — the React/Vite app in `client/`, built to static files.
- **Backend** — the same Express app (`server/app.js`) used for local dev,
  wrapped as a single Netlify Function (`netlify/functions/api.js`).
- **Database** — MongoDB (Atlas free tier works fine). Users, products, and
  orders are all stored there, so data survives across function cold starts.

## 1. Create a free MongoDB Atlas database

1. Sign up at https://www.mongodb.com/cloud/atlas and create a free (M0) cluster.
2. Under **Database Access**, create a database user with a password.
3. Under **Network Access**, add `0.0.0.0/0` (allow access from anywhere) —
   Netlify Functions run from changing IPs, so a fixed IP allow-list won't work.
4. Click **Connect > Drivers**, copy the connection string. It looks like:
   `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/ckbikeparts?retryWrites=true&w=majority`
   Make sure a database name (e.g. `ckbikeparts`) is included in the path.

## 2. Push this project to GitHub (or GitLab/Bitbucket)

Netlify deploys from a git repo. Create a new repo and push the `Bike-Site`
folder's contents to it (this is the folder that contains `netlify.toml`).

## 3. Create the Netlify site

1. In Netlify: **Add new site > Import an existing project**, pick your repo.
2. Build settings are already defined in `netlify.toml`, so you can leave the
   UI fields as detected (build command `npm run netlify-build`, publish
   directory `client/dist`).
3. Before the first deploy, go to **Site configuration > Environment
   variables** and add:
   - `MONGODB_URI` — the connection string from step 1
   - `JWT_SECRET` — a long random string (generate one with
     `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`)
   - `ADMIN_EMAIL` — the admin login email you want
   - `ADMIN_PASSWORD` — the admin login password you want
4. Deploy the site.

The very first request to the API creates the admin account and seeds the
demo products automatically (see `seedDatabase` in `server/app.js`) — after
that, log in at `/login` with the admin email/password you set above, change
the password to something only you know, and you're good to go.

## 4. Local development is unchanged

`npm run dev` from the project root still runs the Express server directly
(not through a Netlify Function) and the Vite dev server with API proxying.
For local dev, copy `server/.env.example` to `server/.env` and fill in your
own `MONGODB_URI` (can be the same Atlas database, or a separate one).

## Notes

- The admin account and demo products are only seeded once (when their
  collections are empty), so it's safe to redeploy without wiping real data.
- `netlify.toml` routes `/api/*` to the function and everything else to
  `index.html` so React Router's client-side routes work on refresh/direct
  links.
