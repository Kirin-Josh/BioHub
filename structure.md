src/
│
├── app/                              # Next.js App Router (delivery layer)
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   ├── forgot-password/page.tsx
│   │   └── verify-email/page.tsx
│   │
│   ├── dashboard/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── links/page.tsx
│   │   ├── appearance/page.tsx
│   │   ├── analytics/page.tsx
│   │   ├── billing/page.tsx
│   │   └── settings/page.tsx
│   │
│   ├── [slug]/page.tsx               # Public Bio Page
│   │
│   ├── api/                          # Route Handlers (thin controllers)
│   │   ├── auth/
│   │   │   ├── login/route.ts
│   │   │   ├── register/route.ts
│   │   │   ├── logout/route.ts
│   │   │   ├── verify-email/route.ts
│   │   │   └── reset-password/route.ts
│   │   │
│   │   ├── users/route.ts
│   │   ├── bio-pages/route.ts
│   │   ├── links/route.ts
│   │   ├── themes/route.ts
│   │   ├── media/route.ts
│   │   ├── subscriptions/route.ts
│   │   ├── payments/route.ts
│   │   ├── analytics/
│   │   │   ├── clicks/route.ts
│   │   │   └── views/route.ts
│   │   └── domains/route.ts
│   │
│   ├── layout.tsx
│   └── page.tsx
│
├── modules/                          # Feature-based clean architecture
│
│   ├── user/
│   │   ├── domain/
│   │   │   ├── entities/User.ts
│   │   │   └── repositories/UserRepository.ts
│   │   │
│   │   ├── application/
│   │   │   ├── use-cases/
│   │   │   │   ├── registerUser.ts
│   │   │   │   ├── loginUser.ts
│   │   │   │   ├── updateProfile.ts
│   │   │   │   └── verifyEmail.ts
│   │   │   └── dto/
│   │   │
│   │   ├── infrastructure/
│   │   │   ├── models/UserModel.ts
│   │   │   └── repositories/UserRepositoryImpl.ts
│   │   │
│   │   └── presentation/
│   │       └── user.controller.ts
│
│   ├── plan/
│   │   ├── domain/
│   │   ├── application/
│   │   ├── infrastructure/
│   │   └── presentation/
│
│   ├── subscription/
│   │   ├── domain/
│   │   ├── application/
│   │   │   ├── use-cases/
│   │   │   │   ├── subscribe.ts
│   │   │   │   ├── cancelSubscription.ts
│   │   │   │   └── changePlan.ts
│   │   ├── infrastructure/
│   │   └── presentation/
│
│   ├── bio-page/
│   │   ├── domain/
│   │   │   ├── entities/BioPage.ts
│   │   │   └── repositories/BioPageRepository.ts
│   │   │
│   │   ├── application/
│   │   │   ├── use-cases/
│   │   │   │   ├── createBioPage.ts
│   │   │   │   ├── updateBioPage.ts
│   │   │   │   ├── getBioPageBySlug.ts
│   │   │   │   └── publishBioPage.ts
│   │   │
│   │   ├── infrastructure/
│   │   │   ├── models/BioPageModel.ts
│   │   │   └── repositories/BioPageRepositoryImpl.ts
│   │   │
│   │   └── presentation/
│   │       └── bioPage.controller.ts
│
│   ├── link/
│   │   ├── domain/
│   │   │   ├── entities/Link.ts
│   │   │   └── repositories/LinkRepository.ts
│   │   │
│   │   ├── application/
│   │   │   ├── use-cases/
│   │   │   │   ├── createLink.ts
│   │   │   │   ├── updateLink.ts
│   │   │   │   ├── deleteLink.ts
│   │   │   │   ├── reorderLinks.ts
│   │   │   │   └── trackClick.ts
│   │   │
│   │   ├── infrastructure/
│   │   │   ├── models/LinkModel.ts
│   │   │   └── repositories/LinkRepositoryImpl.ts
│   │   │
│   │   └── presentation/
│   │       └── link.controller.ts
│
│   ├── theme/
│   │   ├── domain/
│   │   ├── application/
│   │   ├── infrastructure/
│   │   └── presentation/
│
│   ├── media/
│   │   ├── domain/
│   │   ├── application/
│   │   │   ├── use-cases/
│   │   │   │   ├── uploadMedia.ts
│   │   │   │   └── deleteMedia.ts
│   │   ├── infrastructure/
│   │   └── presentation/
│
│   ├── analytics/
│   │   ├── domain/
│   │   │   ├── entities/ClickEvent.ts
│   │   │   ├── entities/PageView.ts
│   │   │   └── repositories/
│   │   │
│   │   ├── application/
│   │   │   ├── use-cases/
│   │   │   │   ├── trackClick.ts
│   │   │   │   ├── trackPageView.ts
│   │   │   │   └── getAnalytics.ts
│   │   ├── infrastructure/
│   │   └── presentation/
│
│   ├── payment/
│   │   ├── domain/
│   │   ├── application/
│   │   │   ├── use-cases/
│   │   │   │   ├── createPayment.ts
│   │   │   │   ├── verifyPayment.ts
│   │   │   │   └── handleWebhook.ts
│   │   ├── infrastructure/
│   │   └── presentation/
│
│   ├── notification/
│   │   ├── domain/
│   │   ├── application/
│   │   ├── infrastructure/
│   │   └── presentation/
│
│   ├── domain/                       # CustomDomain module
│   │   ├── domain/
│   │   ├── application/
│   │   │   ├── use-cases/
│   │   │   │   ├── addDomain.ts
│   │   │   │   └── verifyDomain.ts
│   │   ├── infrastructure/
│   │   └── presentation/
│
│   ├── block/
│   │   ├── domain/
│   │   ├── application/
│   │   │   ├── use-cases/
│   │   │   │   ├── createBlock.ts
│   │   │   │   ├── updateBlock.ts
│   │   │   │   └── reorderBlocks.ts
│   │   ├── infrastructure/
│   │   └── presentation/
│
├── shared/                           # Cross-cutting utilities
│   ├── database/
│   │   └── mongodb.ts
│   │
│   ├── middleware/
│   │   ├── auth.ts
│   │   ├── rateLimiter.ts
│   │   └── planGuard.ts
│   │
│   ├── utils/
│   │   ├── slugify.ts
│   │   ├── validators.ts
│   │   └── helpers.ts
│   │
│   ├── constants/
│   │   └── index.ts
│   │
│   └── types/
│       └── global.ts
│
├── infrastructure/                   # External integrations
│   ├── payment/
│   │   ├── stripe.ts
│   │   ├── mtn.ts
│   │   └── orange.ts
│   │
│   ├── storage/
│   │   ├── cloudinary.ts
│   │   └── s3.ts
│   │
│   ├── email/
│   │   └── mailer.ts
│   │
│   └── analytics/
│       └── tracker.ts
│
├── components/                       # UI (shadcn + custom)
│   ├── ui/                           # shadcn components
│   ├── shared/
│   ├── dashboard/
│   └── bio/
│
├── styles/
│   └── globals.css
│
├── jobs/                             # background jobs / cron
│   ├── subscriptionExpiry.job.ts
│   └── analyticsCleanup.job.ts
│
├── config/
│   ├── env.ts
│   └── index.ts
│
└── lib/                              # lightweight helpers (Next-specific)
    ├── auth.ts
    └── api.ts