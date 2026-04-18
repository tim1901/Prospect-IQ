# 🚀 ProspectIQ - Deploy NOW (30 Minutes)

**DO NOT READ ANYTHING ELSE. JUST FOLLOW THESE STEPS.**

---

## ⏱️ ESTIMATED TIME: 30 MINUTES

---

## STEP 1: Get Your API Key (2 min)

1. Go to: https://console.anthropic.com/api_keys
2. Sign in (or create account)
3. Click **"Create Key"**
4. **COPY the key** (looks like: `sk-ant-v0-...`)
5. **SAVE IT SOMEWHERE** — you'll need it in Step 6

---

## STEP 2: Create GitHub Repository (3 min)

1. Go to: https://github.com/new
2. Fill in:
   - **Repository name**: `prospect-iq`
   - **Public** (important for Netlify free)
   - **DO NOT** check "Add README"
3. Click **"Create repository"**
4. You'll see a page with commands. **COPY THIS LINE**:
   ```
   https://github.com/YOUR_USERNAME/prospect-iq.git
   ```

---

## STEP 3: Push Code to GitHub (5 min)

Open your terminal and run these commands ONE BY ONE:

```bash
# 1. Go to your project folder
cd prospect-iq

# 2. Initialize git
git init

# 3. Add all files
git add .

# 4. Commit
git commit -m "Initial commit - ProspectIQ v1"

# 5. Create main branch
git branch -M main

# 6. Add remote (PASTE the URL from Step 2)
git remote add origin https://github.com/YOUR_USERNAME/prospect-iq.git

# 7. Push to GitHub
git push -u origin main
```

**Wait for it to finish.** You should see files appear on your GitHub repo page.

---

## STEP 4: Deploy to Netlify (15 min)

### 4a. Sign Up for Netlify
1. Go to: https://netlify.com
2. Click **"Sign up"**
3. Choose **"Sign up with GitHub"**
4. Authorize Netlify to access your GitHub

### 4b. Create New Site
1. On Netlify dashboard, click **"New site from Git"**
2. Choose **"GitHub"**
3. Search for `prospect-iq`
4. Click to select it

### 4c. Configure Build
You should see a screen with build settings. **LEAVE EVERYTHING AS-IS:**
- Build command: `npm run build` ✅
- Publish directory: `dist` ✅
- Functions directory: `netlify/functions` ✅

Click **"Deploy site"**

⚠️ **The build will FAIL. This is normal.** Wait for it to finish.

### 4d. Add API Key to Netlify
1. Go to **"Site settings"** (in top menu)
2. Click **"Build & deploy"** (left sidebar)
3. Click **"Environment"**
4. Click **"Add environment variable"** or **"Edit variables"**
5. Add:
   - **Key**: `ANTHROPIC_API_KEY`
   - **Value**: *Paste your API key from Step 1*
6. Click **"Save"**

### 4e. Redeploy
1. Go to **"Deploys"** tab
2. Click **"Trigger deploy"** → **"Deploy site"**
3. **WAIT 2-3 MINUTES** for build to complete

You'll see:
```
✓ Building
✓ Deploying
✓ Your site is live!
```

---

## STEP 5: Test Your Live Site (5 min)

1. On Netlify dashboard, look for:
   ```
   Site is live at: https://[random-name].netlify.app
   ```

2. **Click the link** to open your site

3. You should see:
   - **ProspectIQ** as the title
   - Input form with 3 fields

4. **Test it**:
   - Service: `I build AI agents for B2B SaaS companies`
   - Company: `Notion`
   - Industry: (leave blank)
   - Click **"Analyze Company"**

5. **Wait 5-10 seconds** for results

6. You should see:
   - Fit score (0-100)
   - Problems detected
   - Outreach message

---

## ✅ YOU'RE DONE!

Your site is now **LIVE** and **WORKING**.

---

## 🎉 What You Have

- ✅ Live URL: `https://[random-name].netlify.app`
- ✅ Working AI analysis
- ✅ Beautiful UI
- ✅ Personalized outreach messages
- ✅ Ready to use for prospecting

---

## 📝 Share It

**Post on LinkedIn:**
```
Just built ProspectIQ - an AI tool that analyzes which companies 
need my services. Built with Claude AI + React + Netlify.

Check it out: [YOUR_LIVE_URL]

Analyzed: Notion, Slack, Stripe... what company should I analyze next?
```

---

## 🔧 Make Updates (Later)

To update the site:
```bash
# Edit files locally
# Then:
git add .
git commit -m "Update message"
git push

# Netlify auto-deploys in ~30 seconds
```

---

## 🐛 If Something Goes Wrong

### "Build failed"
- Check Netlify build logs
- Usually missing API key (go back to Step 4d)

### "API key not found" error
- Go back to Step 4d
- Make sure API key is saved
- Redeploy

### "Nothing happens when I click Analyze"
- Check browser console (F12)
- Make sure API key is in Netlify
- Try again

---

## ⏱️ DONE IN 30 MINUTES

- Step 1: 2 min
- Step 2: 3 min
- Step 3: 5 min
- Step 4: 15 min
- Step 5: 5 min
- **TOTAL: 30 min**

---

**You did it! ProspectIQ is live! 🚀**
