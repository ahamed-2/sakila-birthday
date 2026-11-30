# Happy Birthday, Sakila 🎀

A handmade digital birthday keepsake for **Sakila** — a soft, cinematic scrapbook of friendship, memories, and eight real photographs.

**Birthday:** 1 December 2026  
**Live site:** https://ahamed-2.github.io/sakila-birthday/

---

## ✨ The Experience

The site is built as a sequence of ten scroll-driven scenes:

1. **Welcome** — a sealed envelope, a taped polaroid, and an emotional opening note.
2. **Birthday Hero** — a large `Happy Birthday, Sakila` title, the date, a live countdown, and a favourite portrait.
3. **Cinematic Photo Spiral** — all eight photographs in a slow, depth-aware orbit with pause/play and a full-screen viewer.
4. **Floating Polaroid Gallery** — a Pinterest-style photo wall with handwritten captions and a friendship quote.
5. **Friendship Timeline** — five small chapters of the friendship, from the beginning to “to be continued”.
6. **Interactive Scrapbook** — a two-page book with four spreads, page-turn animation, keyboard controls, and a photo on every page.
7. **Heartfelt Letter** — a long-form birthday letter on lined stationery with a wax seal and a taped photograph.
8. **Open When Letters** — five sealed letters for happy, heavy, doubting, missing-you, and celebrating days.
9. **Friendship Notes** — eight little mirror notes with gentle reminders and compliments.
10. **Final Surprise** — a wrapped gift that opens into a confetti-filled finale, a photo strip, and a “make a wish” moment.

The design uses blush pink, dusty rose, warm cream, soft lavender, vintage paper textures, washi tape, stamps, pressed flowers, and wax seals. It is fully mobile-first, respects `prefers-reduced-motion`, and keeps all decorative animation lightweight.

No age is invented or displayed anywhere.

---

## 📸 The Eight Photographs

The eight real photographs were selected from the WhatsApp Images folder on the Android phone and copied **without modifying the originals**:

| Site file | Original WhatsApp file | Notes |
| --- | --- | --- |
| `sakila-01.jpg` | `IMG-20261128-WA0000.jpg` | green saree, festival lights |
| `sakila-02.jpg` | `IMG-20261128-WA0002.jpg` | pink saree in the field |
| `sakila-03.jpg` | `IMG-20261128-WA0003.jpg` | black hijab, sunlit field |
| `sakila-04.jpg` | `IMG-20261128-WA0009.jpg` | the confirmed filename — the two friends together |
| `sakila-05.jpg` | `IMG-20261128-WA0008.jpg` | blue saree by the house |
| `sakila-06.jpg` | `IMG-20261128-WA0011.jpg` | bridge at sunset |
| `sakila-07.jpg` | `IMG-20261128-WA0012.jpg` | garden swing afternoon |
| `sakila-08.jpg` | `IMG-20261128-WA0013.jpg` | pink saree portrait / hero photo |

Three other candidates in the folder were intentionally not used: the friend's mirror selfie (`WA0005`), a near-duplicate of the two-friends photo (`WA0006`), and a wallet snapshot (`WA0017`).

Each original `.jpg` is preserved at full quality in `public/images/sakila/`. Responsive WebP derivatives (`*-sm.webp` and `*.webp`) are used by the site for faster mobile loading. Aspect ratios are preserved; photographs are cropped only by the frame with `object-fit: cover`.

---

## 🛠 Tech Stack

- **React 19** + **TypeScript**
- **Vite 8** with base path `/sakila-birthday/`
- **lucide-react** icons
- **canvas-confetti** for celebration moments
- Plain CSS with a shared paper-and-rose design system
- GitHub Actions + GitHub Pages

No animation library is required — the experience uses CSS transitions, `IntersectionObserver`, and `requestAnimationFrame`.

---

## 🚀 Run Locally

```bash
npm install
npm run dev
```

Because the production base path is `/sakila-birthday/`, open:

```text
http://localhost:5173/sakila-birthday/
```

### Production build

```bash
npm run build
npm run preview
```

The preview server serves the built site under `/sakila-birthday/`.

### Lint

```bash
npm run lint
```

---

## 📁 Project Structure

```text
src/
├── App.tsx                     # Page composition + footer
├── main.tsx                    # Entry point + stylesheet imports
├── index.css                   # Design tokens, shared components, modals
├── data/sakilaContent.ts       # All photos, captions, letters and notes
├── hooks/
│   ├── useCountdown.ts         # 1 December 2026 countdown
│   ├── usePrefersReducedMotion.ts
│   └── useScrollReveal.ts
├── components/
│   ├── SiteNav.tsx
│   ├── ScrollProgress.tsx
│   ├── WelcomeScreen.tsx
│   ├── BirthdayHero.tsx
│   ├── PhotoSpiral.tsx
│   ├── PolaroidGallery.tsx
│   ├── FriendshipTimeline.tsx
│   ├── ScrapbookBook.tsx
│   ├── HeartfeltLetter.tsx
│   ├── OpenWhenLetters.tsx
│   ├── FriendshipNotes.tsx
│   ├── FinalSurprise.tsx
│   └── common/                 # Reveal, heading, washi, wax seal, flowers,
│                               # postage stamp, responsive image, lightboxes
└── styles/                     # One stylesheet per scene + shell
```

---

## 🌐 GitHub Pages

The workflow lives at `.github/workflows/deploy.yml` and deploys on every push to `main`.

`vite.config.ts` sets:

```ts
base: '/sakila-birthday/'
```

so all JS, CSS and image URLs resolve at `https://ahamed-2.github.io/sakila-birthday/`. In the repository settings, **Pages → Build and deployment → Source** should be set to **GitHub Actions**.

---

## ♿ Accessibility & Performance

- Semantic sections, headings, labels, and a skip link.
- All photo viewers and letter modals support `Escape`, arrow keys, body-scroll locking, and focus restoration.
- The scrapbook supports arrow-key page turns and labelled dot controls.
- `prefers-reduced-motion` disables decorative animation, confetti, and smooth scrolling.
- Images use responsive `srcset`/`sizes`, lazy loading (except the hero), explicit dimensions, and WebP compression.
- The original JPEGs remain available through the photo viewer’s “View original” link.

---

Made with a soft heart, a lot of pink, and eight favourite photographs.  
**For Sakila, with all my friendship.**
