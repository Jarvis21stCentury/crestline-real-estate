# Launch Checklist — The Khan Group

Everything that must happen between "staging looks right" and "the site is live".
Ordered by dependency: items near the top block items below them.

---

## 1. Blocking on Raza (Appendix A)

Nine items, not ten — #10 moved to Hima.

Nothing below can be finished until these land. Each one has a matching `TODO`
in the code, so `rg "Raza owes"` finds every slot.

| # | Item | Blocks | Where it goes |
|---|------|--------|---------------|
| 1 | Final logo | sitewide | `components/ui/Preloader.tsx`, `components/layout/Nav.tsx` — both currently show a plain-text "The Khan Group" wordmark |
| 2 | Completed IABS PDF (with JPAR designated broker info) | 1.3 | replace `public/documents/IABS.pdf` — **currently a placeholder that says so** |
| 3 | Production domain + registrar access | 1.1 / launch | `SITE.url` in `src/lib/constants.ts`, then Vercel → Settings → Domains |
| 4 | Featured transaction list (city, asset type, outcome, photo) | 3.3 | `FEATURED_TRANSACTIONS` in `src/lib/constants.ts` — empty; section shows an "awaiting content" state |
| 5 | Review profile URLs (Google Business, Zillow, Realtor.com) | 3.4 | `REVIEW_PROFILES` in `src/lib/constants.ts` + widget embed in `components/home/ReviewsSection.tsx` |
| 6 | Final served-cities list | 3.6 | `SERVED_CITIES` in `src/lib/constants.ts` |
| 7 | Practice Areas + Additional Services, per agent | 5 | `TEAM[].practiceAreas` / `.additionalServices`; clear the `placeholder: true` flag |
| 8 | Arsalan: title, bio, headshot, license number | 2.3 / 5 | `TEAM[1]` in `src/lib/constants.ts` + `public/images/team/` |
| 9 | Sign-off on FAQ copy and team paragraph | 3.5 / 5 | `FAQ_ITEMS`, `components/about/AboutHero.tsx` |
| ~~10~~ | ~~iPhone screenshots~~ — **moved off Raza; Hima is taking these** | 6 | still required for the mobile visual audit, just not a client ask |

---

## 2. Domain

- [ ] Purchase the domain; add it in **Vercel → Settings → Domains**, set primary, update DNS.
- [ ] Set `SITE.url` in `src/lib/constants.ts` to the production origin.
      This one value feeds `metadataBase`, every canonical URL, the JSON-LD
      `url` and `@id`, and `sitemap.xml` — nothing else needs editing.

## 3. Un-block indexing ⚠️

- [ ] **Delete the `robots: { index: false, follow: false }` block from
      `src/app/layout.tsx`.** It is marked `⚠️ REMOVE AT LAUNCH ⚠️`.
- [ ] Confirm View Source no longer contains
      `<meta name="robots" content="noindex, nofollow">` on any page.

Leaving this in place means the site is invisible to search. Everything in
Phase 2 depends on it being removed.

## 4. Search Console

- [ ] Verify the production domain.
- [ ] Submit `https://<domain>/sitemap.xml` — **after** step 3, not before.
- [ ] Re-run `validator.schema.org` and Google's **Rich Results Test** against
      the live domain. Both must pass clean for the `RealEstateAgent` and
      `FAQPage` blocks.

## 5. Analytics

- [ ] Create the GA4 property.
- [ ] Set `NEXT_PUBLIC_GA_ID` (`G-XXXXXXXXXX`) in Vercel → Environment Variables.
      Analytics renders nothing at all until this exists, so preview builds stay clean.
- [ ] Fire each conversion once and confirm it lands in **GA4 DebugView**:
  - `contact_form_submit`
  - `phone_click`
  - `consultation_booked`
  - `ask_tkg_lead_captured`
- [ ] Mark all four as **key events** in GA4.

## 6. Contact form ⚠️

- [ ] **The form does not send anywhere yet.** It validates, shows a success
      message, and fires the GA4 event — but no email, CRM, or webhook is
      called, so "We've received your inquiry" is currently untrue.
      Wire a real handler (Vercel route handler, Formspree, or the JPAR CRM) in
      `components/contact/ContactForm.tsx` and only fire the conversion on a
      successful response.

## 7. Performance

- [ ] ~~Compress `public/video.mp4`~~ — **deferred: the hero is being replaced.**
      Revisit once the new footage lands; budget is ~4 MB (current file is 9.4 MB).
      ```sh
      ffmpeg -i public/video.mp4 -vcodec libx264 -crf 30 -preset slow \
             -an -movflags +faststart public/video-compressed.mp4
      ```
- [ ] **When the hero video is swapped**, regenerate the poster so it matches the
      new first frame (everything else in the hero carries over unchanged —
      preload strategy, the reduced-motion fallback, and the iOS scrub unlock are
      all independent of which file is playing):
      ```sh
      qlmanage -t -s 1600 -o /tmp public/video.mp4
      python3 -c "from PIL import Image; im=Image.open('/tmp/video.mp4.png').convert('RGB'); \
        im=im.resize((1600, round(im.height*1600/im.width))); \
        im.save('public/images/hero-poster.webp','WEBP',quality=62,method=6)"
      ```
- [ ] Delete `public/hero-video.mp4` (11 MB, unreferenced) if it's genuinely unused.
- [ ] PageSpeed Insights on the deployed build — mobile 90+ on Home, one
      service page, and Contact. Budget: **LCP < 2.5s, INP < 200ms, CLS < 0.1**.
- [ ] Watch specifically: hero video, the review widget (must stay lazy-loaded),
      and fonts.

## 8. Accessibility

- [ ] Full keyboard Tab pass on every page, with a visible focus ring throughout.
- [ ] VoiceOver (Cmd+F5) spot-check on Home and Contact.
- [ ] WCAG AA contrast check — pay attention to the muted stat sub-labels.
- [ ] Confirm `prefers-reduced-motion` still shows the static hero
      (System Settings → Accessibility → Display → Reduce motion).

Already verified in this build: one correctly-nested H1 per page and no skipped
heading levels; labelled form inputs; the closed mobile menu is `inert`; the
FAQ accordion is keyboard-operable; the hero CTA leaves the tab order while
faded out.

## 9. Content sign-off

- [ ] Raza reads the FAQ copy and the About team paragraph.
- [ ] Confirm the hero video is the imagery you want — **it currently shows a
      Mediterranean coastal villa, not Dallas-Fort Worth.** See the note in the
      handover summary.
