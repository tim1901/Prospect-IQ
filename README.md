# ProspectIQ

AI-powered company analysis tool to discover if companies need your services, before they know it.

## Features

- **Instant Company Analysis**: Input your service and a company name
- **Problem Detection**: Identifies specific problems the company likely faces
- **Fit Scoring**: Gets a 0-100 score on how well your service matches their needs
- **Competitor Alerts**: Warns if they're already using similar solutions
- **Personalized Outreach**: Generates customized cold outreach messages
- **Fast & Free**: Powered by Claude AI

## Quick Start (Local Development)

1. Clone or download this project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root with your Anthropic API key:
   ```
   ANTHROPIC_API_KEY=your_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open `http://localhost:5173` in your browser

## Deployment to Netlify

### Option 1: Direct Deploy (Easiest)

1. Push this folder to GitHub
2. Go to [netlify.com](https://netlify.com) and sign in
3. Click "New site from Git"
4. Select your repository
5. Build settings should auto-detect:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Add environment variable:
   - Go to "Site settings" → "Build & deploy" → "Environment"
   - Add: `ANTHROPIC_API_KEY` with your API key
7. Deploy!

### Option 2: Deploy via Netlify CLI

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. From the project folder:
   ```bash
   netlify deploy
   ```

3. Follow prompts to link your site

## How It Works

1. User enters their service (e.g., "I build AI agents for B2B SaaS")
2. User enters a company to analyze (e.g., "Notion")
3. Claude AI analyzes the company based on:
   - Known industry pain points
   - Company size and growth stage
   - Typical automation needs
   - Common problems in their sector
4. Returns:
   - Fit score (0-100)
   - Specific problems detected
   - Whether they're using competitors
   - Personalized outreach message

## Technology Stack

- **Frontend**: React + Vite
- **Backend**: Netlify Functions + Anthropic Claude API
- **Styling**: Pure CSS with responsive design

## Next Steps (V1.1)

- [ ] Batch upload (CSV analysis of multiple companies)
- [ ] Save analyses (user accounts/storage)
- [ ] Advanced signal detection (web scraping, LinkedIn, job posts)
- [ ] Integration with Airtable for lead tracking
- [ ] Export to PDF
- [ ] Dark mode

## Support

Built by Tim (Timileyin Ajuwon) - AI Agent Builder
