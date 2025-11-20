# Design Guidelines: AI Sports Betting Platform

## Design Approach

**Reference-Based Approach** drawing inspiration from modern sports data platforms (ScorePoint.ai, ESPN, theScore) combined with contemporary betting platform aesthetics. Focus on information density balanced with visual clarity, emphasizing real-time data presentation and AI prediction features.

## Core Design Principles

1. **Data-First Hierarchy**: Statistics and predictions take visual priority
2. **Scan-ability**: Users must quickly parse multiple matches and data points
3. **Trust & Authority**: Professional design instills confidence in AI predictions
4. **Real-time Feel**: Design reflects live, updating nature of sports data

## Typography System

**Font Selection**: 
- Primary: Inter or Roboto (clean, readable at small sizes for data)
- Accent: Poppins or Montserrat (bold headings, prediction highlights)

**Type Scale**:
- Hero Headlines: text-4xl to text-5xl, font-bold
- Section Headers: text-2xl to text-3xl, font-semibold
- Match Titles: text-lg, font-medium
- Team Names: text-base, font-semibold
- Stats/Odds: text-sm to text-base, font-medium
- Metadata: text-xs to text-sm, font-normal

**Hierarchy Notes**:
- Match time/status uses prominent, high-contrast treatment
- Prediction percentages displayed in larger, bold weights
- Team names balanced with equal visual weight

## Layout System

**Spacing Primitives**: Consistent use of Tailwind units **4, 6, 8, 12, 16** for all spacing
- Component padding: p-4 to p-6
- Section spacing: py-12 to py-16
- Card gaps: gap-4 to gap-6
- Container margins: mx-4 to mx-8

**Grid Structure**:
- Desktop: 3-column match grid (grid-cols-3)
- Tablet: 2-column (md:grid-cols-2)
- Mobile: Single column (grid-cols-1)
- Sidebar layout: 70/30 split for match details + sidebar stats

**Max Widths**:
- Main content: max-w-7xl
- Data tables: max-w-full (utilize space)
- Centered text content: max-w-4xl

## Navigation Architecture

**Top Navigation**:
- Horizontal nav bar with logo left, menu items center, user actions right
- Sticky positioning (sticky top-0) for persistent access
- Menu items: Home, Predictions, Live Scores, Leagues, Statistics
- Include search functionality with icon trigger

**Secondary Navigation**:
- League filter bar below main nav
- Horizontal scrolling country/league selector with flags
- Date picker for match scheduling

**Mobile Navigation**:
- Hamburger menu with slide-in drawer
- Bottom tab bar for quick access (optional for core actions)

## Component Library

### Match Card (Primary Component)
**Structure**:
- Header: League name + country flag, match date/time
- Body: Team vs Team with logos, score (if live/finished)
- AI Prediction Section: Win/Draw/Loss percentages with visual indicator
- Footer: Key stats (form, head-to-head preview)

**Variants**:
- Upcoming: Shows prediction prominently
- Live: Pulsing indicator, real-time score updates
- Finished: Muted treatment, final score emphasized

### Prediction Card
- Large percentage display for each outcome (1/X/2)
- Visual probability bars or radial progress indicators
- Confidence level badge (High/Medium/Low)
- AI insight summary (1-2 sentences)
- "View Analysis" expansion for detailed breakdown

### League Table Component
- Compact table with team position, name, stats (P/W/D/L/GD/Pts)
- Alternate row styling for readability
- Highlight zones (Champions League, Relegation) with subtle left border
- Responsive: Horizontal scroll on mobile, collapse less important columns

### Statistics Dashboard
- Tab navigation for different stat categories
- Combination of bar charts, line graphs for trends
- Mini stat cards in grid layout (grid-cols-2 md:grid-cols-4)
- Form guide with W/D/L result indicators

### Live Score Ticker
- Horizontal scrolling strip at top of page
- Shows ongoing matches with current score
- Auto-scrolling with pause on hover
- Direct links to match detail pages

## Page Layouts

### Homepage
1. **Hero Section** (80vh):
   - Bold headline: "AI-Powered Football Predictions"
   - Subheading explaining value proposition
   - Primary CTA: "View Today's Predictions"
   - Background: Dynamic grid pattern or abstract sports imagery
   - Featured match preview cards (3 upcoming high-profile matches)

2. **Today's Predictions** (grid-cols-3):
   - Featured AI predictions for upcoming matches
   - Sort by kick-off time
   - Quick filter: All Leagues / Top 5 Leagues / My Favorites

3. **Live Scores Section** (if applicable):
   - Real-time match cards
   - Auto-refresh indicator

4. **League Navigation**:
   - Grid of popular leagues with country flags
   - Visual cards with league logo/name

5. **Statistics Highlights**:
   - 2-column layout showcasing platform accuracy
   - "Our AI's Success Rate" metrics

### Match Detail Page
- **Layout**: 70/30 split
- **Main Column**:
  - Match header (teams, league, stadium, time)
  - Live score / Result / Countdown timer
  - AI Prediction section (expanded)
  - Match Statistics (possession, shots, etc.)
  - Head-to-head history
  - Form guide comparison

- **Sidebar**:
  - Betting odds comparison
  - Similar matches
  - League standings context
  - Related predictions

### League Page
- League header with country flag, logo
- Standings table (full-width)
- Upcoming fixtures grid
- Top performers stats
- Recent results timeline

## Images & Media

**Hero Section**: 
- Use abstract football/sports imagery (stadium atmosphere, ball close-up, tactical board)
- Gradient overlay for text legibility
- Image serves as backdrop, not focal point

**Team/League Logos**:
- Square format, consistent sizing (w-8 h-8 to w-12 h-12)
- Utilize SportMonks or similar CDN for logos
- Fallback: Team initials in styled circle

**Country Flags**:
- Small inline flags next to league names (w-6 h-4)
- Use CDN sources (SportMonks provides flag assets)

**Background Patterns**:
- Subtle geometric patterns for section dividers
- Topographic or grid patterns as texture

## Interaction Patterns

**Match Cards**:
- Hover: Slight elevation (shadow-lg), scale transform
- Click: Navigate to match detail
- Favorite toggle: Heart icon with animation

**Predictions**:
- Expandable sections for detailed analysis
- Smooth height transitions
- Sticky prediction summary on scroll

**Real-time Updates**:
- Fade-in animation for score changes
- Pulse effect on live match indicators
- Subtle notification badges for new predictions

## Responsive Behavior

**Desktop (lg: 1024px+)**:
- Multi-column layouts maximized
- Sidebar visible
- Expanded statistics

**Tablet (md: 768px-1023px)**:
- 2-column grids
- Collapsible sidebar
- Simplified tables

**Mobile (< 768px)**:
- Single column stacking
- Bottom sheet for filters
- Horizontal scrolling tabs
- Compact card layouts
- Sticky CTAs

## Accessibility

- High contrast for scores and key data points
- Focus states on all interactive elements
- Screen reader labels for icons
- Keyboard navigation support
- ARIA labels for live regions (score updates)

## Performance Considerations

- Lazy load match cards below fold
- Optimize flag/logo assets via CDN
- Minimize animations on lower-end devices
- Progressive loading for statistics