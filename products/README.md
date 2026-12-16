# AI Playbook Academy product catalog

This folder contains public product detail pages and machine-readable product information for Stafford Riley Publishing.

| Product | Price | Product page |
|---|---:|---|
| AI Job Search Playbook | $29.99 USD | https://staffordrileypublishing.org/products/ai-job-search-playbook.html |
| Prompt to Hire | $19.99 USD | https://staffordrileypublishing.org/products/prompt-to-hire.html |
| AI Job Search Bundle | $39.99 USD | https://staffordrileypublishing.org/products/ai-job-search-bundle.html |

Checkout uses the existing Stripe Payment Links. Do not modify live Stripe prices, products, or payment links from this repository.

## OpenAI product discovery feed

Hosted JSONL feed: https://staffordrileypublishing.org/products/openai-product-feed.jsonl

The feed is a discovery-feed draft using the currently documented stable file-upload fields. Each record includes a stable item ID, public product URL, brand, seller, image URL, price, explicit availability, and US market fields.

**Do not submit the feed yet.** The current image assets are temporary SVG graphics. OpenAI's stable file-upload schema calls for a direct product image URL such as JPEG or PNG. Replace these temporary graphics with the actual book-cover images, publish them as public JPEG or PNG files, update the three feed image URLs, and validate the feed in the merchant portal before submission. The bundle image should show both actual book covers together.

The feed supports discovery only. It does not create carts, process payments, or guarantee product placement. Upload it through the merchant/business portal if Stafford Riley Publishing is approved and the portal is available to the account.

## Maintenance rules

1. Keep prices synchronized with the live Stripe checkout and product pages.
2. Never invent reviews, ratings, testimonials, endorsements, or performance claims.
3. Keep product item IDs stable.
4. Update the feed whenever product details, price, availability, or product URLs change.
5. Confirm the live Stripe checkout before changing any purchase URL.
6. Do not commit Stripe secret keys, webhook secrets, customer data, or private download files.
