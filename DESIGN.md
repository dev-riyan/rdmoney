# Design Brief: RDMoney Pro

## Intent
Premium, privacy-first personal finance app requiring trust, clarity, and precision in dark mode.

## Tone
**Premium minimalism** — Stripe/Linear aesthetic. Clean lines, high contrast, accessible typography. No gradients or frivolous decoration. Financial-grade sophistication.

## Differentiation
**"Money Status" visual metaphor** — Budget progress bars animate color: green (safe) → yellow (warning) → red (critical) as users approach spending limits. This is the core emotional signal.

## Palette

| Token | Light | Dark | Purpose |
|-------|-------|------|---------|
| Primary | `0.38 0.15 142` (Indigo) | `0.65 0.2 142` | Trust, authoritative, CTAs |
| Success | `0.65 0.23 142` (Chart-1 Emerald) | `0.7 0.22 142` | Budget safe, income |
| Warning | `0.55 0.2 43` (Chart-2 Amber) | `0.65 0.21 43` | Budget approaching limit |
| Destructive | `0.55 0.22 25` (Red) | `0.62 0.19 25` | Over-budget, delete actions |
| Muted | `0.92 0.01 0` | `0.24 0.01 0` | Secondary UI, disabled |

Chart palette: Indigo, Amber, Gold, Violet, Red for category distinction.

## Typography
- **Display** (`General Sans`): Strong, confident, modern. Headlines, wallet balances, summary totals.
- **Body** (`DM Sans`): Neutral, fast-reading. Transaction lists, labels, descriptions.
- **Mono** (`JetBrains Mono`): Precision numerics. Account numbers, amounts, timestamps.

## Elevation & Depth
- **Base**: `bg-background` (dark: `0.11 0 0`)
- **Card Layer**: `bg-card shadow-card` (lifted subtly, `0 1px 3px`)
- **Popover/Modal**: `bg-popover shadow-elevated` (prominent, `0 4px 12px`)
- **Sidebar**: `bg-sidebar` with persistent visibility; uses distinct neutral tone.

## Structural Zones

| Zone | Treatment | Purpose |
|------|-----------|---------|
| Header | `border-b border-border` on card background | App title, dark mode toggle, settings |
| Sidebar | `bg-sidebar` with vertical nav; active item: `bg-sidebar-primary` | Main navigation (Dashboard, Analytics, Wallets, Settings) |
| Content | `bg-background` with card grid | Primary transaction list, wallet summaries |
| Charts | Interactive pie/bar; legend below | Analytics view with Day/Week/Month/Year filters |
| Footer | `border-t border-border` on muted; currency symbol display | Branding, currency info |

## Spacing & Rhythm
- **Padding**: 16px (cards), 24px (sections), 32px (page margins)
- **Gap**: 12px (component group), 20px (section group)
- **Dense info**: 8px (transaction rows), 4px (icon-text pair)

## Component Patterns
- **Buttons**: Primary (indigo bg, white text), Secondary (muted bg, dark text), Danger (red bg, white text)
- **Inputs**: Neutral border with 4px radius; focus ring in primary color
- **Cards**: 8px radius, subtle shadow, muted border on hover
- **Progress Bars**: Filled animation (`progress-fill` 0.5s ease-out), dynamic color (green/yellow/red)
- **Badges**: Small, category-colored, 12px radius (half-pill)

## Motion
- **Transitions**: All interactive elements use `transition-smooth` (0.3s cubic-bezier)
- **Progress Fill**: `animate-progress-fill` on budget bars (0.5s ease-out, fills from 0% to limit%)
- **Focus**: Subtle ring in primary color (`ring ring-offset-1`)
- **No bounces, glows, or playful easing** — motion is purposeful and fast (<200ms)

## Constraints
- Dark mode default; light mode available but secondary
- Numbers always tabular (fixed-width) for alignment
- Max 5 chart colors per category
- All text contrast ≥ AA+ (dark bg: L≥0.6 for small, L≥0.55 for large)

## Signature Detail
**Budget progress bars**: The visual engine of the app. Smooth fill animation from green (0–70% budget) → yellow (70–95%) → red (95%+). Reinforces privacy-first mindset: your money, your rules, your alerts.

---
**Delivered tokens:** OKLCH palette in `index.css`, responsive shadow hierarchy in `tailwind.config.js`, progress animation keyframes, font-face declarations for General Sans, DM Sans, JetBrains Mono.
