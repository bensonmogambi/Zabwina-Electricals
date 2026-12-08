# Launch checklist: Zabwina Electricals website

Anything still to be replaced shows on the page with a **dashed yellow outline**.
Replace it with the real detail, then delete `class="ph"` from that tag.

## 1. Details to get from him (must be exact: clients and tender committees check them)
- [ ] Engineers Board of Kenya registration number
- [ ] NCA registration category, **or remove the line** if he has none
- [ ] Kenya Power / REREC accreditation, **or remove** if he has none
- [ ] His full name as it should appear ("Eng. ...")
- [ ] Trust strip figures: years in business, projects completed (only true numbers)
- [ ] Phone, WhatsApp number and email: top of `script.js` (`CONFIG`)
- [ ] Office location
- [ ] Facebook / Instagram links, or remove that line from the footer
- [ ] Confirm the domain (e.g. zabwina.co.ke) is registered and the email works

## 2. Photos
- [ ] His own photo for the About section: save as `images/engineer.jpg` and replace the
      `photo-placeholder` block in `index.html` with
      `<img src="images/engineer.jpg" alt="Eng. Name, Zabwina Electricals">`
- [ ] 3–4 real completed jobs for **Recent Projects**, with name, location and what was done.
      Until then, delete that section: stock photos must not be presented as his work
- [ ] Hero photo: a real photo of his team at work, when he has one (`images/hero.jpg`)
- [ ] Product photos on a plain white background (the drawings are stand-ins)

Phone photos are fine. Keep each under about 300 KB.

## 3. Prices and terms he must set
- [ ] Product prices: `PRODUCTS` in `script.js`. Do the prices include VAT?
- [ ] Estimator rates per room: `RATES` in `script.js` (the current numbers are samples)
- [ ] Maintenance plan prices and call-out times (hours)
- [ ] What "minor repairs" covers (the parts limit in KES)

## 4. Going live
- [ ] Check it on a real phone
- [ ] Host it on Netlify or Vercel (free): drag the whole folder onto app.netlify.com/drop
- [ ] Connect the domain
- [ ] Add a Google Business Profile that links to the site

## Later
- Testimonials section (real client reviews only)
- Swahili version
- Private dashboard: tenders, bid tracker, leads
