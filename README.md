# Driver Day Ledger (دفتر السواق)

A phone app for a ride-hailing driver in Egypt. It tracks cash vs. card money, what he owes Uber or what Uber owes him, the 900 EGP daily debt, savings pots (college, marriage, money for himself), whether a trip is worth taking, and where his money goes.

- **Front end:** static files (`index.html`, `app.js`). Hosted free on **GitHub Pages**. Installs to the phone home screen and opens without internet.
- **Database:** **Supabase** (free tier). Each account sees only its own rows (Row Level Security).
- **Uber data:** two ways in:
  1. **Uber Driver API**, through two Supabase server functions. Works only after Uber approves your app (see step 5).
  2. **CSV import** of the file Uber gives every driver from *Privacy > Download your data*. Works today.

If `config.js` is left empty, the app still works, but data stays on that one phone.

---

## 1. Put it on GitHub Pages (about 5 minutes)

1. Create a free account at <https://github.com>, then **New repository** named `driver-ledger`. Choose **Public**, because GitHub Pages is free for public repos. No data is stored in the repo, only the app code.
2. On the repo page, click **Add file > Upload files**. Drag in everything in this folder **except** the `.claude` folder, then click **Commit changes**.
3. Go to **Settings > Pages**. Under *Build and deployment*, set **Source: Deploy from a branch**, **Branch: main / (root)**, and click **Save**.
4. After a minute the app is live at `https://<your-username>.github.io/driver-ledger/`. Open it on your brother's phone. In Chrome, choose ⋮ > **Add to Home screen**.

## 2. Create the database (Supabase, about 10 minutes)

1. Sign up at <https://supabase.com> and click **New project**. Pick the region closest to Egypt (Frankfurt, `eu-central-1`) and save the database password somewhere safe.
2. Open **SQL Editor > New query**, paste all of [`supabase/schema.sql`](supabase/schema.sql), and click **Run**.
3. Go to **Project Settings > API** and copy the **Project URL** and the **anon public** key into [`config.js`](config.js):
   ```js
   window.DL_CONFIG = { supabaseUrl: "https://xxxx.supabase.co", supabaseAnonKey: "eyJ..." };
   ```
   Both values are meant to be public. The `service_role` key is **not**: never put it in this repo.
4. Go to **Authentication > URL Configuration** and set **Site URL** to your GitHub Pages address.
5. **Make it single-user (Abdelrahman only):**
   - **Authentication > Users > Add user > Create new user**: enter his email and a password, and tick **Auto Confirm User**.
   - **Authentication > Sign In / Providers**: turn **off** "Allow new users to sign up". Now nobody else can create an account.
   - Put his email in `ownerEmail` in `config.js`. Any other account that somehow signs in is signed out right away.
6. Upload the changed `config.js` to GitHub (**Add file > Upload files**, same name, commit).

Open the app and sign in with his email and password. There is no "Create account" button.

### On his iPhone 14 Pro
1. Open the GitHub Pages link in **Safari** (not Chrome; iPhone only installs web apps from Safari).
2. Tap **Share** (square with arrow) > **Add to Home Screen** > **Add**.
3. Open it from the home-screen icon. It runs full screen, works offline, and uploads when the internet comes back.

## 3. Import Uber's data file (works now)

1. In the Uber Driver app or at <https://myprivacy.uber.com>, request **Download your data**. Uber emails a zip within a few days.
2. Unzip it and find the trips or earnings CSV (the name varies by country).
3. In the app, go to **Settings > Import Uber file (CSV)** and pick the file. The app guesses which column is which. Fix any guess in the drop-downs, check the preview, and tap **Import**.
4. Importing the same file again does not create duplicates. Don't *also* log those same trips by hand.

To try it out, use [`samples/sample-uber-trips.csv`](samples/sample-uber-trips.csv).

## 4. Deploy the Uber server functions

These need the Supabase command-line tool. Install it from <https://supabase.com/docs/guides/cli> (on Windows: `scoop install supabase`, or download the release `.exe`).

```powershell
supabase login
supabase link --project-ref <your-project-ref>
supabase functions deploy uber-connect --no-verify-jwt
supabase functions deploy uber-sync
```

`uber-connect` is deployed with `--no-verify-jwt` because Uber's redirect back to it carries no app login. The function checks the login itself whenever the app calls it.

## 5. Get Uber Driver API access

The Driver API is **limited access**. Until Uber approves your app, only the developer and invited admins can call it, and the trip and payment scopes must be requested.

1. Sign in at <https://developer.uber.com/dashboard> and **create an app**.
2. On the **Auth** tab:
   - **Redirect URI:** `https://<your-project-ref>.supabase.co/functions/v1/uber-connect`
   - Request the scopes **partner.trips** and **partner.payments**.
3. Apply for Driver API access from Uber's Drivers product page, linked in the dashboard. If your brother's Uber account is added as an admin or developer on the app, it may work for him before full public approval.
4. Put the app's keys into Supabase as secrets. They stay on the server and are never in GitHub:
   ```powershell
   supabase secrets set UBER_CLIENT_ID=xxxx UBER_CLIENT_SECRET=yyyy APP_URL=https://<your-username>.github.io/driver-ledger/
   ```
5. In the app, go to **Settings > Connect Uber**. He signs in to Uber and approves, and the app pulls the last 60 days. After that, **Pull my trips now** fetches anything new.

**What the sync does:** it reads `/v1/partners/payments` (10-day windows, as Uber requires) and `/v1/partners/trips`. Each fare payment becomes a trip row with Uber's **real fee** (`breakdown.service_fee`), cash or card (`cash_collected > 0` means cash), distance converted from miles to km, and duration in minutes. Bonuses and charges become "Uber adjustment" rows. **After the first real sync, compare one day with the Uber app's earnings screen.** Uber's docs don't show Egyptian cash-trip examples, so if the numbers differ, adjust `mapPayment()` in [`supabase/functions/uber-sync/index.ts`](supabase/functions/uber-sync/index.ts).

---

## How the money is counted

| Thing | Rule |
|---|---|
| **Net profit (today)** | fares − Uber fee + tips + Uber bonuses − expenses |
| **Cash in pocket** | cash fares + cash tips − expenses − debt paid − money put aside − money paid to Uber |
| **Uber balance** | card fares − fee on card trips − fee on cash trips + bonuses − payouts + what you paid Uber. Positive means Uber owes him; negative means he owes Uber. |
| **Daily goal** | 600 home + 300 gam3ya (savings circle) + college per day + money for himself per day + marriage per day |
| **Per-day savings** | (target − already saved) ÷ days left until the date. It recalculates every day, so missing a day raises the next days a little. |
| **Money for himself** | A fixed amount per day he puts aside to spend on anything. It is *not* logged as an expense when he spends it. |
| **Work day** | Starts at 4 am, so a 1 am trip counts for the night before (changeable in Settings). |

Fees for trips logged by hand are estimated from the % in Settings (25% by default). Trips from Uber use the real fee.

## Files

```
index.html            page and styles
app.js                all app logic (storage, money math, screens, CSV import)
config.js             your Supabase URL + anon key
sw.js, manifest.webmanifest, icons/   install-to-home-screen and offline
supabase/schema.sql   tables + privacy rules
supabase/functions/   uber-connect (sign-in with Uber), uber-sync (pull trips/payments)
samples/              example Uber CSV for testing the import
```

## Privacy

- Only the signed-in account can read its rows (enforced by the database, not the app).
- Uber tokens live in a table the app cannot read. Only the server functions use them.
- **Settings > Download a backup** saves everything as a JSON file.
