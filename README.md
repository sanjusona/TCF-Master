# Deploy guide — TCF Canada Studio

Three parts, all free:

| Part | What it does | Cost |
|---|---|---|
| **GitHub Pages** | hosts the website | free |
| **Cloudflare Worker + KV** | tiny API + your free NoSQL store (no tables) | free |
| **Cloudflare DNS** (optional, needs a domain) | CDN + HTTPS + custom name in front of GitHub | free (domain ~$10/yr) |

Files in this folder:

- `index.html` — the website (single file, already built) — includes the **Sound Studio**: a practice ladder from the French alphabet to read-aloud passages with listen buttons, repeat-3× tickers and verified YouTube videos
- `worker.js` — the Cloudflare Worker (the KV API)
- `wrangler.toml` — config, only needed if you deploy from the command line

---

## Part 1 — Host the site on GitHub Pages (5 min)

1. Go to <https://github.com/new> and create a repository
   - name it anything, e.g. `tcf-canada`
   - choose **Public**
   - do NOT add a README
2. On the new repo page → **Add file → Upload files** → drag in `index.html` → **Commit changes**
3. Repo **Settings → Pages** (left sidebar):
   - Source: **Deploy from a branch**
   - Branch: `main`, folder: `/ (root)` → **Save**
4. Wait ~1 minute, then open the URL shown at the top of the Pages settings:
   `https://YOUR-USERNAME.github.io/tcf-canada/`

The site works now — progress saves in the browser. Next part adds the cloud.

---

## Part 2 — Cloudflare Worker + KV (10 min)

### 2a. Create the Worker (the API)

1. Sign up at <https://dash.cloudflare.com> (free plan is fine)
2. Left sidebar → **Workers & Pages** → **Create** → **Create worker**
   - name it `tcf-sync` → **Deploy** (it deploys a hello-world placeholder)
3. Click **Edit code** → delete everything in the editor → paste the entire contents of `worker.js` → **Deploy**
4. Note your URL: `https://tcf-sync.YOUR-USERNAME.workers.dev`

### 2b. Create the KV store (the database)

1. Left sidebar → **Storage & Databases → KV** (sometimes under Workers → KV)
2. **Create namespace** → name: `tcf-progress` → Create
3. Open your `tcf-sync` worker → **Settings → Bindings → Add → KV namespace**
   - Variable name: **`TCF_KV`** (must be exactly this)
   - Namespace: `tcf-progress`
   - **Deploy**

> Command-line alternative: `npx wrangler kv namespace create TCF_KV`, paste the
> returned id into `wrangler.toml`, then `npx wrangler deploy`.

### 2c. Connect the site to the store

1. Open your site on GitHub Pages → **Progress → Data** tab
2. **Cloud sync** card:
   - Worker URL: paste `https://tcf-sync.YOUR-USERNAME.workers.dev`
   - Sync code: click **New** (or type your own, 12+ characters — this is your password)
   - **Connect & push**
3. You should see "Pushed to cloud ✓" and your sync code. **Copy the code** — it's how
   you restore progress on another device.

Verify: open the URL
`https://tcf-sync.YOUR-USERNAME.workers.dev/api/state?k=YOUR-SYNC-CODE`
in the browser — you should see JSON with your progress inside.

---

## Part 3 — Cloudflare in front of GitHub (when you get a domain)

The Worker works today on `workers.dev`. Putting Cloudflare's CDN in front of
GitHub Pages needs a custom domain (Cloudflare can't proxy a `github.io` address).

1. **Buy the domain at Cloudflare Registrar** (<https://www.cloudflare.com/products/registrar>)
   — sold at wholesale cost, no markup, ~$10/yr for a `.com`. (Namecheap/Porkbun
   work too — you'd just change the nameservers to Cloudflare's in step 3.)
2. Cloudflare dashboard → **Add a domain** → it scans DNS → **Continue** →
   it shows you **2 nameservers** → set them at your registrar → wait for
   "Active" (minutes to a day)
3. **DNS → Records** → add, with the orange cloud (proxy) ON:
   | Type | Name | Target |
   |---|---|---|
   | CNAME | `@` | `YOUR-USERNAME.github.io` |
   | CNAME | `www` | `YOUR-USERNAME.github.io` |
4. **SSL/TLS → Overview → Full (strict)** (GitHub serves valid certificates)
5. Back in GitHub: repo **Settings → Pages → Custom domain** → type your domain → Save
6. Workers → `tcf-sync` → **Settings → Domains & Routes → Add route**:
   `yourdomain.com/api/*` → now the site and the API share one origin,
   and you can paste `https://yourdomain.com/api/state` as the Worker URL
   in the sync card (or just keep using the `workers.dev` URL — both work)

---

## Good to know

- **Free tier limits** (all far above a personal study app): Workers
  100k requests/day; KV 100k reads/day, 1k writes/day, 1 GB storage.
- **The sync code is the password.** Anyone with it can read/overwrite that
  one document. Don't share it; generate a new one if it leaks (old data stays
  orphaned in KV, which is fine).
- **Offline still works.** The app is one static file — the Worker is only
  needed to sync. No Worker reachable = localStorage keeps everything.
- **No login system** by design: one code per person. If you later want real
  accounts, swap the Worker for something bigger (Supabase/Firebase) — the
  site only needs `GET/PUT /api/state` either way.
