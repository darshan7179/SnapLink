# TinyLink

TinyLink is a minimal URL shortener built with Next.js, React and Prisma. This workspace is configured for local development using SQLite (`.env` contains `DATABASE_URL="file:./dev.db"`).

Quick start

1. Install dependencies:

```powershell
npm install
```

2. Generate Prisma client and push schema:

```powershell
npx prisma generate
npx prisma db push
```

3. Run the dev server:

```powershell
npm run dev
```

Local routes

- `GET /` - app homepage
- `GET /healthz` - simple health check
- `GET /api/links` - list links
- `POST /api/links` - create link
- `GET /api/links/:code` - get link
- `DELETE /api/links/:code` - delete link

Notes

- To push this repo to GitHub you can create a remote and run:

```powershell
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```

If you'd like, provide a target GitHub repository URL and I can add the remote and push for you.
