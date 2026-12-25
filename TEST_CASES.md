# Test Cases — Guildford Property Care (Common Layout Components)

Project stack: React.js, Vite, React Router, Context API, Tailwind CSS v3 (no backend/API).

**Test Environment:**
- Desktop viewport: `1280 × 720` (and `1440 × 900`)
- Mobile viewport: `375 × 812` (browser DevTools responsive mode)
- Run app with `npm run dev` and open the local URL shown in the terminal.

---

## 1. Header & Navigation (`Header.jsx`)

| ID | Scenario | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-HDR-01 | Logo, utility bar, and routes render on desktop | Open `/` at desktop width (`≥ 768px`). | Top info bar shows `Mon – Fri: 7:30 am – 5:30 pm` and clickable phone `(02) 9000 0000`. Main bar shows `Guildford Property Care` / `Guildford, NSW 2161`, links `Home`, `About`, `Contact`, and `Request Callback` button. Hamburger icon is hidden. | Pending |
| TC-HDR-02 | Active route highlighting | Navigate between `Home`, `About`, and `Contact`. | Only the active link displays trade navy text (`#1B3A57`) with the brick bottom border (`#A23E2A`). | Pending |
| TC-HDR-03 | Logo navigates home | From `/about` or `/contact`, click `Guildford Property Care`. | Navigates to `/` and `Home` becomes active. | Pending |
| TC-HDR-04 | Header stays sticky on scroll | Scroll down on `/` and `/contact`. | Header remains fixed at the top (`sticky top-0`) above page content (`z-40`) and below the modal (`z-50`). | Pending |
| TC-HDR-05 | Mobile menu toggles open and closed | Resize to `375 × 812`. Click menu button (`Open navigation menu`), then click close button (`Close navigation menu`). | Utility bar and desktop nav hide. Mobile dropdown opens with `Home`, `About`, `Contact`, `Request Callback`, and phone link. `aria-expanded` toggles `false` ↔ `true`. | Pending |
| TC-HDR-06 | Mobile menu closes on link click | On mobile, open menu and tap `About`. | Navigates to `/about` and mobile dropdown closes automatically. | Pending |
| TC-HDR-07 | Mobile menu closes when CTA is clicked | On mobile, open menu and tap `Request Callback`. | Mobile dropdown closes and the `Request a callback` modal opens. | Pending |

---

## 2. Sticky Call Button (`StickyCallButton.jsx`)

| ID | Scenario | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-SCB-01 | Desktop display and `tel:` link | Inspect bottom-right corner on desktop (`≥ 640px`). | Flat brick-red button displays phone icon and `(02) 9000 0000`. `href` is `tel:+61290000000` and `aria-label` is `Call us on (02) 9000 0000`. | Pending |
| TC-SCB-02 | Mobile compact display | Resize to `375 × 812` and scroll page. | Button stays fixed at bottom-right showing phone icon + short `Call` label without overflowing off-screen. | Pending |
| TC-SCB-03 | Layering with Modal | Click `Request Callback` to open modal. | Modal overlay (`z-50`) sits cleanly above the sticky call button (`z-30`). Button cannot be clicked while modal is open. | Pending |

---

## 3. Footer (`Footer.jsx`)

| ID | Scenario | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-FTR-01 | Desktop 3-column layout | Scroll to footer on desktop (`≥ 768px`). | Displays 3 balanced columns: business summary + ABN, `Pages` links, and `Contact` details. Bottom row shows dynamic current year copyright and `Guildford, NSW 2161 · ABN XX XXX XXX XXX`. | Pending |
| TC-FTR-02 | Mobile stacked layout | Resize to `375 × 812` and scroll to footer. | Columns stack cleanly in 1 column. Extra bottom padding (`pb-20`) keeps the copyright line readable above the sticky call button. | Pending |
| TC-FTR-03 | Guildford ABN & contact links | Check footer details on every route (`/`, `/about`, `/contact`). | Shows `245 Guildford Road, Guildford, NSW 2161`, `ABN: XX XXX XXX XXX`, `tel:+61290000000` phone link, and `mailto:hello@guildfordpropertycare.com.au` email link. | Pending |
| TC-FTR-04 | Footer navigation links | Click `About` and `Contact` in footer `Pages` column. | Navigates to the matching route properly. | Pending |

---

## 4. Button Component (`Button.jsx`)

| ID | Scenario | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-BTN-01 | Variants render correctly | Go to `/` → `Shared Components` → `Buttons & Modal`. | `Primary` (trade navy `#1B3A57`), `Secondary` (charcoal `#292524`), and `Outline` (white with `#A8A29E` border) render with hover transitions. | Pending |
| TC-BTN-02 | Sizes render correctly | Check `Small`, `Medium`, `Large` buttons on `/`. | Padding and font size scale clearly from `sm` → `md` → `lg`. | Pending |
| TC-BTN-03 | Disabled state blocks interaction | Hover and click the `Disabled` button. | Appears faded (`opacity-50`), shows `not-allowed` cursor, and does not trigger clicks. | Pending |
| TC-BTN-04 | Keyboard focus ring | Tab through buttons using keyboard. | Every enabled button displays a visible focus ring (`focus-visible:ring-2`). | Pending |

---

## 5. Input Component (`Input.jsx`)

| ID | Scenario | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-INP-01 | Label links to input | On `/` → `Text Inputs`, click the `Full name` label text. | Focus moves directly into the `Full name` text box (`htmlFor` matches `id`). Required asterisk `*` is visible. | Pending |
| TC-INP-02 | Controlled typing works | Type `Sarah Patel` into `Full name`. | Text updates smoothly with no console warnings. | Pending |
| TC-INP-03 | Error state styling & accessibility | Inspect `Email (error state)` input on `/`. | Shows brick-red border (`#A23E2A`), displays `Enter a valid email address.` with `role="alert"`, `aria-invalid="true"`, and `aria-describedby` linked to the error message ID. | Pending |
| TC-INP-04 | Disabled state | Try focusing or typing in `Suburb (disabled)`. | Shows `#F5F3EE` background, muted text, `not-allowed` cursor, and prevents editing. Value remains `Guildford, NSW 2161`. | Pending |

---

## 6. Modal & Context API (`Modal.jsx`, `LayoutContext.jsx`)

| ID | Scenario | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-MOD-01 | Opens from any trigger via Context API | Open modal from: (a) Header `Request Callback`, (b) Home hero `Request Callback`, (c) Home `Open callback modal`, (d) About page `Request Callback`. | All four open the same `Request a callback` modal with `role="dialog"` and `aria-modal="true"`. | Pending |
| TC-MOD-02 | Background scroll lock | Open modal on `/` and try scrolling page behind it. | `document.body.style.overflow` becomes `hidden`. Scrolling unlocks immediately once modal closes. | Pending |
| TC-MOD-03 | Close via `X` button | Open modal and click close button (`aria-label="Close modal"`). | Modal closes and background scroll is restored. | Pending |
| TC-MOD-04 | Close via `Escape` key | Open modal and press `Escape`. | Modal closes cleanly. | Pending |
| TC-MOD-05 | Close via backdrop click only | Open modal, click inside the white dialog panel, then click the dark backdrop outside it. | Clicking inside keeps modal open; clicking outside closes it. | Pending |
| TC-MOD-06 | Required field validation | Open modal and click `Send request` with empty fields. | Shows `Please enter your name.` and `Please enter a phone number.`. Modal stays open. | Pending |
| TC-MOD-07 | Successful local submit & reset | Fill `Name` (`Daniel Nguyen`), `Phone number` (`0412 345 678`), optional `Preferred time`, submit, click `Close`, then reopen modal. | Confirmation shows `Request saved locally` with entered details (no network request). After closing and reopening, form fields and errors are reset to empty. | Pending |
| TC-MOD-08 | Mobile modal scrolling | Open modal at small screen height (e.g., `375 × 500`). | Modal fits inside `max-h-[90vh]` and inner content scrolls without cutting off the submit button. | Pending |

---

## 7. Routing & Pages (`App.jsx`, `HomePage.jsx`, `AboutPage.jsx`)

| ID | Scenario | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-RTE-01 | Home page content | Visit `/`. | Displays hero headline, `Request Callback` button, `Send an enquiry` link (navigates to `/contact`), office details ledger, `01`–`04` services list, and `Shared Components` preview. | Pending |
| TC-RTE-02 | About page content | Visit `/about`. | Displays single-column Guildford overview, address, hours, nearby suburbs, ABN, and working `Request Callback` button. | Pending |
| TC-RTE-03 | Unknown URL fallback | Navigate to `/does-not-exist`. | Redirects automatically to `/` instead of rendering a blank page. | Pending |
| TC-RTE-04 | No API / network calls | Open DevTools `Network` tab, click through all pages and submit both forms. | Zero backend/API `fetch` or `XHR` requests occur. | Pending |

---

## 8. Contact Form (`ContactPage.jsx`)

| ID | Scenario | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-CNT-01 | Empty form submission | On `/contact`, click `Submit enquiry` with all fields blank. | Shows `Please enter your name.`, `Add an email or phone number.`, and `Add a phone number or email.`. | Pending |
| TC-CNT-02 | Invalid email format | Enter `Full name` and `Email = notanemail`, submit. | Shows `Enter a valid email address.`. Typing into the field clears its error message. | Pending |
| TC-CNT-03 | Valid with phone only | Enter `Full name` and `Phone = 0412 345 678` (leave `Email` blank), submit. | Passes validation and shows `Thanks, <Name>.` local confirmation message. | Pending |
| TC-CNT-04 | Valid with email only | Enter `Full name` and `Email = test@example.com` (leave `Phone` blank), submit. | Passes validation and shows `Thanks, <Name>.` confirmation message. | Pending |
| TC-CNT-05 | Reset after submit | On confirmation view, click `Send another message`. | Form reappears with empty fields and no errors. | Pending |

---

## 9. Responsive, Console & Build Checks

| ID | Scenario | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-RES-01 | No horizontal overflow | Check `/`, `/about`, and `/contact` at `320px`, `375px`, `768px`, `1024px`, and `1440px` widths. | No horizontal scrollbar appears on any page. | Pending |
| TC-RES-02 | Clean browser console | Navigate all routes, open/close modal, submit forms with DevTools Console open. | Zero React errors, warnings, missing `key` warnings, or controlled/uncontrolled input warnings. | Pending |
| TC-RES-03 | `useLayout` safety check | (Code/dev test) Render a component calling `useLayout()` outside `<LayoutProvider>`. | Throws explicit error: `useLayout must be used inside a <LayoutProvider>.` | Pass |
| TC-RES-04 | Lint and production build | Run `npm run lint` and `npm run build`. | Both exit with code `0`, 0 ESLint errors/warnings, and generate `dist/`. | Pass |
