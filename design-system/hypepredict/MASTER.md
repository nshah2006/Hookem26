# Design System Master File — HypePredict

> **LOGIC:** When building a specific page, first check `design-system/hypepredict/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** HypePredict
**Stack:** React Native + Expo + NativeWind (TailwindCSS)
**Style:** Dark Mode · Y2K Energy · Gen Z Betting App
**Category:** Entertainment × Social × Fintech
**Generated:** 2026-04-18

---

## Brand Identity

HypePredict is a prediction markets app targeting Gen Z users betting on viral internet trends —
creators, meme coins, TikTok drama, music, and chaos. The visual language must feel:
- **Energetic but legible** — loud in personality, clean in execution
- **Dark-native** — this is a dark-only app; never use light backgrounds
- **Vibrant accents** — violet (#7C3AED) primary, cyan (#22D3EE) data/links

---

## Global Color Palette

| Token | Hex | NativeWind Class | Usage |
|-------|-----|------------------|-------|
| Background | `#09090B` | `bg-bg` | Screen base |
| Card surface | `#141419` | `bg-card` | Inputs, cards, chips |
| Muted text | `#A1A1AA` | `text-muted` | Secondary labels, placeholders |
| Primary accent | `#7C3AED` | `bg-accent` / `text-accent` | CTAs, selected states, focus rings |
| Secondary accent | `#22D3EE` | `text-accent2` | Links, data values, CTAs (secondary) |
| Success | `#10B981` | `text-emerald-400` | Positive states, wallet ready |
| Danger | `#F43F5E` | `text-rose-400` | Errors, negative states |
| Warning | `#F59E0B` | `text-amber-400` | Streak alerts |
| Positive P&L | `#22C55E` | `text-green-400` | Gains |
| Negative P&L | `#FB7185` | `text-rose-300` | Losses |
| Divider | `#27272A` | `bg-zinc-800` | Horizontal rules, separators |
| Subtle overlay | `rgba(124,58,237,0.2)` | `bg-violet-600/20` | Feature card backgrounds |

### Gradient Recipes

| Name | Colors | Usage |
|------|--------|-------|
| Primary CTA | `[#7C3AED, #5B21B6]` | accent GradientButton |
| Muted CTA | `[#27272A, #3F3F46]` | muted GradientButton |
| Accent glow overlay | `violet-600/30` | Icon backing circles |

---

## Typography

System fonts only (no custom fonts loaded). Use font-weight to create hierarchy.

| Role | Class | Weight | Size |
|------|-------|--------|------|
| Display / Hero | `font-black text-5xl` | 900 | 48pt |
| Screen title | `font-bold text-2xl` | 700 | 24pt |
| Section header | `font-semibold text-lg` | 600 | 18pt |
| Card title | `font-bold text-xl` | 700 | 20pt |
| Body | `text-base` | 400 | 16pt |
| Label | `font-medium text-sm` | 500 | 14pt |
| Caption / helper | `text-xs` | 400 | 12pt |

**Color pairings:**
- Primary text: `text-white`
- Secondary text: `text-zinc-400` (replaces text-zinc-300 for better accessibility)
- Muted: `text-zinc-500`
- Error: `text-rose-400`

---

## Spacing System (4pt grid)

| Token | Value | Usage |
|-------|-------|-------|
| `gap-1` | 4pt | Icon inner padding |
| `gap-1.5` | 6pt | Label-to-input gap |
| `gap-2` | 8pt | Chip gaps, dense lists |
| `gap-3` | 12pt | Button stacks |
| `gap-4` | 16pt | Form field groups |
| `gap-6` | 24pt | Section separators |
| `px-4` | 16pt | Standard horizontal padding |
| `py-4` | 16pt | Touch-safe input/button height |
| `p-5` | 20pt | Card internal padding |
| `p-6` | 24pt | Icon backing circle |
| `pb-6` | 24pt | Bottom safe zone |

---

## Component Specs

### GradientButton
- **Height:** min `py-4` (≥48dp touch target)
- **Border radius:** `rounded-2xl`
- **Label:** `font-semibold text-white text-center`
- **States:** opacity 0.6 + disabled when `loading={true}`
- **Tones:** `accent` (violet gradient) | `muted` (zinc gradient)

### TextInput (Auth forms)
- **Height:** `py-4` inner padding (≥44pt)
- **Background:** `bg-card`
- **Border radius:** `rounded-2xl`
- **Focus border:** `border border-violet-500`
- **Default border:** `border border-transparent`
- **Label:** `text-sm font-medium text-zinc-400` above the input
- **Placeholder color:** `#52525B`
- **Error text:** `text-xs text-rose-400` below the input

### CategoryChip
- **Selected:** `bg-accent` (violet)
- **Unselected:** `bg-card`
- **Border radius:** `rounded-full`
- **Text:** `text-xs font-semibold text-white`
- **Touch target:** `px-3 py-2` minimum

### Cards (onboarding / feature)
- **Background:** `bg-violet-600/20`
- **Border radius:** `rounded-3xl`
- **Padding:** `p-5`
- **Layout:** `flex-row items-center gap-4`
- **Icon backing:** `rounded-2xl bg-violet-600/30 p-3`
- **Icon size:** 24pt, color `#A78BFA`

### Icon Circles (success / notifications)
- **Backing:** `rounded-full p-6`
- **Success:** `bg-emerald-500/20` + Ionicons `checkmark-circle-outline` size=56 color=`#10B981`
- **Notifications:** `bg-violet-600/20` + Ionicons `notifications-outline` size=48 color=`#A78BFA`

---

## Animation Tokens

| Token | Value | Usage |
|-------|-------|-------|
| Entrance stagger base | `FadeInDown.delay(0).duration(400)` | First element |
| Stagger increment | +60–80ms per item | Subsequent elements |
| Max stagger | 4 items × 60ms = 240ms total | Lists/cards |
| Micro-interaction | 150–200ms | Press feedback |

---

## Anti-Patterns (Never Do)

- ❌ Emoji as structural icons — use `@expo/vector-icons` Ionicons
- ❌ `text-zinc-300` as secondary text — use `text-zinc-400` (better contrast)
- ❌ `py-3` on inputs/buttons — use `py-4` for ≥44pt touch targets
- ❌ Placeholder-only inputs — always add a visible label above
- ❌ Generic error messages ("Check your credentials") — be field-specific
- ❌ Missing `keyboardType` / `textContentType` on auth inputs
- ❌ No loading state on async form submit
- ❌ Hardcoded hex in component classes — use token classes
- ❌ Minimalist all-white / light design

---

## Pre-Delivery Checklist

### Visual Quality
- [ ] No emojis as icons (use Ionicons from @expo/vector-icons)
- [ ] All icons from Ionicons family, consistent outline style
- [ ] Pressed-state visuals stable (no layout shift)
- [ ] Semantic color tokens used (no ad-hoc hex in JSX)

### Interaction
- [ ] All buttons have `py-4` minimum (≥44pt touch target)
- [ ] Loading state on async actions (disable button, show indicator)
- [ ] Haptic feedback on primary submissions
- [ ] Focus state visible on inputs (violet border)
- [ ] Password toggle on password fields

### Forms
- [ ] Visible label above every input
- [ ] Field-specific error messages below each field
- [ ] Correct `keyboardType` / `textContentType` / `autoCapitalize`
- [ ] `accessibilityLabel` on all inputs and icon buttons

### Layout
- [ ] Safe areas respected (pb-6 minimum at bottom)
- [ ] `showsVerticalScrollIndicator={false}` on ScrollViews
- [ ] Stagger animations on list/card entrances
