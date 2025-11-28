# ToolHub - Free Tools Platform with Rewards

A comprehensive free tools platform featuring 100+ utilities, gamification with credit rewards, user leaderboards, and contributor programs.

## Features

### For Users
- **100+ Free Tools** - Image resizing, color conversion, JSON formatting, and more
- **Earn Credits** - Watch ads, play games, complete offers, and refer friends
- **Unlimited Rewards** - No caps on earned credits
- **Trial System** - 1st trial free, 2nd costs 5 credits, then 10 credits each
- **Redeem Rewards** - Wallpapers, stickers, premium access, and badges
- **Leaderboards** - Compete globally and earn special badges
- **Contributor Program** - Submit your own tools and earn exclusive rewards

### For Admin
- **Secure Admin Panel** - Separate domain with 2FA and audit logs
- **Tool Management** - Upload, edit, and manage tools
- **Submission Review** - Approve/reject user-submitted tools
- **User Management** - View, grant/deduct credits, block users
- **Badge System** - Create and manage reward badges
- **Analytics** - Revenue, user metrics, and usage trends
- **Audit Logs** - Complete action history for compliance

## Project Structure

\`\`\`
app/
├── page.tsx                 # Landing page
├── tools/
│   ├── page.tsx            # Tools directory
│   └── [slug]/
│       └── page.tsx        # Individual tool pages
├── auth/
│   ├── signup/page.tsx
│   └── login/page.tsx
├── profile/
│   ├── layout.tsx          # Dashboard sidebar
│   ├── page.tsx            # User profile
│   ├── earn/page.tsx       # Earn credits dashboard
│   ├── games/page.tsx      # Mini games
│   ├── rewards/page.tsx    # Reward redemption
│   ├── leaderboard/page.tsx
│   └── settings/page.tsx
├── submit-tool/page.tsx    # Tool submission form
├── guide/page.tsx          # User guide
├── admin/
│   ├── page.tsx            # Admin dashboard
│   ├── tools/page.tsx      # Tool management
│   ├── submissions/page.tsx # Review submissions
│   ├── users/page.tsx      # User management
│   ├── analytics/page.tsx  # Analytics
│   └── audit/page.tsx      # Audit logs
├── api/
│   ├── auth/
│   │   ├── signup/route.ts
│   │   └── signin/route.ts
│   ├── credits/
│   │   ├── balance/route.ts
│   │   └── consume/route.ts
│   ├── rewards/grant/route.ts
│   └── shorten/route.ts
└── globals.css             # Theme & design tokens

scripts/
└── 001_init_schema.sql     # Database migrations

lib/
├── auth.ts                 # Authentication helpers
├── db.ts                   # Database types & queries
└── utils.ts                # Utility functions
\`\`\`

## Getting Started

### Prerequisites
- Node.js 18+
- npm or pnpm
- Supabase account (optional, for production)

### Installation

1. Clone and install:
\`\`\`bash
npm install
\`\`\`

2. Set up environment variables in `.env.local`:
\`\`\`env
# In production, use Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Third-party integrations
SHRINKME_TOKEN=your_shrinkme_token
ADSENSE_PUBLISHER_ID=your_adsense_id
\`\`\`

3. Run database migrations (production only):
\`\`\`bash
# Run scripts/001_init_schema.sql in your Supabase dashboard
\`\`\`

4. Start development server:
\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create account
- `POST /api/auth/signin` - Login

### Credits
- `GET /api/credits/balance` - Get user balance
- `POST /api/credits/consume` - Consume credits for tool use
- `POST /api/rewards/grant` - Grant reward credits

### Utilities
- `POST /api/shorten` - Create short URL for sharing

## Database Schema

See `scripts/001_init_schema.sql` for the complete schema including:
- `users` - User accounts
- `credit_balances` - Current balances
- `credit_transactions` - Ledger of all transactions
- `badges` - Badge definitions
- `user_badges` - User badge ownership
- `submissions` - User-submitted tools
- `games` - Mini-game catalog
- `tool_metadata` - Tool information
- `short_links` - Share link tracking
- `admin_audit_logs` - Admin action history

## Credits System

### Free Daily Grant
Users receive 50 free credits daily.

### Earning Methods
- Watch Ads: 8-9 credits
- Mini Games: 2-10 credits
- Offers (CPA): 12+ credits
- Trial Completions: 25 credits
- Affiliate Purchases: 40 credits
- Referrals: 10 credits per friend

### Trial Policy
- 1st trial on any tool: FREE
- 2nd trial on same tool: 5 credits
- Subsequent: 10 credits each

### No Caps
Earned credits have no daily or monthly limits. Anti-fraud measures prevent abuse.

## Security

- **Admin Separation** - Admin panel on separate domain
- **2FA Required** - Two-factor authentication for admin
- **Audit Logs** - All admin actions logged immutably
- **Rate Limiting** - Prevent abuse and fraud
- **Encryption** - Secrets stored in environment variables
- **HTTPS Only** - All traffic encrypted
- **CSRF Protection** - CSRF tokens on all state-changing endpoints

## Monetization

- **Display Ads** - AdSense placement on tool pages
- **Rewarded Ads** - Users earn credits for watching ads
- **CPA Offers** - Offerwall integration for user sign-ups
- **Affiliate Links** - Commission on referred purchases
- **Link Shortener** - Monetized short links on shares
- **Premium Subscriptions** (coming soon)

## Deployment

### On Vercel

1. Connect your GitHub repository
2. Add environment variables in Vercel settings
3. Deploy button deploys public site automatically
4. Admin deployed to separate Vercel project

\`\`\`bash
npm run build
npm run start
\`\`\`

## Contributing

To add new tools:
1. Create tool in `/public/tools/<slug>/`
2. Include `index.html` as entry point
3. Submit via `/submit-tool` page
4. Admin approves and deploys

## Support

- User Guide: `/guide`
- FAQ: `/guide#faq`
- Contact: support@example.com

## License

MIT
