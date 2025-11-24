## E-commerce Landing Page Plan

- **Concept**: Modern Myntra-inspired storefront highlighting lifestyle fashion, curated drops, and seamless discovery.
- **Palette & Type**: Primary `#ff3f6c`, deep charcoal backgrounds, off-white cards, accent gradients in peach and violet; fonts `Poppins` (display) and `Inter` (body).
- **Structure**:
  1. Sticky announcement bar with free shipping + timer badge.
  2. Primary navbar: logo, mega-category links, search, utility icons (wishlist, bag, profile).
  3. Hero split layout: left copy + CTA buttons, right stacked cards with promotional badge and gradient halo.
  4. Quick category chips (Men/Women/Kids/Beauty/Studio) with hover lift.
  5. Featured drops carousel with JS auto-scroll and manual controls.
  6. Product grid (4-up desktop) showcasing cards with rating, price, tag pills, and "Add to bag / Wishlist" interactions.
  7. Brand marquee (auto-scrolling logos) and limited-time deals strip.
  8. Lifestyle editorial cards (Studio stories) with overlay gradient and "Shop the look".
  9. Testimonials slider + trust badges (returns, delivery, support).
  10. Newsletter capture + install app section with store buttons.
  11. Footer replicating ecommerce taxonomy + social links.
- **Interactions & JS**:
  - Auto-playing carousel with pause on hover.
  - Wishlist toggles storing state in `localStorage`.
  - Scroll-based reveal animations (CSS classes toggled by IntersectionObserver).
  - Responsive nav collapsing into drawer under 900px.
  - Sticky header shadow on scroll.
- **Responsive Strategy**:
  - CSS Grid with `minmax` for cards.
  - Flex reordering for hero / testimonials.
  - Breakpoints at 1200px, 992px, 768px, 560px.

This outline mirrors Myntra's feel while keeping the build self-contained in HTML/CSS/JS.

