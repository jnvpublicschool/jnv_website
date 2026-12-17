# Local SEO & Google Business Profile Strategy

**Official Name:** J.N.V. Public School (`Janardan Nath Vaidya Junior High School`)
**Verified Address:** JNV PS Charthari, Bansi, Siddharthnagar - 272152
**Primary Phone:** `9918600933` | **Secondary Phone:** `9918600944`
**Official Email:** `jnvpublicschoolcharthari@gmail.com`
**UDISE+ Code:** `09540608303`

---

## 1. NAP Consistency Audit (Name, Address, Phone)

| Field | Standardised Website Value | Where Verified |
| :--- | :--- | :--- |
| **Name** | J.N.V. Public School (`Janardan Nath Vaidya Junior High School`) | `schoolInfo.js`, `Header.jsx`, `Footer.jsx`, JSON-LD |
| **Address** | JNV PS Charthari, Bansi, Siddharthnagar - 272152 | `schoolInfo.js`, `Footer.jsx`, `Contact.jsx`, JSON-LD `PostalAddress` |
| **Phone** | `9918600933` / `9918600944` (`+91-9918600933`, `+91-9918600944` in Schema) | `TopUtilityBar.jsx`, `Footer.jsx`, `Contact.jsx`, JSON-LD |
| **Email** | `jnvpublicschoolcharthari@gmail.com` | `TopUtilityBar.jsx`, `Footer.jsx`, `Contact.jsx`, JSON-LD |
| **Google Maps Directions** | `https://www.google.com/maps/search/?api=1&query=JNV+Public+School+Charthari+Bansi+Siddharthnagar+272152` | `Contact.jsx`, `Footer.jsx`, JSON-LD `hasMap` |

---

## 2. Google Business Profile (GBP) Optimisation Checklist *(Requires Owner Verification)*

1. **Business Name:** `J.N.V. Public School` *(Do NOT add keywords like "Best School in Charthari" to the GBP title—this violates Google guidelines and risks suspension.)*
2. **Primary Category:** `School` (secondary categories only if applicable, e.g. `Junior High School` / `Private Educational Institution` if verified).
3. **Website URL:** `https://www.jnvpublicschool.com/`
4. **Address:** `JNV PS Charthari, Bansi, Siddharthnagar, 272152`
5. **Pin Placement:** Manually verify the exact map pin on the school campus in Charthari, then copy the verified latitude/longitude into `schoolInfo.js` (`GeoCoordinates` in `schemaBuilder.js`) and embed the verified Google Maps iframe on `/contact-us`.
6. **Phone Numbers:** Primary `099186 00933`, Secondary `099186 00944`.
7. **Opening Hours:** Add official school office hours once confirmed by administration.
8. **Photos:** Upload authentic, unedited campus exterior, assembly, classroom, and school transport photographs (matching the website).
9. **Posts & Updates:** Publish genuine admission notices and annual excursion updates on GBP (never fabricate reviews or ratings).

---

## 3. Legitimate Off-Page & Local Citation Strategy

- Submit consistent NAP (`J.N.V. Public School`, `JNV PS Charthari, Bansi, Siddharthnagar - 272152`, `9918600933`, `https://www.jnvpublicschool.com/`) to:
  - Google Business Profile (owner verified)
  - Bing Places for Business
  - Apple Business Connect
  - UDISE+ / official Uttar Pradesh district education listings (`UDISE+ 09540608303`)
  - Reputable Indian local/school directories (Justdial, Sulekha, IndiaMART/local education portals — manual verified entries only, zero automated directory spam)
- Publish genuine local news/event press coverage when school events or annual excursions occur.
- Create official social media pages (Facebook, Instagram, YouTube) and add their verified URLs to `SCHOOL_INFO.contact.socialLinks` so `sameAs` populates automatically in JSON-LD.

---

## 4. Missing Local Data Requiring Owner Confirmation

- Exact State name in official copy (e.g. `Uttar Pradesh` — currently omitted from `schoolInfo.js` text; inferred only from PIN `272152` / UDISE+ prefix `09`)
- Exact GPS coordinates (`latitude`, `longitude`) & verified Google Maps Embed URL
- Official school office hours (`openingHoursSpecification`)
- Confirmed school medium (`English` / `Hindi` / bilingual) & board affiliation
- Official social profile URLs (`sameAs`)
