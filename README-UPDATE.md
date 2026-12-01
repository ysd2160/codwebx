# CodWebX update: Demos, hidden pricing, Case studies, Blog, Admin panel

Ye zip mein sab changes pehle se lage hue hain. Tumhe sirf neeche ke steps karne hain.

## Kya badla hai
- Home page par naye sections: **Demos** (`#demos`) aur **Pricing** (`#pricing`)
- Pricing par abhi sirf "Talk to team" dikhta hai. Prices admin se on kar sakte ho.
- Contact form ke Budget dropdown se saare $/₹ amounts hata diye (ab "To be discussed" / "Talk to team first")
- Naye pages: `/case-studies/`, `/blog/` (har item ka apna URL)
- `/admin` page: login karke case studies, blog, demos, pricing manage karo (Supabase)
- Navbar mein "Demos" link, footer mein "Case Studies" aur "Blog" links
- `sitemap.xml` mein `/case-studies/` aur `/blog/` jode
- `vercel.json` (naye pages ke liye rewrites)

Home page ka pre-render (SSR) system jaisa tha waisa hi hai, react-router use NAHI kiya gaya.

---

## Step 1: Packages install karo
```
npm install
```
Isse `@supabase/supabase-js` install hoga aur `package-lock.json` update hoga.
**`package-lock.json` ko bhi commit karna.**

## Step 2: Supabase project banao (free)
1. https://supabase.com par jao, sign up karo (GitHub se ho sakta hai).
2. **New project** dabao. Name: `codwebx`. Ek database password set karo aur kahin save kar lo.
   Region: **Mumbai (ap-south-1)** (ya jo sabse paas ho). Create karo, 1-2 minute wait karo.

## Step 3: Tables banao (SQL)
1. Left menu mein **SQL Editor** kholo, **New query**.
2. Repo ki file `supabase/schema.sql` kholo, **poora content copy karke paste karo**, **Run** dabao.
3. "Success" aana chahiye. Isse ye ban jayega: case_studies, blog_posts, demos, pricing_plans,
   site_settings, admins, aur image upload ke liye `media` storage bucket.

## Step 4: Admin user banao
1. Left menu: **Authentication** > **Users** > **Add user** > **Create new user**.
2. Apna email aur password daalo, **Auto Confirm User** ON rakho, Create karo.
3. Ab wapas **SQL Editor** mein ye query chalao (APNA wahi email daalo, spelling same):
```
insert into admins (email) values ('your-email@example.com');
```
Ye step zaroori hai. Iske bina login ho jayega par save/delete "permission denied" dega.

## Step 5: Keys copy karo
**Project Settings** (gear icon) > **API** (ya "API Keys"). Do cheezein chahiye:
- **Project URL** (`https://xxxxx.supabase.co`)
- **anon public** key (ya "publishable" key). Ye public key hai, frontend mein rakhna theek hai.

**`service_role` / secret key kabhi mat daalna.**

## Step 6: Keys project mein daalo
**Local ke liye:** `.env.example` ko copy karke `.env` naam do (root folder mein) aur values bharo:
```
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```
**Vercel ke liye:** Vercel > Project > Settings > **Environment Variables** mein same dono variables add karo
(Production, Preview, Development teeno), phir **Redeploy** karo. Redeploy zaroori hai, kyunki keys build ke time lagti hain.

## Step 7: Signup band karo (security)
Supabase > **Authentication** > Sign In / Providers (ya Settings) mein
**"Allow new users to sign up"** ko **OFF** kar do, taaki koi aur account na bana sake.
(Waise bhi sirf `admins` table wale email likh sakte hain.)

## Step 8: Chalao aur test karo
```
npm run dev
```
Browser mein `http://localhost:5173/admin` kholo, login karo.
Production par: `https://codwebx.in/admin`

---

## Admin panel kaise use karein
**Case studies / Blog:** Tab chuno > **Add new** > Title, summary, content (paragraphs ke beech ek khaali line), cover image upload karo
> **Published** tick karo > Save. Jab tak Published tick nahi hoga, wo site par nahi dikhega (Draft rahega).
Slug khaali chhodo to title se apne aap ban jata hai. URL banega: `/blog/<slug>/`.

**Demos:** Title, category (Cafe/Pharmacy...), description, live demo URL, screenshot, order number, Published.
Home page ke Demos section mein dikhenge.

**Pricing:** Plans add karo (name, price text, features, order). Phir **Show prices on the public site** switch use karo:
- OFF: visitors ko sirf "Talk to team" dikhta hai (abhi ye default hai)
- ON: published plans ke prices dikhte hain

**Images:** "Upload" se seedhe upload hota hai (Supabase storage), ya URL paste kar sakte ho.

---

## Zaroori baatein
- Case studies/blog pages browser mein load hote hain (client-rendered), isliye Google unhe static pages se thoda der se index kar sakta hai.
- Domain: Vercel > Domains mein `codwebx.in` ko primary rakho aur `www.codwebx.in` ko usi par redirect karo.
- Agar `/admin` par "Supabase is not set up" dikhe, to `.env` / Vercel variables check karo aur redeploy karo.
- Agar save par "row-level security" error aaye, to Step 4 ka `insert into admins` dobara check karo (email sahi hai?).
