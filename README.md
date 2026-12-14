# Question banks

A static study site (GitHub Pages) with Google/GitHub sign-in and cloud-saved progress (Firebase, free Spark plan).

```
index.html              home page: lists every bank in banks.json
features.html           user guide to every feature (shared by all banks)
banks.json              the list of banks (add a line here for each new bank)
banks/block3/           one folder per bank: index.html, data.json, drugviz.js, img/
assets/firebase-config.js   your Firebase keys (step 4)
assets/cloud.js         sign-in + saving, shared by all pages
firestore.rules         security rules: each person can only read/write their own progress (step 3)
```

## One-time setup (about 15 minutes)

### 1. Put the site on GitHub
1. Sign in at github.com → **New repository**. Name it, e.g. `qbank`. Choose **Public** (free GitHub Pages needs a public repository).
2. On the new repo page, click **uploading an existing file**, drag in **everything inside this folder** (not the folder itself), and click **Commit changes**. GitHub's web uploader accepts at most 100 files at a time, so upload the 204 images in `banks/block3/img` in three batches: open that folder in the repo (or type `banks/block3/img/` as the path when uploading) and drag in about 70 at a time.
3. Repo → **Settings → Pages** → Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)** → Save.
4. After a minute or two the site is live at `https://YOUR-GITHUB-USERNAME.github.io/qbank/`.

### 2. Create the Firebase project
1. Go to console.firebase.google.com → **Create a project** (any name, e.g. `qbank`). Google Analytics can be turned off. It stays on the free **Spark** plan; no card needed.
2. In the project, click the **</> (Web)** icon to add a web app (any nickname; don't tick Firebase Hosting). Keep the `firebaseConfig` it shows; you need it in step 4.

### 3. Turn on the database and its rules
1. **Build → Firestore Database → Create database** → pick a location near you → start in **production mode**.
2. Open the **Rules** tab, replace everything with the contents of `firestore.rules`, and click **Publish**.

### 4. Turn on GitHub sign-in
1. In GitHub: profile photo → **Settings → Developer settings → OAuth Apps → New OAuth App**.
   - Application name: anything (e.g. `qbank`)
   - Homepage URL: your site URL from step 1
   - Authorization callback URL: copy it from Firebase in the next step (it looks like `https://YOUR-PROJECT.firebaseapp.com/__/auth/handler`)
2. In Firebase: **Build → Authentication → Get started → Sign-in method → GitHub** → Enable. It shows the callback URL to paste into GitHub, and asks for the GitHub app's **Client ID** and a **Client secret** (generate one on the GitHub OAuth app page). Save on both sides.

### 5. Connect the site to Firebase
1. Firebase: **Authentication → Settings → Authorized domains → Add domain** → `YOUR-GITHUB-USERNAME.github.io`.
2. On GitHub, open `assets/firebase-config.js` → pencil icon (edit) → paste `apiKey`, `authDomain`, `projectId` and `appId` from step 2 → **Commit changes**.

These keys are meant to be public (they only identify the project); the rules from step 3 are what keep each person's progress private.

### 6. Try it
Open the site, click **Sign in with GitHub**, answer a question, then open the site on your phone and sign in: the answer should be there. Each of your friends signs in with their own GitHub account and gets their own separate progress.

## Moving progress from the Claude version
In the Claude version: **Progress → Back up or move your progress → Copy my progress**. On the new site: **Progress → Import progress**, paste, **Import this progress**. Importing merges, so it's safe to do more than once.

## Adding a new bank later
Add a folder under `banks/` (e.g. `banks/block4/` with its own `index.html` whose `BANK` id is `block4`, plus `data.json` and `img/`) and add a line to `banks.json`. Progress is stored per bank, so nothing collides.

## Notes
- GitHub Pages sites are public: anyone with the link can open the pages (they're marked "noindex" so search engines are asked not to list them). Check your school's policy on sharing course images.
- Free limits: the Spark plan allows tens of thousands of saves per day, far more than a few people studying need.
