# BLUEMAX COLLECTION LLP
Open index.html in a modern browser. No build, backend, API keys or paid assets. The Three.js r160 CDN needs internet access. CSS provides an offline preview. PNG transparency determines the foil mask. Artwork stays local.

## Prices and quotes
Edit CONFIG at the top of app.js. Each SKU row contains title, description, three EUR unit prices for 100–299, 300–999 and 1000+ units, and space-separated image names. Keep the row order for section mapping. Both pages use these values. FOB and DDP require a manually supplied total surcharge for the order. Enter origin/loading for FOB or all inclusive delivery, duty and tax additions for DDP. Reconfirm rates, HS classification and samples before contracting. WhatsApp and email open drafts.

## Photography
Replace WebP files in assets/images using the same filenames and proportions. Adjust spots in app.js if details move. Python PDFium page renders and crops were used. No requested product images missing.
- Corporate highlight PDF pages 1–10 map to k0–k9. Contents interpreted from kit photos. The last two concepts are excluded because their codes are reserved for factory goods.
- Ladies PDF pages 1–15 map to b0–b14. Colour switching selects the corresponding SKU.
- Unbranded flat lay PDF pages 1–28 map to f0–f27. Page 5 is the interior view of the zip case. BM-REF codes are provisional catalogue references. Replace null with a three-number price array to enable calculations.
Use catalogue.html and Print / Save PDF with A4 portrait, scale 100%, browser headers and footers off.

## Free static deployment
Unzip first. Publish the contents of bluemax-site, with index.html at the root.
- GitHub Pages: create a public repository on GitHub Free, upload the contents to main, then Settings → Pages → Deploy from a branch → main / (root) → Save. Use the included github.io address.
- Cloudflare Pages: in Workers & Pages create a Pages project with Direct Upload. Upload the site folder and deploy using the included pages.dev address.
No custom domain required. Stay within free plan limits. Test the hosted preview, print, logo and contact links before sharing.
