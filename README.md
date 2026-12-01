# Irinave Weavers — Digital Heritage & Handloom Platform

A multi-page awareness, storytelling, and small-batch handloom showcase built for **Irinave Weavers** (Kannur District, Kerala).

## Quick Start

```bash
npm install
npm run dev
```

## Complete Page & Route Architecture

- `/` — **Home**: 12-section editorial journey (Sticky transparent-to-solid navbar, full-screen Malabar loom hero, collective intro, heritage, artisan preview, 4-stage weaving process, featured weaves, community impact, gallery mosaic, patronage CTA, correspondence form, 3-column footer).
- `/about` — **About Us**: Collective introduction, Malabar frame-loom history, cooperative weaving society structure, chronological heritage timeline, mission & vision, and cultural significance of handloom.
- `/products` — **Products**: 9-product handloom catalogue across 5 categories (`Sarees`, `Mundu & Veshti`, `Stoles & Wraps`, `Yardage Fabrics`, `Home Textiles`), category filters, price sorting, weave inspection modal, wishlist saving, and persistent cart integration.
- `/artisan` — **Artisan**: Human-centred documentary page featuring craft role dossiers, portrait photography, tactile craftsmanship skills, working rhythm, and ethically marked oral-history slots.
- `/gallery` — **Gallery**: Editorial masonry archive across 5 categories (`The Weavers`, `The Loom`, `The Weaving Process`, `Textiles and Patterns`, `Community and Culture`) with full keyboard-accessible lightbox.
- `/contact` — **Contact Us**: Society correspondence details (transparently marked pending verification), validated enquiry form, geographic map placeholder, and social channels.
- `/profile` — **Profile**: Patron dashboard with editable user details, logged checkout reservations, saved wishlist textiles, communication toggles, and session sign-out/restore.
- `/checkout` — **Checkout**: Frontend reservation prototype with customer & delivery validation, order summary, and confirmation screen (no fake payment processing).

## Replacing Temporary Placeholders with Verified Irinave Documentation

1. **Photographs**: Place official Irinave photographs into `public/images/` and update `src/data/media.js` (`isVerifiedIrinave: true` automatically hides the representative-visual indicator).
2. **Artisan Profiles, Society Records & Product Inventory**: Update `src/data/siteData.js` and contact blocks in `src/pages/Contact.jsx` / `src/components/Footer.jsx`.
