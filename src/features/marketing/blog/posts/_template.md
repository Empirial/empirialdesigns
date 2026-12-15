---
# HOW TO ADD AN ARTICLE
# 1. Copy this file into this folder (src/features/marketing/blog/posts).
#    Name the copy after the article, in lowercase words joined by hyphens,
#    for example: how-much-does-a-website-cost.md. The name becomes the web
#    address: /blog/how-much-does-a-website-cost
#    Files starting with "_" (like this one) are never published.
# 2. Fill in the lines below. title, description and date are required.
#    description is what Google shows under the title: keep it under 160 characters.
#    image is optional: a picture in the public folder, e.g. /marketing/referral.jpg
#    author is optional: it defaults to Lufuno Mphela.
# 3. Write the article under the second --- line. You can use:
#    ## Section heading   ### Smaller heading   - list item   1. numbered item
#    **bold**   *italic*   [link text](/contact)   > quote
# 4. Commit and push to main. Vercel builds the site, the article appears on
#    /blog, gets its own page, and is added to the sitemap automatically.
#    The blog link in the footer appears once the first article exists.
# A mistake in these lines (e.g. a missing date) stops the build, and the
# live site stays as it was until it is fixed.
title: Your article title
description: One or two sentences about the article, under 160 characters.
date: 2026-12-20
author: Lufuno Mphela
image: /marketing/websites-that-sell.jpg
---

Opening paragraph.

## A section heading

Text for this section, with a [link to get a quote](/contact).

- A point
- Another point
