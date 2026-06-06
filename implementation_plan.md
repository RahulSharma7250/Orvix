# Award-Winning Orvix AI Agency — GSAP ScrollSmoother & Parallax Upgrade

Transform the current Orvix site into an Awwwards-level cinematic experience with GSAP ScrollTrigger + ScrollSmoother scroll choreography, deep parallax layering, scroll-reveal animations, and premium micro-interactions.

## Proposed Changes

### 1. Global Scroll Engine — ScrollSmoother + Enhanced CSS

#### [MODIFY] [App.tsx](file:///c:/Users/rohit/Downloads/remix_-orvix-cinematic-digital-agency%20(1)/src/App.tsx)
- Replace the current Lenis smooth-scroll setup with **GSAP ScrollSmoother** (included in gsap@3.15 with the free trial/Club plugins, or we use the Lenis+ScrollTrigger combo but with a proper wrapper approach)
- Since GSAP ScrollSmoother requires a Club GreenSock license, we'll keep **Lenis** as the smooth-scroll layer but wrap all content in a `#smooth-wrapper > #smooth-content` structure for proper scroll-based choreography
- Add a **Navbar hide/reveal on scroll** animation (slides up on scroll-down, back on scroll-up)
- Add **page-load preloader/curtain** animation that reveals the page cinematically

#### [MODIFY] [index.css](file:///c:/Users/rohit/Downloads/remix_-orvix-cinematic-digital-agency%20(1)/src/index.css)
- Add CSS for preloader curtain (full-screen overlay that slides away)
- Add utility classes for parallax layers (`.parallax-slow`, `.parallax-fast`)
- Add animated gradient background keyframes for glow effects
- Add noise texture overlay for premium depth
- Enhanced glass-morphism utilities with blur + grain
- Custom cubic bezier easing tokens
- Magnetic hover utility classes

#### [MODIFY] [index.html](file:///c:/Users/rohit/Downloads/remix_-orvix-cinematic-digital-agency%20(1)/index.html)
- Add Google Font "Inter" for body text alternative weight coverage
- Add meta description for SEO

---

### 2. Hero Section — Cinematic Parallax Entrance

#### [MODIFY] [Hero.tsx](file:///c:/Users/rohit/Downloads/remix_-orvix-cinematic-digital-agency%20(1)/src/sections/Hero.tsx)
- **Multi-layer parallax**: Background image, gradient orbs, grid lines, and floating cards all move at different speeds via ScrollTrigger `scrub`
- **Text split animation**: Each word of the heading animates in with stagger + clip-path reveal (cinematic "unmasking")
- **Magnetic CTA button**: Button follows cursor slightly on hover (magnetic effect)
- **Parallax floating orbs**: Add animated gradient orbs that drift independently with `data-speed` parallax attributes
- **Scale-down on scroll**: The entire hero section slightly scales down and fades as user scrolls past (creating depth)

---

### 3. Manifesto Section — Text Reveal Choreography

#### [MODIFY] [Manifesto.tsx](file:///c:/Users/rohit/Downloads/remix_-orvix-cinematic-digital-agency%20(1)/src/sections/Manifesto.tsx)
- **Word-by-word scrub reveal**: Instead of character-by-character, use word-level reveals with opacity + y-translate for smoother performance
- **Parallax text**: First line moves slower than second line creating depth separation
- **Background parallax orb**: A large blurred gradient orb moves at half-speed behind the text
- **Scale animation**: Text starts at 0.9 scale and reaches 1.0 as it enters viewport

---

### 4. Services Section — Staggered 3D Card Reveals

#### [MODIFY] [Services.tsx](file:///c:/Users/rohit/Downloads/remix_-orvix-cinematic-digital-agency%20(1)/src/sections/Services.tsx)
- **3D tilt card reveals**: Cards enter with `rotateX(8deg)` → `rotateX(0)` + opacity + y-translate, creating a "falling into place" effect
- **Staggered batch animation**: Cards animate in batches of 3 (per row) rather than all at once
- **Hover parallax**: Card contents shift slightly on mouse movement (inner parallax effect)
- **Section header split-text**: Header words reveal with clip-path mask animation

---

### 5. Portfolio Section — Horizontal Scroll + Parallax

#### [MODIFY] [Portfolio.tsx](file:///c:/Users/rohit/Downloads/remix_-orvix-cinematic-digital-agency%20(1)/src/sections/Portfolio.tsx)
- **Enhanced horizontal scroll**: Add velocity-based skew effect — cards skew slightly based on scroll speed
- **Image parallax within cards**: Images move at different rate than card container during horizontal scroll
- **Progress indicator**: Add a subtle horizontal progress bar at the bottom of the section
- **Card scale animation**: Cards scale from 0.85 to 1.0 as they enter viewport center during horizontal scroll

---

### 6. Process Section — Timeline Draw + Scroll Choreography

#### [MODIFY] [Process.tsx](file:///c:/Users/rohit/Downloads/remix_-orvix-cinematic-digital-agency%20(1)/src/sections/Process.tsx)
- **SVG path draw**: The timeline line draws as an animated SVG path (not just scaleY)
- **Step pin + reveal**: Each process step pins briefly as its content reveals, then unpins
- **Image parallax**: Process images have inner parallax (image moves slower than container)
- **Badge stagger**: Badges animate with elastic ease for playful micro-interaction
- **Background gradient shift**: Section background gradient shifts hue as user scrolls through steps

---

### 7. Stats Section — Counter + Gauge Choreography

#### [MODIFY] [Stats.tsx](file:///c:/Users/rohit/Downloads/remix_-orvix-cinematic-digital-agency%20(1)/src/sections/Stats.tsx)
- **Scrub-linked counters**: Numbers count up tied to scroll position, not just triggered once
- **Card 3D entrance**: Cards enter with perspective + rotateY slight rotation
- **Gauge SVG draw**: Gauge arc draws progressively with scroll position
- **Floating particle accents**: Subtle floating dots/particles around stat cards

---

### 8. About Section — Split-Screen Parallax

#### [MODIFY] [About.tsx](file:///c:/Users/rohit/Downloads/remix_-orvix-cinematic-digital-agency%20(1)/src/sections/About.tsx)
- **Deep image parallax**: Portrait image has aggressive parallax (moves 30% slower than scroll)
- **Right column stagger**: Each element in the right column reveals with stagger + clip-path
- **Counter scrub**: Numbers tied to scroll position for continuous feedback
- **Card hover 3D**: Bottom cards tilt on hover with 3D perspective transform

---

### 9. Testimonials — Scroll-Reveal + Parallax

#### [MODIFY] [Testimonials.tsx](file:///c:/Users/rohit/Downloads/remix_-orvix-cinematic-digital-agency%20(1)/src/sections/Testimonials.tsx)
- **Image parallax**: Testimonial portrait has subtle parallax
- **Quote text reveal**: Large quote mark and text animate with stagger
- **Card slide-in**: Content slides in from right with ScrollTrigger
- **Background glow pulse**: Subtle animated gradient pulse behind the testimonial

---

### 10. CTA & Footer — Cinematic Finale

#### [MODIFY] [Footer.tsx](file:///c:/Users/rohit/Downloads/remix_-orvix-cinematic-digital-agency%20(1)/src/sections/Footer.tsx)
- **CTA parallax cards**: Floating image cards move at different speeds creating depth
- **Arc glow animation**: The decorative arcs pulse/glow with scroll
- **Text scale entrance**: CTA heading scales from 1.2 → 1.0 as it enters viewport
- **Footer links stagger**: Footer columns reveal with cascade stagger animation

---

### 11. New Component — Horizontal Marquee

#### [NEW] MarqueeText.tsx
- Infinite horizontal scrolling text marquee between sections
- Speed varies based on scroll velocity
- Creates visual rhythm between major sections (placed between Hero-Manifesto and Services-Portfolio)

---

### 12. Enhanced Cursor

#### [MODIFY] [CustomCursor.tsx](file:///c:/Users/rohit/Downloads/remix_-orvix-cinematic-digital-agency%20(1)/src/components/CustomCursor.tsx)
- **Magnetic effect on buttons**: Cursor & button move toward each other on proximity
- **Text cursor mode**: Shows "View" or "Drag" text inside cursor ring on specific elements
- **Blend mode trails**: Add subtle trail effect using GSAP

---

## Verification Plan

### Manual Verification
1. Run `npm run dev` and verify all sections load correctly
2. Verify smooth scroll with Lenis is still working
3. Check each section has scroll-triggered reveal animations
4. Verify parallax depth layers move at different scroll speeds
5. Test horizontal portfolio scroll with skew and parallax
6. Test navbar hide/show on scroll
7. Verify page preloader animation on refresh
8. Check responsive behavior on mobile viewports
9. Verify no GSAP ScrollTrigger conflicts or memory leaks (proper cleanup)

### Build Verification
- Run `npm run build` to verify no TypeScript or bundling errors
