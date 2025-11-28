# Admin Panel - Complete Requirements & Implementation Checklist

## A. AUTHENTICATION & ROLES
- [x] Admin login page
- [ ] Google OAuth integration (allowed admin emails)
- [ ] 2FA enforcement (WebAuthn)
- [x] Role-based access control (Super Admin, Admin, Moderator, Analyst)
- [ ] Role verification on every API call
- [x] Security notice on all admin pages

## B. DASHBOARD (HOMEPAGE)
### System Overview
- [ ] Total users count
- [ ] New users (last 24h)
- [ ] DAU / MAU metrics
- [ ] Sessions by country
- [ ] Tool usage by category

### Revenue Overview
- [ ] Today's revenue
- [ ] Last 7 days revenue
- [ ] CPM / eCPM / CTR metrics
- [ ] CPA conversions count
- [ ] Affiliate conversions count
- [ ] Link shortener earnings
- [ ] Rewarded ads earnings

### Credits & Rewards
- [ ] Total credits earned (24h)
- [ ] Credits consumed (24h)
- [ ] Most popular rewards
- [ ] Abnormal credit spikes (fraud detection)

### Tool Performance
- [ ] Top performing tools
- [ ] Tools with errors
- [ ] Slow-loading tools
- [ ] Tools with most daily runs
- [ ] Tools with highest revenue per user

### Notifications
- [ ] New submissions pending
- [ ] CPA offer approvals needed
- [ ] Affiliate confirmations
- [ ] Security anomalies
- [ ] Rate-limit events

## C. TOOL MANAGEMENT PANEL
- [ ] Upload tool (ZIP → Auto Deploy)
- [ ] Tool metadata form (name, slug, description, category, tags, SEO)
- [ ] Edit existing tools (Monaco editor)
- [ ] Tool status controls (enable/disable, feature, category)
- [ ] Tool analytics (usage, success ratio, credits, load time, geo)

## D. USER MANAGEMENT PANEL
- [ ] User profile viewer (ID, email, name, credits, badges, wallpapers, games, streak, last activity, devices, social)
- [ ] User actions (block, unblock, grant/deduct credits, reset trial, grant unlimited access)
- [ ] Reward badges manually
- [ ] Issue wallpapers manually
- [ ] Credits ledger (all transactions with type, IP, device ID, suspicious flag)

## E. SUBMISSION & CONTRIBUTOR PANEL
- [ ] View all submissions (ID, user, slug, preview, status, date, actions)
- [ ] Detailed submission view (ZIP contents, HTML/JS/CSS preview, security scan, virus check, SEO analysis)
- [ ] Approve/Reject submissions
- [ ] Auto-deploy on approval
- [ ] Comment on submissions
- [ ] Award contributor rewards (badge, unlimited access, wallpaper, email)
- [ ] Contributor leaderboard (by tools submitted, quality, ratings)

## F. GAME MANAGEMENT PANEL
- [ ] Game library (list, upload, edit, lock/unlock)
- [ ] Game rewards config (min/max credits, fraud detection)
- [ ] Game analytics (plays/day, avg session, credits paid, top players, cheating patterns)

## G. BADGES & REWARDS PANEL
- [ ] Badge creator (name, description, icon SVG, rarity, reward, criteria JSON)
- [ ] User badges management (view, assign, remove)
- [ ] Reward system (wallpapers, stickers, premium items, game unlocks)

## H. AFFILIATE & CPA MANAGEMENT PANEL
- [ ] Add CPA offers (name, link, credits reward, verification callback)
- [ ] Show conversions & earnings
- [ ] Add affiliate products (name, link, verification, credit mapping)
- [ ] Offerwall editor (categories, enable/disable)

## I. SEO MANAGEMENT PANEL
- [ ] Manual metadata overrides (title, description, keywords, OG image, canonical, schema/JSON-LD)
- [ ] Auto SEO generator
- [ ] Keyword suggestions
- [ ] Outdated metadata warnings
- [ ] CTR insights & suggestions

## J. EMAIL & NOTIFICATIONS PANEL
- [ ] Email templates (reward, badge, submission approved, prize, weekly newsletter)
- [ ] Broadcast email sender
- [ ] Email segmentation (by streak, tool category, behavior)
- [ ] Open rate / click rate tracking

## K. SECURITY PANEL
- [ ] Active admin sessions viewer
- [ ] Invalidate session option
- [ ] IP allowlist management
- [ ] Block suspicious IP ranges
- [ ] Device fingerprint logs
- [ ] Access logs (who accessed what)
- [ ] Rate limit overview
- [ ] Database audit logs
- [ ] Error logs (Sentry integration)

## L. SETTINGS PANEL
- [ ] Global site settings (daily credits, trial rules, game rewards factor, seasonal text)
- [ ] Feature toggles (affiliates banner, subscriptions, premium tools)
- [ ] Brand settings (name, logo, footer text, social media links)
- [ ] Deployment settings (GitHub repo links, Vercel redeploy, preview builds)

## M. ANALYTICS PANEL (DEVELOPER + BUSINESS)
- [ ] Web analytics (pageviews, session duration, bounce rate, device/OS)
- [ ] Tool analytics (runs, credits consumed, error %, geo, most saved/shared)
- [ ] Monetization analytics (ad revenue, CPA, affiliate, games, shortener)
- [ ] Contributor analytics (submissions/day, approval ratio, popularity)

## ADDITIONAL REQUIREMENTS
1. **ShrinkMe API Key**: `Bearer<2edeb3595826b4f684d37ff2737c6c1b9f117afe>` (Plain Text)
2. **Vercel API Key**: `vck_4caMELxuuEL5wk9rRpFPhV8B6BkR0B1gbCpZgZsrkoPolozOkb3FZBGl`
3. **Ngrok API Key**: `ak_365qFOIJhPaUA3bPwREDPfB8m8b`
4. **GitHub Repo**: `https://github.com/mythings2811/nala.git`
5. **Client Site URL**: Configurable entry - when entered, auto-connects

---

## IMPLEMENTATION PHASES

### PHASE 1 (DONE)
- Admin login
- Dashboard with basic KPIs
- Navigation structure
- API keys management page
- GitHub & client URL configuration

### PHASE 2 (NEXT)
- Enhanced dashboard with all analytics
- Tool management (upload, edit, delete)
- User management
- Submissions & approval workflow

### PHASE 3
- Games management
- Badges & rewards
- Email & notifications

### PHASE 4
- Security & audit logs
- SEO management
- Affiliate & CPA management

### PHASE 5
- Analytics dashboard
- Settings panel
- Final polish & deployment
