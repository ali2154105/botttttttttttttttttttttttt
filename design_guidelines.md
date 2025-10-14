# Discord Game Role Bot - Design Guidelines

## Design Approach

**Framework**: Material Design with Discord's visual language integration
- Discord-native aesthetic with custom branded elements
- Emphasis on clarity, immediate feedback, and gamified interactions
- Arabic-first typography with RTL support

## Core Design Elements

### A. Color Palette

**Discord Integration Colors:**
- Primary: 88 79% 58% (Discord Blurple #5865F2)
- Success: 142 71% 45% (Vibrant Green for confirmations)
- Warning: 38 92% 50% (Amber for alerts)
- Error: 0 84% 60% (Red for errors)

**Dark Mode (Discord Native):**
- Background: 223 7% 20% (Discord Dark #36393f)
- Surface: 225 6% 13% (Discord Darker #2f3136)
- Text Primary: 0 0% 100% (Pure White)
- Text Secondary: 215 9% 72% (Discord Gray #b9bbbe)

### B. Typography

**Primary Font**: Cairo (Google Fonts) - Excellent Arabic support with modern geometric design
**Secondary Font**: Inter (Google Fonts) - For Latin text and UI elements

**Hierarchy:**
- Embed Titles: 700 weight, 1.25rem (20px)
- Descriptions: 400 weight, 0.875rem (14px)
- Button/Menu Labels: 600 weight, 0.875rem (14px)
- Success Messages: 500 weight, 0.9375rem (15px)

### C. Discord Embed Design

**Embed Structure:**
- **Color Bar**: Use primary Discord Blurple (#5865F2)
- **Title**: Clear hierarchy with game controller emoji 🎮
- **Description**: Concise Arabic text with fire emoji 🔥 for emphasis
- **Image**: Full-width gaming themed banner (16:9 ratio preferred)
- **Footer**: Optional server branding or timestamp

**Select Menu Design:**
- **Placeholder**: Engaging call-to-action with emoji
- **Options**: Game emoji + name (e.g., "🛸 Among Us")
- **Max Options Visible**: 10 options (single page, no pagination)

### D. Messaging & Interaction Patterns

**Response Types:**

1. **Success Messages** (✅):
   - Format: `✅ تمت إضافة رتبة **[Game Name]** إليك!`
   - Ephemeral: Yes (only visible to user)
   - Color: Success green

2. **Error Messages** (❌):
   - Format: `❌ حدث خطأ: [error description]`
   - Ephemeral: Yes
   - Color: Error red

3. **Warning Messages** (⚠️):
   - Format: `⚠️ لم أجد رتبة باسم **[Role Name]**`
   - Ephemeral: Yes
   - Color: Warning amber

**Emoji Strategy:**
- Use game-specific emojis consistently (🛸 🔫 ⚔️ 🏹 ⛏️ etc.)
- Status indicators: ✅ ❌ ⚠️ 🔥
- Categories: 🎮 for gaming, 🌐 for server status

### E. Layout System (Future Web Dashboard)

**Spacing Units**: Tailwind - primarily use 4, 6, 8, 12, 16 units
- Component padding: p-6 to p-8
- Section spacing: space-y-8 to space-y-12
- Card gaps: gap-6

**Container Strategy:**
- Max width: max-w-7xl for dashboard content
- Responsive grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

### F. Component Library

**Discord Embed Components:**
- Game selection card with image
- Interactive select dropdown (Discord native)
- Ephemeral response messages
- Role assignment confirmations

**Future Web Dashboard Components:**
- Bot status indicator (online/offline)
- Command usage statistics cards
- Server list with role configuration
- Game role management table
- Configuration forms (bot token, server ID)

### G. Images

**Required Images:**
1. **Game Selection Banner**: 
   - Current: Gaming controller/setup image
   - Specifications: 1200x675px (16:9), vibrant gaming aesthetic
   - Placement: Embedded in Discord message as attachment
   - Style: Modern, energetic gaming theme with purple/blue tones

**Future Dashboard Images:**
2. **Bot Avatar/Logo**: Circular icon, 512x512px, gaming theme
3. **Empty State Illustrations**: SVG icons for no-data states
4. **Game Icons**: Individual game logos (use official Discord emojis or CDN-hosted icons)

## Arabic Language Considerations

**RTL Text Flow:**
- All embed descriptions and messages flow right-to-left
- Emojis placed at start of Arabic text (right side)
- Numbers maintain left-to-right orientation

**Font Rendering:**
- Cairo font provides excellent Arabic glyph rendering
- Maintain consistent weight hierarchy (400/500/600/700)
- Line height: 1.6 for Arabic readability

## Accessibility

**Discord-Native Accessibility:**
- All interactions use native Discord components (guaranteed accessibility)
- Ephemeral messages prevent channel clutter
- Clear emoji indicators for visual feedback
- Screen reader friendly role names (no special characters)

## Animation & Interactions

**Minimal Animations:**
- Discord handles all native select menu interactions
- No custom animations in embeds (static design)
- Instant feedback on role assignment (ephemeral reply)

**Future Dashboard Animations:**
- Subtle fade-in for status updates (200ms)
- Loading states for async operations (spinner)
- Toast notifications for actions (slide-in from top)