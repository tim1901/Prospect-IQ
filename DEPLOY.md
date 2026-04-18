# Deploy to Netlify in 5 Minutes

## Step 1: Get Your API Key

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign in or create an account
3. Go to "API Keys" in the sidebar
4. Click "Create Key"
5. Copy the key somewhere safe (you'll need it in Step 3)

## Step 2: Push Code to GitHub

1. Create a new GitHub repository at [github.com/new](https://github.com/new)
   - Name: `problem-finder` (or whatever you want)
   - Make it **Public** (Netlify free tier works better with public repos)

2. In your terminal, from the project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Problem Finder v1"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/problem-finder.git
   git push -u origin main
   ```

## Step 3: Deploy to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Sign in (or create account with GitHub)
3. Click "New site from Git"
4. Select your GitHub repository (`problem-finder`)
5. Netlify auto-detects build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Functions directory**: `netlify/functions`
   - ✅ Leave all as-is
6. Click "Deploy site"

## Step 4: Add API Key

⚠️ **Important**: The deployment will fail until you add your API key.

1. On the Netlify dashboard, go to your site
2. Click "Site settings"
3. Go to "Build & deploy" → "Environment"
4. Click "Edit variables"
5. Add new variable:
   - **Key**: `ANTHROPIC_API_KEY`
   - **Value**: *Your API key from Step 1*
6. Click "Save"
7. Redeploy:
   - Go back to "Deploys" tab
   - Click "Trigger deploy" → "Deploy site"

## Step 5: Done! 🎉

Your site is now live at `https://[random-name].netlify.app`

To update the site, just push code to GitHub:
```bash
git add .
git commit -m "Update message"
git push
```

Netlify auto-deploys on every push.

---

## Troubleshooting

**"API key not found" error in browser?**
- Check that your Netlify environment variable is set correctly
- Redeploy after adding the key

**"Build failed" in Netlify?**
- Check build logs in Netlify dashboard
- Make sure `npm install` completed
- Try rebuilding

**Local dev works but deployed site doesn't?**
- Make sure you committed and pushed the latest code
- Check that `.env.local` is in `.gitignore` (don't commit secrets!)

---

Questions? Open an issue on GitHub.
