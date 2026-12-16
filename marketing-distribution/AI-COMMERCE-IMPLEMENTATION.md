# AI Playbook Academy: AI commerce and discovery implementation

## Implemented in this repository

- Three public, indexable product detail pages.
- Product-specific canonical URLs, metadata, and social-sharing cards.
- Schema.org Product and Offer JSON-LD on each product page.
- Temporary SVG graphics are in place for page layout only. They are not final product photography and are not suitable as the feed's final image assets. Actual book-cover images are still required.
- OpenAI product discovery JSONL feed at /products/openai-product-feed.jsonl.
- Publisher and product reference file at /llms.txt.
- Updated product catalog maintenance documentation.
- Academy storefront updated with canonical/social metadata, CollectionPage/ItemList structured data, and links from each product card to its dedicated detail page.
- Existing Stripe Payment Links retained exactly as found in academy.html.
- Existing prices retained: $29.99, $19.99, and $39.99.
- No Stripe secret keys, private credentials, or customer data added.

## Required owner actions outside GitHub

1. Review product descriptions and confirm they accurately describe the actual downloadable files and bundle contents.
2. Confirm the digital delivery process and refund terms. Do not rely on the website copy as a substitute for the terms displayed in Stripe checkout.
3. Confirm current Stripe prices and payment links in the Stripe Dashboard. This repository cannot inspect private Stripe account configuration.
4. Apply for ChatGPT product discovery at https://chatgpt.com/merchants/ and complete merchant identity verification.
5. Before submitting, replace the temporary SVG graphics with actual public JPEG or PNG book-cover images and update the feed image_url fields. OpenAI's stable feed schema specifies a direct product image URL such as JPEG or PNG.
6. If approved, submit the hosted feed URL: https://staffordrileypublishing.org/products/openai-product-feed.jsonl
7. Review feed validation results in the merchant portal and correct any requested fields.
8. Register and verify the domain in Google Search Console and submit https://staffordrileypublishing.org/sitemap.xml.
9. Verify the new pages after GitHub Pages deployment.
10. Test each Stripe checkout only when the owner chooses. No test purchases were made.

## Scope limits

- Publishing a product feed does not guarantee inclusion, ranking, or recommendation in ChatGPT.
- The OpenAI feed is for product discovery. It does not implement checkout or authorize agents to charge customers.
- Stripe Agentic Commerce access depends on Stripe's current product availability, eligibility, and account configuration. No Stripe account settings were changed.
- No claim is made that Google, ChatGPT, Gemini, or Perplexity has indexed or recommended these products.
- Existing Grade 3 Reading Mastery and other SRP publishing sections were not removed or rewritten.

## Official references

- OpenAI merchant program: https://chatgpt.com/merchants/
- OpenAI product feed submission: https://developers.openai.com/commerce/guides/submit-product-feeds
- OpenAI stable product feed schema: https://learn.chatgpt.com/commerce/specs/file-upload/products
- Stripe Agentic Commerce: https://stripe.com/use-cases/agentic-commerce
