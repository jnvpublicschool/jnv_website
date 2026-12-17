# Google Analytics 4 (GA4) Setup Guide

**Implementation File:** [src/utils/analytics.js](file:///d:/JNV%20School/Website/src/utils/analytics.js)
**Status:** Implemented & dormant until the school's actual `G-XXXXXXXXXX` Measurement ID is set in `VITE_GA_MEASUREMENT_ID`.

---

## 1. Events Wired (Zero-PII)

`src/utils/analytics.js` defensively strips `name`, `parentName`, `studentName`, `phone`, `mobile`, and `email` from all event payloads and sets `anonymize_ip: true`:

| Event Name | Trigger Location | Parameters Sent |
| :--- | :--- | :--- |
| `page_view` | `SeoManager.jsx` on valid route navigation | `page_path`, `page_title` |
| `admission_enquiry_open` | `Header.jsx`, `TopUtilityBar.jsx`, `AdmissionEnquiry.jsx` | `source` (`header` \| `top_utility_bar` \| `admissions_cta`) |
| `admission_enquiry_submit` | `AdmissionEnquiry.jsx` on successful FormSubmit response | `class_interested` |
| `phone_click` | `TopUtilityBar.jsx`, `Footer.jsx`, `Contact.jsx` | `location` |
| `email_click` | `TopUtilityBar.jsx`, `Footer.jsx`, `Contact.jsx` | `location` |
| `directions_click` | `Footer.jsx`, `Contact.jsx` | `location` |

---

## 2. Activation Steps (Owner Account Required)

1. Sign in to `https://analytics.google.com/` with the school's Google account.
2. Create a GA4 Property for **J.N.V. Public School, Charthari** and a Web Data Stream for `https://www.jnvpublicschool.com/`.
3. Copy the Measurement ID (`G-XXXXXXXXXX`).
4. Set `VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX` in the production build environment (never commit secrets or third-party IDs).
5. Rebuild (`npm run build`) and verify events in **GA4 Realtime** and **DebugView**.
6. Mark `admission_enquiry_submit`, `phone_click`, and `directions_click` as **Key Events** in GA4 Admin.
