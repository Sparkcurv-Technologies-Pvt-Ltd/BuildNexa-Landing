---
title: How to write a BuildNexa blog post
description: A sample post that shows every piece of formatting the blog supports. It is a draft, so it never appears on the live site.
date: 2026-12-03
author: BuildNexa Team
tags: guide, example
draft: true
---

This file is a working example. Copy it, change the text at the top and the body, and set `draft: false` when the post is ready to go live.

## Start with the point

Open with the answer the reader came for. Search engines and AI answer engines both read the first paragraph and the headings, so say what the post covers in plain words.

## What you can use

Headings use `##` for sections and `###` for sub-sections. Each `##` heading also appears in the "On this page" list beside the post once there are three or more.

### Text and links

Write **bold** for emphasis and *italic* for terms. Link to other BuildNexa pages like [RA billing](/ra-billing) or [procurement](/procurement), and to outside sources like [the GST portal](https://www.gst.gov.in/). Outside links open in a new tab.

### Lists

- A bullet list for options that have no order
- Keep each item short
- One idea per line

1. A numbered list for steps
2. Put the step in the first few words
3. Finish with what the reader should see

### A quote

> One system of record, from the site to the ledger.

### A table

| Document | Created by | Becomes |
|---|---|---|
| Indent | Site team | Purchase requisition |
| Purchase order | Procurement | Goods receipt note |
| Goods receipt note | Stores | Purchase bill |

### A picture

Put the image file in `public/assets/blog/` and write `![A short description of the picture](/assets/blog/my-picture.webp)`. The description is read aloud to people who cannot see the picture and is used by search engines.

### Code

```
Indent -> PR -> RFQ -> PO -> GRN -> Bill -> Payment
```

## Finish with a next step

End by pointing the reader to the page or the conversation that helps them next. A "Start the conversation" button is added under every post automatically.
