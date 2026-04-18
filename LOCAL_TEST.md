# Test Problem Finder Locally (5 min)

Before deploying to Netlify, test locally to make sure everything works.

---

## Prerequisites

- Node.js installed (v16+)
- Your Anthropic API key ready
- Terminal/Command line access

---

## Step 1: Install Dependencies

From inside the `problem-finder` folder:

```bash
npm install
```

This installs React, Vite, and Claude SDK. Should take 1-2 minutes.

---

## Step 2: Create .env.local

In the root folder (`problem-finder/`), create a file named `.env.local`:

**Windows (Command Prompt):**
```
copy .env.example .env.local
```

**macOS/Linux:**
```
cp .env.example .env.local
```

Now open `.env.local` in a text editor and paste your API key:

```
ANTHROPIC_API_KEY=sk-ant-v0-YOUR_ACTUAL_KEY_HERE
```

Save the file.

---

## Step 3: Start Dev Server

```bash
npm run dev
```

You should see:
```
  VITE v4.4.0  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

---

## Step 4: Open in Browser

Click the link or go to: **http://localhost:5173**

You should see:
- "Problem Finder" heading
- "Discover if companies need your services" subtitle
- Input form with three fields

---

## Step 5: Test the Tool

Fill in the form:

**Service**: "I build AI agents for B2B SaaS companies to automate customer support"

**Company**: "Notion"

**Industry**: "SaaS" (optional)

Click **"Analyze Company"**

---

## Step 6: Wait for Results

You should see:
1. Loading spinner with "Analyzing company signals..."
2. After 5-10 seconds: Results card appears with:
   - Fit score (0-100) in a circle
   - Problems detected (list of 2-3 problems)
   - Competitor alert (if applicable)
   - Suggested outreach message

---

## Success Indicators ✅

- [ ] Dev server starts without errors
- [ ] Page loads at localhost:5173
- [ ] Form appears with all fields
- [ ] Can click "Analyze Company" button
- [ ] Results appear after ~10 seconds
- [ ] Fit score is between 0-100
- [ ] Problems list shows 2+ items
- [ ] Copy button works

---

## Common Issues

### "Port 5173 is already in use"
Another app is using that port. Either:
- Close the other app
- Or run: `npm run dev -- --port 3000`

### "API key not found"
- Check `.env.local` exists in root folder
- Check you pasted the API key correctly
- Make sure there are no extra spaces

### "Cannot find module '@anthropic-ai/sdk'"
- Run `npm install` again
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again

### "Results don't appear"
- Check browser console (F12) for errors
- Make sure API key is valid
- Try again in a few seconds (API might be busy)

---

## Test Different Companies

Once it's working, try:

**Slack**
```
Service: I build AI agents for B2B SaaS
Company: Slack
```

**Airtable**
```
Service: I help companies automate workflows with AI
Company: Airtable
```

**Stripe**
```
Service: I build custom automation solutions
Company: Stripe
```

---

## Stop Dev Server

Press `Ctrl+C` in the terminal to stop the server.

---

## Ready for Production?

If everything works locally:
1. ✅ Delete `.env.local` (never push to GitHub!)
2. ✅ Commit code to GitHub
3. ✅ Deploy to Netlify (follow DEPLOY_TODAY.md)
4. ✅ Add API key to Netlify environment variables
5. ✅ Test live site

---

## Troubleshooting Script

If you're stuck, try this:

```bash
# 1. Delete everything and start fresh
rm -rf node_modules package-lock.json

# 2. Reinstall
npm install

# 3. Make sure .env.local has API key
cat .env.local

# 4. Start dev server
npm run dev

# 5. Open browser to localhost:5173
```

---

**Tests passing? Time to deploy!** 🚀

Follow DEPLOY_TODAY.md next.
