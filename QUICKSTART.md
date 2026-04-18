# 🚀 Problem Finder - Deploy Today Checklist

## Prerequisites (5 min)
- [ ] GitHub account (free at github.com)
- [ ] Netlify account (free at netlify.com, sign in with GitHub)
- [ ] Anthropic API key (free at console.anthropic.com)

## Step-by-Step Deployment (20 min total)

### Phase 1: Local Setup (5 min)
```bash
# 1. Navigate to the project folder
cd problem-finder

# 2. Install dependencies
npm install

# 3. Create .env.local with your Anthropic API key
echo "ANTHROPIC_API_KEY=your_actual_api_key_here" > .env.local

# 4. Test locally (optional, skip if you want to go straight to deploy)
npm run dev
# Visit http://localhost:5173 and test it out
# Press Ctrl+C to stop the dev server
```

### Phase 2: Push to GitHub (5 min)
```bash
# 1. Initialize git repo
git init

# 2. Add all files
git add .

# 3. Commit
git commit -m "Initial commit - Problem Finder v1"

# 4. Create new repo at https://github.com/new
# Name it "problem-finder", keep it PUBLIC, don't add README

# 5. Connect and push
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/problem-finder.git
git push -u origin main
```

### Phase 3: Deploy to Netlify (10 min)
1. Go to https://netlify.com
2. Click "New site from Git"
3. Select your GitHub account, then `problem-finder` repo
4. Build settings auto-detect:
   - Build command: `npm run build` ✅
   - Publish directory: `dist` ✅
   - Functions directory: `netlify/functions` ✅
5. Click "Deploy site" (it will fail — this is normal)
6. Wait for build to complete
7. Go to "Site settings" → "Build & deploy" → "Environment"
8. Click "Edit variables"
9. Add: 
   - Key: `ANTHROPIC_API_KEY`
   - Value: *paste your API key*
10. Click "Save"
11. Go to "Deploys" tab
12. Click "Trigger deploy" → "Deploy site"
13. Wait ~1-2 min for build
14. **Done!** Your site is now live at `https://[random-name].netlify.app`

## Testing the Live Site

1. Copy your live URL from Netlify
2. Try these test inputs:
   - Service: "I build AI agents for B2B SaaS companies"
   - Company: "Notion"
   - (Leave industry blank)
3. Click "Analyze Company"
4. Wait 5-10 seconds for results

## If Something Breaks

**Error: "API key not found"**
- Go back to Netlify → Site settings → Environment
- Double-check your API key is saved
- Redeploy

**Error: "Build failed"**
- Check Netlify deploy logs
- Make sure all files were pushed to GitHub
- Try manually rebuilding

**The site loads but analysis doesn't work**
- Open browser DevTools (F12)
- Check Console tab for error messages
- Share the error here

## What's Next After Deployment

1. **Test the tool** - Try 5-10 companies you're interested in
2. **Customize it** - Edit `netlify/functions/analyze.js` to tweak the analysis
3. **Promote it** - Share on LinkedIn: "I built an AI tool that analyzes if companies need your services. Here are the results for [company]"
4. **Scale it** - Once it's working, you can:
   - Add batch upload (CSV)
   - Save results to Airtable
   - Create a landing page
   - Add user accounts

## Useful Links

- Netlify Dashboard: https://app.netlify.com
- GitHub: https://github.com
- Anthropic API Keys: https://console.anthropic.com/api_keys
- Problem Finder Repo: Your GitHub repo URL (save this!)

---

**Estimated time: 25 min from now to live site**

Questions? Check the README.md or DEPLOY.md files.

Good luck! 🚀
