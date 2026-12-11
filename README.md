# A & A Business School website

A static website with 7 pages and an English/Kannada toggle, ready to deploy on Netlify.

## Pages
| File | Page |
|---|---|
| index.html | Home |
| about.html | About, Vision, Mission, Values |
| courses.html | 3 phases, roadmap, testing, skills |
| why-ca-cs.html | Why CA & CS together, CA vs CS table, why they feel "impossible" |
| leadership.html | Promoters and faculty |
| campus-life.html | Residential life and photo gallery |
| admissions.html | Who can join, process, enquiry/visit form, contact, FAQ |
| thank-you.html | Shown after the form is submitted |

## Things to fill in later
1. **Contact details**: filled in (11 Dec 2026). To change them, edit `CONFIG` at the top of `js/main.js` **and** the contact block in `admissions.html` (that one is written into the page for Google).
2. **Logo**: currently a text "A&A" mark (`logoHTML()` in `js/main.js`).
3. **Photos**: put images in `images/` and replace the dashed `.ph` placeholder boxes (about, campus-life, leadership avatars).
4. **Kannada text**: have a native speaker review it before going live. Every Kannada line sits next to its English version, marked `lang="kn"`.

## Deploy to Netlify
1. Go to https://app.netlify.com/drop and drag the whole `aa-business-school` folder in. (Alternatively, push it to GitHub and connect the repo.)
2. **Forms**: in Site configuration → Forms, enable form detection, then redeploy. Under Forms → Form notifications, add an email notification for the `enquiry` form.
3. **Domain (GoDaddy)**: in Netlify go to Domain management → Add a domain, then in GoDaddy DNS set:
   - `A` record, host `@` → `75.2.60.5`
   - `CNAME` record, host `www` → `<your-site>.netlify.app`

   Netlify issues the HTTPS certificate automatically once DNS has propagated.

## SEO already in place
- A unique title and description on every page, aimed at searches like "CA CS after SSLC", "PU Commerce Mandya" and "Pandavapura"
- Canonical URLs on https://busyschool.net, plus Open Graph/Twitter tags with a share image (`images/og-image.jpg`) for WhatsApp/Facebook previews
- Structured data: EducationalOrganization + LocalBusiness (address, map pin, phones, founders) on Home, and FAQPage on Admissions
- `robots.txt`, `sitemap.xml`, favicon, `404.html`

After the domain is live, add the site in **Google Search Console** and submit `https://busyschool.net/sitemap.xml`. Also create or claim the **Google Business Profile** for the campus pin and link it to the site; that matters most for local searches.
