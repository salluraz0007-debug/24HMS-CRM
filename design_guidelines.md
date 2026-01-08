# 24 Hours Maid Services - Design Guidelines

## Design Approach
**System Selected**: Material Design with professional service platform patterns (LinkedIn/Upwork-inspired)
**Rationale**: Trust-building through clear information hierarchy, structured data displays, and professional credibility signals. Focus on utility and efficiency for matching clients with workers.

## Typography System
- **Headings**: Inter or Poppins (weights: 600, 700)
  - H1: text-4xl to text-5xl
  - H2: text-3xl 
  - H3: text-2xl
  - H4: text-xl
- **Body**: Inter or Open Sans (weights: 400, 500)
  - Base: text-base
  - Small: text-sm
  - Tiny: text-xs
- **Emphasis**: Semibold (600) for CTAs, Medium (500) for labels

## Layout & Spacing System
**Spacing Primitives**: Use Tailwind units of 3, 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 to py-24 (desktop), py-12 (mobile)
- Component gaps: gap-6 to gap-8
- Card padding: p-6 to p-8
- Container: max-w-7xl with px-4 to px-6

## Core Pages & Layouts

### 1. Landing Page (Marketing)
**Hero Section** (h-[600px]):
- Full-width background image: Professional maid in modern home setting, warm and inviting
- Centered content overlay with blurred-background button container
- H1 headline + subheadline + dual CTA (primary + secondary)
- Trust indicators below fold: "500+ Verified Workers • 10,000+ Happy Clients • Available 24/7"

**Content Flow** (6 sections):
1. **Services Grid** (3 columns, lg:grid-cols-3): Service cards with icons, titles, descriptions
2. **How It Works** (4 steps, horizontal timeline on desktop, vertical on mobile)
3. **Featured Workers** (4 profiles, grid-cols-2 lg:grid-cols-4): Photo, name, rating, specialties
4. **Client Testimonials** (2 columns, md:grid-cols-2): Photo + quote + name/location
5. **Trust & Safety** (split layout): Left side list of features, right side verification badge showcase
6. **CTA Section**: Background image with blurred-background button, contact info sidebar

### 2. Worker Directory
**Filter Sidebar** (w-64, sticky):
- Search input
- Dropdown filters: Location, Services, Availability, Rating, Price Range
- Clear filters button

**Results Grid** (grid-cols-1 md:grid-cols-2 lg:grid-cols-3, gap-6):
- Worker cards (aspect-square photo top, content p-6):
  - Profile photo with verification badge overlay
  - Name + rating (stars) + review count
  - Specialties (tag chips)
  - Hourly rate
  - Availability indicator
  - "View Profile" + "Request Interview" buttons

**Pagination**: Bottom center

### 3. Worker Profile Page
**Hero Card** (full-width, split layout):
- Left: Large profile photo (aspect-[4/5])
- Right: Name, verification badges, rating/reviews, hourly rate, availability calendar, contact CTAs

**Tabbed Content** (mt-8):
- About (rich text bio, max-w-3xl)
- Services & Pricing (table layout)
- Reviews (card list with ratings, dates, verified badge)
- Video Interviews (grid of video thumbnails with play overlays)
- Portfolio (masonry grid of work photos)

### 4. Client Requirements Portal
**Form Layout** (max-w-4xl, centered):
- Multi-step wizard (progress bar top)
- Steps: Service Type → Details → Schedule → Budget → Review
- Each step: Large icons, clear labels, generous spacing (gap-8)
- Side panel (sticky): Requirement summary card updating in real-time

### 5. Video Interview System
**Interface Layout**:
- Video player (16:9 aspect ratio, max-w-4xl)
- Below player: Worker info card (flex layout, items-center)
- Right sidebar (w-80): Interview questions list, notes textarea, rating system
- Action buttons: Schedule Live Interview, Download Recording, Share

### 6. Admin Dashboard
**Header**: Stats cards (grid-cols-4, gap-4):
- Total Workers, Active Clients, Pending Requests, Revenue (icon + number + trend indicator)

**Main Content** (grid-cols-3 gap-6):
- Left 2 columns: Data tables with tabs (Workers, Clients, Bookings, Payments)
  - Table: Sticky header, alternating row treatment, action buttons per row
- Right 1 column: Activity feed + quick actions panel

**Navigation**: Persistent left sidebar (w-64) with icons + labels

## Component Library

**Cards**: Rounded corners (rounded-lg), shadow (shadow-md on hover: shadow-lg), padding (p-6)

**Buttons**:
- Primary: Rounded-lg, px-6 py-3, font-semibold
- Secondary: Border, same padding
- Icon buttons: w-10 h-10, rounded-full

**Form Inputs**:
- Height: h-12
- Padding: px-4
- Border: border-2, rounded-lg
- Labels: text-sm, font-medium, mb-2

**Badges**: px-3 py-1, rounded-full, text-xs, font-medium

**Ratings**: Star icons with numerical score, review count in parentheses

## Images Strategy

**Required Images**:
1. **Hero**: High-quality photo of professional maid in modern, clean home (living room or kitchen), bright natural lighting
2. **Services Grid**: Icon-based (cleaning supplies, calendar, shield for trust)
3. **Worker Profiles**: Professional headshots, square format
4. **CTA Sections**: Blurred home interior backgrounds
5. **Testimonials**: Client headshots, circular crop
6. **Portfolio**: Before/after cleaning photos, various room types

**Image Treatment**: All images use object-cover, defined aspect ratios, rounded corners (rounded-lg for cards, rounded-full for profiles)

## Trust & Credibility Elements
- Verification badges (checkmark icons) on all worker profiles
- Star ratings prominently displayed
- Review counts visible
- "Background Checked" labels
- Insurance/bonding indicators
- Response time metrics
- Completion rate statistics

## Navigation
**Main Header**: Sticky top, backdrop-blur, items-center justify-between
- Logo left
- Nav links center (Services, Find Workers, How It Works, For Workers)
- Login/Signup buttons right

**Mobile**: Hamburger menu, slide-in drawer

**Footer** (4 columns):
- Company info, Services, Support, Legal + Newsletter signup form