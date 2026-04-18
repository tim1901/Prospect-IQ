# 🚀 Deploy Problem Finder TODAY - Exact Steps

## Timeline: 30 minutes from start to live site

---

## PHASE 1: Prepare Your API Key (5 min)

### Step 1: Get Anthropic API Key
1. Go to https://console.anthropic.com/api_keys
2. Sign in (or create account if needed)
3. Click **"Create Key"**
4. Copy the key to a safe place (you'll need it in Phase 3)
   - It looks like: `sk-ant-v0-...`
5. **DO NOT** share this key or commit it to GitHub

---

## PHASE 2: Push Code to GitHub (10 min)

### Step 2: Create GitHub Repository
1. Go to https://github.com/new
2. Fill in:
   - **Repository name**: `problem-finder`
   - **Description**: "AI tool to find companies that need my services"
   - **Public or Private**: **PUBLIC** (important for Netlify free tier)
   - **Initialize with README**: ❌ (uncheck - we have our own)
3. Click **"Create repository"**
4. You'll see a page with a command like:
   ```
   git remote add origin https://github.com/YOUR_USERNAME/problem-finder.git
   ```

### Step 3: Download the Project Files
You have two options:

**Option A: If you have the files locally**
```bash
cd problem-finder
```

**Option B: If you need to download**
1. Ask for the zipped project files
2. Extract them to a folder called `problem-finder`
3. Open terminal in that folder

### Step 4: Initialize Git & Push to GitHub
From inside the `problem-finder` folder:

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Problem Finder v1"

# Create main branch
git branch -M main

# Add remote (copy the URL from your GitHub repo page)
git remote add origin https://github.com/YOUR_USERNAME/problem-finder.git

# Push to GitHub
git push -u origin main
```

**Wait for it to complete** — you should see files appear on your GitHub repo page.

---

## PHASE 3: Deploy to Netlify (15 min)

### Step 5: Connect Netlify to GitHub
1. Go to https://netlify.com
2. Click **"Sign up"** or **"Sign in"**
3. Choose **"Sign in with GitHub"** (easiest)
4. Authorize Netlify to access your GitHub account

### Step 6: Create New Site from Git
1. On Netlify dashboard, click **"New site from Git"**
2. Choose **"GitHub"**
3. Search for `problem-finder` repo
4. Click to select it

### Step 7: Configure Build Settings
You should see a screen with build settings. Check these:
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Functions directory**: `netlify/functions`

✅ All should be auto-filled correctly. If not, edit them to match above.

Click **"Deploy site"**

⚠️ **The first deploy will FAIL** — this is normal. We haven't added the API key yet.

### Step 8: Add API Key to Netlify
1. Wait for deploy to finish (you'll see a failed build)
2. Go to **"Site settings"** (in the top menu)
3. Click **"Build & deploy"** in the left sidebar
4. Click **"Environment"**
5. Click **"Edit variables"** or **"Add environment variable"**
6. Add a new variable:
   - **Key**: `ANTHROPIC_API_KEY`
   - **Value**: *Paste your API key from Phase 1, Step 4*
7. Click **"Save"**

### Step 9: Trigger New Deploy
1. Go back to **"Deploys"** tab
2. Click **"Trigger deploy"** → **"Deploy site"**
3. **Wait 2-3 minutes** while it builds

You'll see:
```
✓ Building...
✓ Installing dependencies
✓ Running build
✓ Deployed!
```

---

## PHASE 4: Test Your Live Site (5 min)

### Step 10: Find Your Live URL
1. On the Netlify dashboard, find the line that says:
   ```
   Site is live at: https://[random-name].netlify.app
   ```
2. Click the link OR copy the URL
3. Your site is now **LIVE!** 🎉

### Step 11: Test the Tool
1. Fill in the form:
   - **Service**: "I build AI agents for B2B SaaS companies"
   - **Company**: "Notion"
   - **Industry**: (leave blank)
2. Click **"Analyze Company"**
3. Wait 5-10 seconds for results
4. You should see:
   - Fit score (0-100)
   - Problems detected
   - Competitor alerts
   - Personalized outreach message

### Step 12: Try More Companies
Test with a few more to see how it works:
- Slack
- Stripe
- Airtable
- HubSpot

---

## ✅ YOU'RE DONE!

Your site is live and working. Share the URL:
- Post on LinkedIn
- Send to friends
- Test with real companies you want to reach out to

---

## 🐛 If Something Goes Wrong

### "Build failed" error
- Check Netlify build logs (click "Deploy" to see logs)
- Look for error messages
- Common issue: API key not set (go to Phase 3, Step 8 again)

### "API key not found" error in the browser
- Double-check your API key is saved in Netlify
- Trigger a new deploy (Phase 3, Step 9)

### "Cannot find module" error
- Make sure all files were pushed to GitHub
- Run `git status` to check
- Push any missing files with `git add .` and `git push`

### Analysis takes forever or times out
- Claude API might be busy
- Try again in a few seconds
- Check your API key is valid at console.anthropic.com

---

## 📝 After Deployment

### Update & Improve
To make changes:
1. Edit files locally
2. Run `git add .`
3. Run `git commit -m "Your change description"`
4. Run `git push`
5. **Netlify auto-deploys** — your site updates in ~30 seconds

### Customize the Analysis
To change what the tool analyzes:
- Edit `netlify/functions/analyze.js`
- Update the `analysisPrompt` to focus on different problems
- Push changes and they auto-deploy

### Add More Features (V1.1)
- Batch upload (CSV)
- Save results
- Export to PDF
- Web scraping for signals

---

## 🎯 Your Next Steps

1. **Test extensively** — try 10+ companies
2. **Share on LinkedIn** — "Built an AI tool that analyzes if companies need my services"
3. **Use it yourself** — find 5 companies that actually need AI automation
4. **Iterate** — based on feedback, improve the analysis

---

## 📞 Need Help?

- Check the README.md for overview
- Check QUICKSTART.md for quick reference
- GitHub has lots of Netlify + React + Claude tutorials
- Netlify support: https://support.netlify.com

---

**You've got this!** Your site is live in 30 min. Go! 🚀
