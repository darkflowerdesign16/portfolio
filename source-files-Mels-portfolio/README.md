# Melentha Bisetty — Portfolio

A static portfolio site: a landing page (`public/index.html`) and four case study pages in `public/work/`.

## Adding images to case studies

1. Put your image files in `public/images/` (for example `online-payments-journey.png`).
2. In the case study page, find the placeholder block marked with a comment
   (`<div class="ph">…</div>`) and replace it with an image tag:

   ```html
   <img src="/images/online-payments-journey.png" alt="Short description of the image">
   ```

The caption underneath (`<figcaption>`) can stay as it is or be edited.
