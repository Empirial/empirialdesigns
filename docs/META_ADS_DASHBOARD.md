# Building Your Own Meta Ads Dashboard (EmpirialDesigns)

This guide walks through building a page on your own website (e.g. `empirialdesigns.co.za/ads-dashboard`) that connects directly to the Meta Marketing API — showing campaigns, insights, and A/B test data, similar to what you see through Claude's Facebook Ads connector.

**Important clarification first:** You don't need to build an "MCP server" for this. MCP (Model Context Protocol) is specifically the format AI assistants like Claude use to call tools — it's the wrong layer for a website. What you actually want is a standard **OAuth integration with the Meta Marketing API**, which any web app can do directly. This guide covers that.

---

## 1. Prerequisites

- A Meta Business Manager account (you already have this — `empirial_designs`, business ID `804928821621286`)
- Admin access to the **Empirial Designs** ad account (`917972447158861`)
- A registered app at [developers.facebook.com](https://developers.facebook.com)
- A backend you control (Node.js/Express, Python/Flask, PHP, etc.) — you cannot do this safely from frontend JavaScript alone (see Security section)

---

## 2. Register a Meta App

1. Go to **developers.facebook.com** → **My Apps** → **Create App**
2. Choose **Business** as the app type
3. Link it to your `empirial_designs` Business Manager account
4. Add the **Marketing API** product to the app
5. Note your **App ID** and **App Secret** (keep the secret server-side only, never in frontend code)

---

## 3. Set Up OAuth

### Permissions (scopes) you'll need
- `ads_read` — view campaigns, ad sets, ads, insights
- `ads_management` — create/pause/edit campaigns (only if you want write access, not just viewing)
- `business_management` — access business-owned ad accounts

### Two ways to authenticate

**Option A — User Access Token (simplest to start)**
- Standard OAuth redirect flow: user clicks "Connect," logs into Facebook, grants permissions, you get a short-lived token
- Exchange the short-lived token for a **long-lived token** (60 days) via the `/oauth/access_token` endpoint
- You'll need to refresh this periodically — good for a personal dashboard, not ideal for something client-facing

**Option B — System User Token (recommended for a permanent dashboard)**
- In Business Manager → Business Settings → System Users, create a System User
- Assign it access to the Empirial Designs ad account
- Generate a **long-lived System User token** — these can be set to never expire
- This is the standard approach for server-to-server integrations that need to run unattended

### OAuth flow (Option A, for reference)
```
1. Redirect user to:
   https://www.facebook.com/v21.0/dialog/oauth?
     client_id={app-id}
     &redirect_uri={your-redirect-url}
     &scope=ads_read,ads_management,business_management

2. Facebook redirects back with a `code` parameter

3. Your server exchanges the code for an access token:
   GET https://graph.facebook.com/v21.0/oauth/access_token?
     client_id={app-id}
     &redirect_uri={your-redirect-url}
     &client_secret={app-secret}
     &code={code}

4. Exchange the short-lived token for a long-lived one:
   GET https://graph.facebook.com/v21.0/oauth/access_token?
     grant_type=fb_exchange_token
     &client_id={app-id}
     &client_secret={app-secret}
     &fb_exchange_token={short-lived-token}
```

Store the resulting token **server-side only** — in a database or secrets manager, never sent to the browser.

---

## 4. Key Marketing API Endpoints

Once you have a token, your backend calls these (base URL: `https://graph.facebook.com/v21.0/`):

| Data you want | Endpoint |
|---|---|
| List campaigns | `GET /act_{ad_account_id}/campaigns?fields=id,name,status,objective` |
| List ad sets | `GET /act_{ad_account_id}/adsets?fields=id,name,status,daily_budget` |
| List ads | `GET /act_{ad_account_id}/ads?fields=id,name,status,creative` |
| Performance insights | `GET /act_{ad_account_id}/insights?fields=impressions,clicks,spend,ctr,cpc,cpm&date_preset=last_7d` |
| A/B (split) tests | `GET /act_{ad_account_id}/ad_studies` |
| Account activity log | `GET /act_{ad_account_id}/activities` |

Your `ad_account_id` for Empirial Designs is `917972447158861`.

---

## 5. Building the Dashboard Page

Recommended architecture:
1. **Backend route** (e.g. `/api/ads/campaigns`) that calls the Graph API server-side using your stored token, and returns JSON to your frontend
2. **Frontend page** on empirialdesigns.co.za that fetches from your own backend route (never calls Meta directly from the browser)
3. Cache responses for a few minutes (Marketing API has rate limits) rather than hitting the API on every page load

Basic Node/Express example:
```javascript
app.get('/api/ads/campaigns', async (req, res) => {
  const response = await fetch(
    `https://graph.facebook.com/v21.0/act_917972447158861/campaigns?fields=id,name,status,objective&access_token=${process.env.META_ACCESS_TOKEN}`
  );
  const data = await response.json();
  res.json(data);
});
```

Then your frontend page fetches `/api/ads/campaigns` and renders it.

> **This repo's fit:** the backend layer is Firebase Cloud Functions (`functions/`). Add an HTTPS function (or an `functions/integrations/meta-ads.js` module) that holds the token via `functions.config()` / environment secret, and expose `/api/ads/*`. The dashboard page itself belongs in the staff portal (`src/staff/`, TanStack Router) behind the existing admin auth — a new route like `src/staff/routes/admin.ads.tsx`.

---

## 6. Security Checklist

- ⚠️ **Never** put your App Secret or access token in frontend/client-side code — anyone viewing page source could steal it and control your ad account
- Store tokens in environment variables or a secrets manager, not in your codebase/git history
- If this dashboard is only for you, put it behind login/auth on your own site
- Use HTTPS everywhere (required by Meta anyway)
- Rotate/regenerate tokens if you ever suspect exposure

---

## 7. Testing It Works

1. Test the campaigns endpoint first — it's read-only and low-risk
2. Confirm you see your real campaign names/statuses matching what's in Ads Manager
3. Move on to insights, then A/B test data
4. Only add write capability (`ads_management` scope, POST requests) once read access is solid and you're confident in your auth handling

---

## Reference

- Meta Marketing API docs: https://developers.facebook.com/docs/marketing-api
- Graph API Explorer (good for testing calls before writing code): https://developers.facebook.com/tools/explorer
- Ad Studies (A/B tests) API reference: https://developers.facebook.com/docs/marketing-api/reference/ad-study
