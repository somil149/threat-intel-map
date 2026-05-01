# API Integration Guide

To use real threat data, you need API keys from threat intelligence services.

## Required API Keys

### 1. AbuseIPDB (Recommended)
- **Sign up**: https://www.abuseipdb.com/
- **Free tier**: 1,000 requests/day
- **Get API key**: Dashboard → API → Create Key
- **Update in script.js**: Replace `YOUR_ABUSEIPDB_API_KEY`

### 2. VirusTotal
- **Sign up**: https://www.virustotal.com/
- **Free tier**: 500 requests/day, 4 requests/minute
- **Get API key**: Profile → API Key
- **Update in script.js**: Replace `YOUR_VIRUSTOTAL_API_KEY`

### 3. AlienVault OTX
- **Sign up**: https://otx.alienvault.com/
- **Free tier**: Unlimited public data
- **Get API key**: Profile → API Keys
- **Update in script.js**: Replace `YOUR_ALIENVAULT_API_KEY`

## How to Add API Keys

1. **Get your API keys** from the services above
2. **Edit `script.js`** and replace placeholder keys:
   ```javascript
   // Line ~30-40 in script.js
   const APIS = {
       abuseipdb: {
           headers: { 'Key': 'YOUR_REAL_API_KEY_HERE' }
       },
       virustotal: {
           headers: { 'x-apikey': 'YOUR_REAL_API_KEY_HERE' }
       }
   };
   ```

3. **Test the integration** by refreshing the page

## Security Notes

**Never commit API keys to GitHub!** For production:

1. **Use environment variables**:
   ```javascript
   const apiKey = process.env.ABUSEIPDB_API_KEY;
   ```

2. **Use GitHub Secrets** (for GitHub Pages):
   - Add secrets in repo Settings → Secrets and variables → Actions
   - Use in GitHub Actions workflow

3. **Use a backend proxy**:
   - Create a serverless function (AWS Lambda, Vercel, Netlify)
   - Store keys server-side
   - Frontend calls your proxy

## Testing Without API Keys

The app includes fallback mock data. If API calls fail, it automatically uses sample threats.

## Next Steps

1. Get AbuseIPDB API key (easiest to start)
2. Test with real data
3. Add more APIs (VirusTotal, AlienVault)
4. Implement caching to reduce API calls
5. Add user authentication for personalized dashboards