# Data models (BioHub)

Schema reference for MongoDB-style documents: field names, types, and constraints.

---

## 1. User

| Field | Type | Notes |
|--------|------|--------|
| `_id` | ObjectId | Primary key |
| `email` | String | Required, unique, indexed |
| `password` | String | Required, stored hashed |
| `username` | String | Required, unique, indexed |
| `displayName` | String | Optional display name |
| `avatar` | String | URL |
| `bio` | String | Optional |
| `role` | String | Enum: `user`, `admin` — default `user` |
| `planId` | ObjectId | Ref: Plan |
| `status` | String | Enum: `active`, `suspended` — default `active` |
| `emailVerified` | Boolean | Default `false` |
| `lastLoginAt` | Date | Optional |
| `createdAt` | Date | |
| `updatedAt` | Date | |

---

## 2. Plan

| Field | Type | Notes |
|--------|------|--------|
| `_id` | ObjectId | Primary key |
| `name` | String | e.g. `free`, `pro`, `business` |
| `priceMonthly` | Number | |
| `priceYearly` | Number | |
| `features` | Object | See below |
| `isActive` | Boolean | |
| `createdAt` | Date | |
| `updatedAt` | Date | |

### Embedded: `features`

| Field | Type | Notes |
|--------|------|--------|
| `maxLinks` | Number | |
| `maxPages` | Number | |
| `customDomain` | Boolean | |
| `analyticsAccess` | Boolean | |
| `themesAccess` | String | Enum: `basic`, `premium` |

---

## 3. Subscription

| Field | Type | Notes |
|--------|------|--------|
| `_id` | ObjectId | Primary key |
| `userId` | ObjectId | Ref: User, indexed |
| `planId` | ObjectId | Ref: Plan |
| `status` | String | Enum: `active`, `cancelled`, `expired`, `trialing` |
| `billingCycle` | String | Enum: `monthly`, `yearly` |
| `startDate` | Date | |
| `endDate` | Date | |
| `autoRenew` | Boolean | |
| `paymentProvider` | String | |
| `externalSubscriptionId` | String | |
| `createdAt` | Date | |
| `updatedAt` | Date | |

---

## 4. BioPage

| Field | Type | Notes |
|--------|------|--------|
| `_id` | ObjectId | Primary key |
| `userId` | ObjectId | Ref: User, indexed |
| `title` | String | |
| `slug` | String | Unique, indexed |
| `customDomain` | String | Optional |
| `themeId` | ObjectId | Ref: Theme |
| `isPublished` | Boolean | Default `true` |
| `seo` | Object | See below |
| `createdAt` | Date | |
| `updatedAt` | Date | |

### Embedded: `seo`

| Field | Type | Notes |
|--------|------|--------|
| `metaTitle` | String | |
| `metaDescription` | String | |

---

## 5. Link

| Field | Type | Notes |
|--------|------|--------|
| `_id` | ObjectId | Primary key |
| `bioPageId` | ObjectId | Ref: BioPage, indexed |
| `type` | String | Enum: `link`, `social`, `email`, `phone`, `embed` |
| `title` | String | |
| `url` | String | |
| `icon` | String | |
| `position` | Number | Ordering, indexed |
| `isActive` | Boolean | Default `true` |
| `clickCount` | Number | Default `0` |
| `style` | Object | See below |
| `createdAt` | Date | |
| `updatedAt` | Date | |

### Embedded: `style`

| Field | Type | Notes |
|--------|------|--------|
| `color` | String | |
| `backgroundColor` | String | |
| `buttonStyle` | String | |

---

## 6. Theme

| Field | Type | Notes |
|--------|------|--------|
| `_id` | ObjectId | Primary key |
| `name` | String | |
| `type` | String | Enum: `free`, `premium` |
| `styles` | Object | See below |
| `previewImage` | String | |
| `isActive` | Boolean | |
| `createdAt` | Date | |
| `updatedAt` | Date | |

### Embedded: `styles`

| Field | Type | Notes |
|--------|------|--------|
| `background` | String | |
| `textColor` | String | |
| `fontFamily` | String | |
| `buttonStyle` | String | |

---

## 7. Media

| Field | Type | Notes |
|--------|------|--------|
| `_id` | ObjectId | Primary key |
| `userId` | ObjectId | Ref: User, indexed |
| `url` | String | |
| `type` | String | Enum: `image`, `video` |
| `size` | Number | |
| `metadata` | Object | Flexible |
| `createdAt` | Date | |

---

## 8. ClickEvent

| Field | Type | Notes |
|--------|------|--------|
| `_id` | ObjectId | Primary key |
| `linkId` | ObjectId | Ref: Link, indexed |
| `bioPageId` | ObjectId | Ref: BioPage, indexed |
| `userId` | ObjectId | Nullable (visitor may be anonymous) |
| `ipAddress` | String | |
| `country` | String | |
| `device` | String | Enum: `mobile`, `desktop`, `tablet` |
| `referrer` | String | |
| `createdAt` | Date | Indexed; TTL index optional |

---

## 9. PageView

| Field | Type | Notes |
|--------|------|--------|
| `_id` | ObjectId | Primary key |
| `bioPageId` | ObjectId | Ref: BioPage, indexed |
| `userId` | ObjectId | Nullable |
| `ipAddress` | String | |
| `country` | String | |
| `device` | String | |
| `referrer` | String | |
| `createdAt` | Date | Indexed; TTL index optional |

---

## 10. Payment

| Field | Type | Notes |
|--------|------|--------|
| `_id` | ObjectId | Primary key |
| `userId` | ObjectId | Ref: User |
| `subscriptionId` | ObjectId | Ref: Subscription |
| `amount` | Number | |
| `currency` | String | |
| `provider` | String | e.g. Stripe, MTN, Orange |
| `transactionId` | String | Indexed |
| `status` | String | Enum: `pending`, `success`, `failed` |
| `rawResponse` | Object | Provider payload |
| `createdAt` | Date | |

---

## 11. Notification

| Field | Type | Notes |
|--------|------|--------|
| `_id` | ObjectId | Primary key |
| `userId` | ObjectId | Ref: User, indexed |
| `type` | String | Enum: `billing`, `system`, `marketing` |
| `title` | String | |
| `message` | String | |
| `isRead` | Boolean | Default `false` |
| `createdAt` | Date | |

---

## 12. CustomDomain

| Field | Type | Notes |
|--------|------|--------|
| `_id` | ObjectId | Primary key |
| `userId` | ObjectId | Ref: User |
| `bioPageId` | ObjectId | Ref: BioPage |
| `domain` | String | Unique |
| `status` | String | Enum: `pending`, `verified`, `failed` |
| `dnsRecords` | Object | |
| `createdAt` | Date | |

---

## 13. Block (advanced / recommended)

| Field | Type | Notes |
|--------|------|--------|
| `_id` | ObjectId | Primary key |
| `bioPageId` | ObjectId | Ref: BioPage, indexed |
| `type` | String | Enum: `link`, `text`, `image`, `video`, `embed`, `divider` |
| `content` | Object | Flexible JSON |
| `position` | Number | |
| `isActive` | Boolean | |
| `createdAt` | Date | |
| `updatedAt` | Date | |

---

## 14. APIKey (optional)

| Field | Type | Notes |
|--------|------|--------|
| `_id` | ObjectId | Primary key |
| `userId` | ObjectId | Ref: User |
| `key` | String | Unique, indexed |
| `permissions` | Array of String | |
| `lastUsedAt` | Date | |
| `createdAt` | Date | |
