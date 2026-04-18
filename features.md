# Features (BioHub)

Feature map aligned to domain areas: what to build first (core), what depends on it (advanced / integrations), and business rules where they matter.

---

## 1. User — authentication and account management

### Core

- User registration (email + password)
- Login (JWT or session-based)
- Logout
- Email verification flow
- Password reset (token-based)
- Profile update (`displayName`, `avatar`, `bio`)
- Username management (unique slug handling)

### Advanced

- Account suspension (admin)
- Last login tracking
- Avatar upload (via Media)

---

## 2. Plan — SaaS feature control

### Core

- List available plans
- View plan details (features, pricing)

### Business logic

- Enforce limits:
  - `maxLinks`
  - `maxPages`
  - Premium themes
  - Analytics access

### Admin

- Create and update plans
- Activate and deactivate plans

---

## 3. Subscription — billing lifecycle

### Core

- Subscribe to a plan
- Upgrade and downgrade plan
- Cancel subscription
- Auto-renew handling

### System logic

- Trial period handling
- Expiry checks (cron or scheduled job)
- Plan switching proration (optional)

### Integrations

- External provider sync (Stripe, MTN, Orange, etc.)
- Webhook handling (payment confirmation)

---

## 4. BioPage — public profile system

### Core

- Create bio page
- Update page (title, SEO, theme)
- Publish and unpublish page
- Retrieve public page by slug

### Public experience

- Render full page: theme, links or blocks

### Advanced

- Custom domain binding
- SEO metadata injection

---

## 5. Link — core “link in bio” functionality

### Core

- Create, update, and delete link
- Reorder links (e.g. drag and drop mapped to `position`)
- Toggle active / inactive

### Behavior

- Redirect endpoint (record click, then redirect)
- Increment `clickCount`

### Advanced

- Link styling overrides
- Link types:
  - External URL
  - Email (`mailto`)
  - Phone (`tel`)
  - Embed

---

## 6. Theme — UI customization

### Core

- List available themes
- Apply theme to BioPage

### Business logic

- Restrict premium themes to paid plans

### Advanced

- Live preview (frontend-driven)
- Custom styling overrides (future)

---

## 7. Media — file management

### Core

- Upload media (image / video)
- Delete media
- List user media

### Usage

- Avatar
- Backgrounds
- Link thumbnails

### Advanced

- File size and type validation
- CDN integration (e.g. Cloudinary, S3)

---

## 8. ClickEvent — link analytics

### Core

- Track click on link (automatic)
- Store metadata: country, device, referrer

### Analytics

- Total clicks per link
- Clicks over time (daily / weekly)
- Top performing links

### Business logic

- Optional: analytics only for paid plans

---

## 9. PageView — page analytics

### Core

- Track page visits
- Store visitor metadata

### Analytics

- Total page views
- Unique visitors
- Traffic sources

---

## 10. Payment — transaction handling

### Core

- Create payment record
- Verify transaction
- Update payment status

### Integrations

- Mobile money (MTN, Orange, etc.)
- Stripe / card payments

### Security

- Validate `transactionId` with provider
- Store `rawResponse` for audit

---

## 11. Notification — user communication

### Core

- Create notification
- Mark as read
- List notifications

### Use cases

- Payment success / failure
- Subscription expiry
- System announcements

---

## 12. CustomDomain — premium feature

### Core

- Add custom domain
- Verify DNS configuration
- Attach domain to BioPage

### System logic

- Domain verification (TXT / CNAME check)
- SSL handling (via provider)

---

## 13. Block — advanced page builder (recommended upgrade)

### Core

- Create, update, and delete block
- Reorder blocks

### Supported types

- Link
- Text
- Image
- Video
- Embed (YouTube, etc.)
- Divider
