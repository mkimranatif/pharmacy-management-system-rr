# Deployment Guide - Pharmacy Management System

## Pre-Deployment Checklist

### Security
- [ ] Change JWT_SECRET in production environment
- [ ] Update demo credentials (admin@pharmacy.local, pharmacist@pharmacy.local)
- [ ] Implement bcrypt password hashing
- [ ] Enable HTTPS
- [ ] Set up database backups
- [ ] Configure CORS properly
- [ ] Add rate limiting to auth endpoints
- [ ] Implement CSRF protection

### Database
- [ ] Run migration script (01-init-schema.sql)
- [ ] Create production database
- [ ] Set up database backups
- [ ] Test connection strings
- [ ] Verify indexes are created

### Environment Variables
Set these in your deployment platform:

```
DATABASE_URL=postgresql://user:password@host:5432/pharmacy_db
JWT_SECRET=<generate-strong-random-string>
NODE_ENV=production
```

## Deployment to Vercel

### 1. Push Code to GitHub

```bash
git add .
git commit -m "Pharmacy Management System MVP"
git push origin main
```

### 2. Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Select the project

### 3. Add Environment Variables

In Vercel dashboard:
1. Go to Settings → Environment Variables
2. Add:
   - `DATABASE_URL` - Your PostgreSQL connection string
   - `JWT_SECRET` - Generate with: `openssl rand -hex 32`
   - `NODE_ENV` - Set to `production`

### 4. Deploy

1. Click "Deploy"
2. Wait for build to complete
3. Test all features on production URL

## Deployment to Self-Hosted (VPS)

### Prerequisites
- Node.js 18+
- PostgreSQL 12+
- Nginx or Apache

### 1. SSH into Server

```bash
ssh user@your-server.com
```

### 2. Clone Repository

```bash
cd /var/www
git clone https://github.com/yourname/pharmacy-management.git
cd pharmacy-management
```

### 3. Install Dependencies

```bash
npm install
npm run build
```

### 4. Set Up Environment Variables

```bash
cat > .env.production << EOF
DATABASE_URL=postgresql://user:password@localhost:5432/pharmacy
JWT_SECRET=$(openssl rand -hex 32)
NODE_ENV=production
EOF
```

### 5. Run Database Migration

```bash
# Connect to PostgreSQL
psql -U postgres -d pharmacy < scripts/01-init-schema.sql
```

### 6. Configure Nginx

```nginx
server {
    listen 80;
    server_name pharmacy.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 7. Use PM2 for Process Management

```bash
npm install -g pm2

# Start the app
pm2 start npm --name "pharmacy" -- start

# Save PM2 config
pm2 save

# Set PM2 to start on reboot
pm2 startup
```

### 8. Set Up SSL with Let's Encrypt

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d pharmacy.yourdomain.com
```

## Database Setup

### PostgreSQL Connection

For Vercel, use Neon or another PostgreSQL hosting:

1. Create database on hosting platform
2. Run migration script via dashboard or CLI
3. Update DATABASE_URL in environment variables

### Local Development

```bash
# Install PostgreSQL
brew install postgresql  # macOS
# or
sudo apt-get install postgresql  # Ubuntu

# Create database
createdb pharmacy

# Run migrations
psql pharmacy < scripts/01-init-schema.sql

# Update .env.local
DATABASE_URL=postgresql://localhost:5432/pharmacy
```

## Testing Deployment

### 1. Test Login

```bash
curl -X POST https://your-domain.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@pharmacy.local",
    "password": "password"
  }'
```

### 2. Test Medicines API

```bash
curl https://your-domain.com/api/medicines
```

### 3. Manual Testing

1. Open https://your-domain.com
2. Login with demo credentials
3. Test inventory management
4. Process a test sale
5. Check sales reports

## Monitoring & Maintenance

### Health Checks

```bash
# Set up automated health checks
curl -X GET https://your-domain.com/api/auth/me
```

### Logs

**Vercel:** Dashboard → Logs tab
**Self-hosted:** `pm2 logs`

### Database Backups

```bash
# Daily backup script
pg_dump pharmacy > /backups/pharmacy-$(date +%Y%m%d).sql
```

## Troubleshooting

### Database Connection Error
- Verify DATABASE_URL format
- Check database is running
- Verify credentials
- Check firewall rules

### JWT Token Error
- Regenerate JWT_SECRET
- Clear browser cookies
- Re-login with fresh token

### Performance Issues
- Check database indexes
- Monitor API response times
- Scale database if needed
- Use caching where appropriate

## Post-Deployment

### Update Demo Data

Replace mock data in API routes with real database queries:

```typescript
// Replace mockUsers with:
const user = await db.query('SELECT * FROM users WHERE id = $1', [userId])
```

### Enable Features

1. Connect real payment processor (Stripe)
2. Set up email notifications
3. Configure backup system
4. Enable analytics

### Monitor & Optimize

1. Set up error tracking (Sentry)
2. Monitor performance (New Relic, DataDog)
3. Set up alerts for critical issues
4. Regular security audits

---

**Need Help?** Contact your development team or refer to Next.js, PostgreSQL, and Vercel documentation.
