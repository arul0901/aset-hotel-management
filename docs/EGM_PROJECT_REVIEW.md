  # EGM Project Review Report: `aset-hotel-management`

**Review Method**: Three independent fresh-context EGM Goldfish reviewers (`egm-design`, `egm-codebase-details`, `egm-zoom-out`) audited the full repository (`index.html`, `package.json`, `vite.config.js`, `src/main.jsx`, `src/index.css`, `src/App.jsx`, all 20 modules in `src/components/`, `src/hooks/useTilt3D.js`, `src/data/`, and `public/assets/`).

**Executive Verdict**: The site has a working Vite build and verified asset files on disk, but it currently drops 100% of student lead submissions, traps users in competing scroll/pin systems, repeats the same 6 training facilities four times, and breaks several UI states (WebGL fallback, dark navbar detection, modal course preselection, mobile layout clipping, and keyboard accessibility).

---

## 1. Blockers (Fix Before Driving Traffic)

### 1.1 All 3 Lead-Capture Forms Discard Submissions
- **Scope**: `src/components/Hero.jsx:42-87`, `src/App.jsx:79`, `src/components/AdmissionsBlock.jsx:15-19`, `src/components/CounsellingModal.jsx:17-21`
- **Issue**:
  - `Hero.jsx` accepts an `onSubmitLead` prop (`if (onSubmitLead) await onSubmitLead(...)`), but `App.jsx:79` never passes it.
  - `AdmissionsBlock.jsx:15-19` and `CounsellingModal.jsx:17-21` only check `if (!formData.name || !formData.phone) return;` and immediately render a "Thank you / Enquiry Submitted Successfully" confirmation without making any network request.
  - There is no API route, serverless function, or webhook integration anywhere in the codebase (`VITE_COUNSELLING_WEBHOOK_URL` in `.env` is empty and unused).
- **Fix**: Wire all three forms to a single shared submission handler that posts to a real endpoint/webhook and only shows confirmation on HTTP 2xx.

### 1.2 WebGL Failure Leaves the Hero Covered by an Opaque Black Curtain
- **Scope**: `src/components/Hero.jsx:51-57`, `src/components/Hero.css:22-28`, `src/components/heroScene.js:442`
- **Issue**: `.ah-fade` (`z-index: 30`, `background: #0b0908`) only fades out when `.aset-hero.ready` is added (`heroScene.js:442`). When `initHeroScene()` throws, `Hero.jsx:54-57` adds `.ah-no-webgl` without adding `.ready`, leaving `.ah-fade` at `opacity: 1` over the H1, CTAs, and lead form.
- **Fix**: Add `rootRef.current?.classList.add('ready')` in the `catch` block, and add a `webglcontextlost` listener in `heroScene.js` to degrade cleanly.

### 1.3 Duplicate `#counselling` DOM ID & Broken Dark-Hero Navbar Detection (`#journey`)
- **Scope**: `src/components/Hero.jsx:42,112,139`, `src/components/AdmissionsBlock.jsx:24`, `src/components/Navbar.jsx:11-20`, `src/components/NoireiRoomsSection.jsx:186,298`
- **Issue**:
  - Both `Hero.jsx:139` (`<form id="counselling">`) and `AdmissionsBlock.jsx:24` (`<section id="counselling">`) render simultaneously with the same ID.
  - `Navbar.jsx:12` queries `document.getElementById('journey')`, which does not exist because `Hero.jsx:112` uses `className="ah-journey"` with no `id`. `inDarkHero` is immediately set to `false` on mount, rendering the white navbar over the dark hero and leaving the dark frosted-glass navbar styles unreachable.
- **Fix**: Rename the hero form ID to `hero-counselling`, keep `id="counselling"` on `AdmissionsBlock`, and add `id="journey"` (or use a ref/`IntersectionObserver`) on `.ah-journey`.

### 1.4 GSAP Ticker Memory/Listener Leak
- **Scope**: `src/App.jsx:53-62`
- **Issue**: `gsap.ticker.add((time) => { lenis.raf(time * 1000); })` registers an anonymous arrow function, while cleanup calls `gsap.ticker.remove(lenis.raf)`. Because the function reference does not match, the ticker callback never unsubscribes on unmount (and runs against a destroyed `Lenis` instance in React `StrictMode`).
- **Fix**: Store the callback in a named constant (`const tick = (time) => lenis.raf(time * 1000);`) and pass `tick` to both `gsap.ticker.add` and `gsap.ticker.remove`.

### 1.5 Unrouted Root-Relative Internal Links
- **Scope**: `package.json`, `src/data/hotelManagement.content.js:23,189,201,213,225,285-302,382-384,412-415,498`, `src/components/Navbar.jsx:83,160`, `src/components/ProgrammeExplorer.jsx:103,137`, `src/components/LearningExperiences.jsx:56`, `src/components/LifeAtAset.jsx:28`, `src/components/AdmissionsBlock.jsx:230`, `src/components/RevealFooter.jsx:97`
- **Issue**: The app has no router, yet 12+ links point to relative paths (`/hotel-management/...`, `/placement/internships`, `/admission/apply`, etc.) instead of `https://www.asetcollege.ac.in/...` or in-page section anchors. On Vercel, those links reload the SPA or 404.
- **Fix**: Prefix external college portal links with `https://www.asetcollege.ac.in` or map them to valid in-page anchors.

---

## 2. Major Issues (UX, Performance, State Sync, & Assets)

### 2.1 Four Competing Scroll Systems & Redundant Pinned Sections
- **Scope**: `src/App.jsx:38-63`, `index.html:2`, `src/index.css:26`, `src/components/Hero.css:31`, `src/components/WhyList.jsx:52-81`, `src/components/PinnedFacilities.jsx:76-106`, `src/components/NoireiRoomsSection.jsx:92-126`
- **Issue**:
  - The page stacks Lenis, GSAP `ScrollTrigger` (with 3 separate `pin: true` traps), a `560vh` Three.js scroll loop with its own `0.15` lerp on top of Lenis's already-smoothed `scrollY`, and CSS `scroll-smooth`.
  - Programmatic `scrollIntoView({ behavior: 'smooth' })` and `window.scrollTo({ behavior: 'smooth' })` in `Hero.jsx:67`, `heroScene.js:345`, `WhyList.jsx:46`, `PinnedFacilities.jsx:62`, and `RevealFooter.jsx:9` bypass Lenis.
  - The same 6 training facilities are presented four times across `Hero`, `PinnedFacilities`, `NoireiRoomsSection` (an unedited hotel-villa template reusing the same images and a `rate` field), and `GalleryLightbox`.
- **Fix**: Consolidate `PinnedFacilities`, `NoireiRoomsSection`, and `GalleryLightbox` into a single non-redundant showcase, remove CSS `scroll-smooth` when Lenis is active, and route programmatic scrolls through Lenis (or remove Lenis).

### 2.2 Visual/Content Mismatches & Duplicate Stock Images in Active Assets
- **Scope**: `public/assets/images/`, `src/data/hotelManagement.content.js:157`, `src/components/ProgrammeExplorer.jsx:8`
- **Issue**:
  - `/assets/images/indian-namaste-welcome.jpg` (used for Pillar 08 *"Language proficiency, grooming & outbound kits"*) is a photo of black headphones on a white background.
  - `/assets/images/prog-mba.jpg` (used for *"MBA Hospitality Management"*) shows a Spanish hospital reception desk (`"BANCO DE SANGRE / TERAPIA NEONATAL"`).
  - `indian-palace-suite.jpg`, `intro-editorial.jpg`, and `indian-heritage-villa.jpg` are identical files; `indian-hotel-lobby.jpg` and `indian-palace-hotel.jpg` are identical files; `indian-sweets-bakery.jpg` and `lab-bakery.jpg` are identical bread photos.
- **Fix**: Replace `prog-mba.jpg` and `indian-namaste-welcome.jpg` with real hospitality/ASET photos, and deduplicate repeated imagery.

### 2.3 Stale Course Preselection, Duplicate `<option>` Labels & Inconsistent Validation
- **Scope**: `src/components/CounsellingModal.jsx:6-21,134-138`, `src/components/AdmissionsBlock.jsx:5-19,146-150`, `src/components/WhyList.jsx:279`, `src/components/NoireiRoomsSection.jsx:189,241,301,361`
- **Issue**:
  - `CounsellingModal` and `AdmissionsBlock` initialize `course` in `useState` once on mount and ignore subsequent `defaultCourse`/`preselectedCourse` updates. `CounsellingModal` also never resets `submitted` when reopened.
  - `CounsellingModal.jsx:136` truncates programme titles to `{p.title.split(' ')[0]} {p.title.split(' ')[1]}`, rendering two identical `"B.Sc. Catering"` options.
  - `WhyList.jsx:279` and `NoireiRoomsSection.jsx` pass non-programme strings (`"Rooms, Suites & Villas"`, pillar titles) into `onOpenCounselling`, which match no `<option>`.
  - `Hero.jsx:76` rejects non-Indian numbers (`^[6-9]\d{9}$`), whereas `AdmissionsBlock` and `CounsellingModal` accept single-character strings.
- **Fix**: Sync props via `useEffect`, render full distinct programme names, and unify validation across all forms.

### 2.4 WebGL GPU/Memory Overhead & Mobile Clipping
- **Scope**: `src/components/heroScene.js:47,136,301-336,377,429`, `src/components/models.js:5-289`, `src/components/WhyList.jsx:89,117`, `src/components/MobileCtaBar.jsx:7`, `src/components/Navbar.jsx:140`
- **Issue**:
  - `models.js` creates unshared `BufferGeometry` and per-prop `256x256` `CanvasTexture`s inside loops, defeating `heroScene.js`'s material cache `mc`. All 6 nested rooms and `EffectComposer` passes remain active even on low-power mobile devices, and `frame()` calls `getBoundingClientRect()` twice per tick.
  - `WhyList.jsx:117` applies `max-h-[415px]` unconditionally inside `overflow-hidden`, clipping the stacked layout on viewports `< 1024px`.
  - `MobileCtaBar.jsx:7` (`z-40`) sits above `Navbar.jsx`'s mobile drawer (`z-30`) and overlaps footer content at the bottom of the page.
  - `App.jsx` statically imports Three.js and all 20 components upfront instead of lazy-loading below-the-fold sections or deferring `heroScene.js` when `prefers-reduced-motion` is set.
- **Fix**: Use `lg:max-h-[415px]` in `WhyList.jsx`, lower `MobileCtaBar` below the nav drawer (or hide when open) and add bottom padding on mobile, share geometries/textures in `models.js`, and cache `metrics()` on resize.

### 2.5 Duplicate Data Modules & Contradictory Copy
- **Scope**: `src/data/hotelManagement.content.js`, `src/data/departmentData.js`
- **Issue**: `departmentData.js` duplicates the entire site dataset with conflicting emails (`admissions@asetcollege.ac.in` / `cbe@asetcollege.ac.in` vs `contact@asetsafety.ac.in`) and different course names, yet only `PROGRAMMES_DATA` is imported (`CounsellingModal.jsx:3`). Meanwhile, `hotelManagement.content.js:96` claims **7** practical training labs while only **6** exist across `practical.facilities`, `Hero`, `PinnedFacilities`, and `GalleryLightbox`.
- **Fix**: Remove `departmentData.js`, point `CounsellingModal` to `CONTENT.programmes.items`, and align the lab count copy (`6` vs `7`).

### 2.6 Accessibility Gaps
- **Scope**: `src/components/CounsellingModal.jsx:23-38`, `src/components/GalleryLightbox.jsx:154-235`, `src/components/Navbar.jsx:54-90,139-143`, `src/components/ProgrammeExplorer.jsx:79-84`, `src/components/AudienceList.jsx:42-50`, `src/components/AdmissionsBlock.jsx:80-152`
- **Issue**: Missing `role="dialog"`, `aria-modal`, `Escape` handling, and focus trap in `CounsellingModal`; desktop `Departments` dropdown only opens on hover (not keyboard); closed mobile nav drawer remains in Tab order; clickable `<div>` cards lack keyboard handlers; `<label>` tags lack `htmlFor`/`id` pairings.

---

## 3. Nits & Cleanup Items

- **Broken Tailwind v4 classes**:
  - `src/components/NoireiRoomsSection.jsx:306,365`: `group-link-hover:translate-x-1.5` and `group-btn-hover:translate-x-1` (should be `group-hover/link:` and `group-hover/btn:`).
  - `src/components/ProgrammeExplorer.jsx:104`: Dynamic `hover:${theme.text}` is not extracted by Tailwind v4.
  - `src/components/WhyList.jsx:194`: `group-hover:opacity-100` has no `group` class on its parent `<button>`.
  - `animate-fadeIn` and `scrollbar-none` are referenced in components without definitions in `src/index.css`.
- **Typo in facility counter**: `src/components/PinnedFacilities.jsx:137` prints `Facility 001 of 06` (`0{current.id}` where `current.id` is already `"01"`).
- **Stale `CustomCursor3D` listeners**: `src/components/CustomCursor3D.jsx:43-55` binds hover listeners once on mount (`[]`), missing modals and drawers; `cursorRingRef` also mixes CSS `transition-transform` with GSAP `quickTo`.
- **Duplicate font request & dead CSS**: `src/components/Hero.css:1` duplicates the Google Fonts `@import` already in `index.html:13`; `src/index.css:236-348` contains ~110 lines of unused hero CSS classes; `src/index.css:22` sets `html { font-size: 90%; }`.
- **JsonLd duration format**: `src/components/JsonLd.jsx:45` uses `"3 Years"` instead of ISO 8601 `"P3Y"` for `Course.timeRequired`, and references `https://www.asetcollege.ac.in/assets/img/brand-logo.webp` instead of `/assets/brands/brand-logo.webp`.

---

## Suggested Fix Order

1. **Lead capture & routing**: Wire `onSubmitLead` to `VITE_COUNSELLING_WEBHOOK_URL` (or backend endpoint), fix duplicate `#counselling` ID, fix `CounsellingModal`/`AdmissionsBlock` prop syncing and `<option>` labels, and fix relative `/...` links.
2. **Hero & navigation bugs**: Add `.ready` in `Hero.jsx`'s WebGL `catch`, add `id="journey"` on `.ah-journey` for `Navbar`, and fix `gsap.ticker.remove` in `App.jsx`.
3. **Mobile layout & assets**: Fix `lg:max-h-[415px]` in `WhyList.jsx`, fix `MobileCtaBar` z-index/padding, and replace `prog-mba.jpg` and `indian-namaste-welcome.jpg`.
4. **Consolidation & polish**: Deduplicate `departmentData.js` and the 4x repeated 6-lab sections, clean up dead CSS in `src/index.css`, and resolve accessibility gaps.
