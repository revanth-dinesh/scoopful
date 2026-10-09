# Scoopful website: homepage + franchise page

## What's in this folder
- `index.html`: the redesigned homepage (replaces the current one)
- `franchise.html`: the franchise page
- `img/`: parlour images, logo and social preview image used by the franchise page
- `img/home/`: the homepage hero and "How it's made" photos
- `img/menu/`: 31 product photos (single scoops and sundaes), used by both pages
- `downloads/`: the four public PDF guides

## Upload
Upload everything in this folder to the root of the website, replacing the old `index.html`.
If your site already has an `img/` folder, merge the files into it. None of the file names clash.
Your existing `/assets/` folder (favicons, social-preview.png), `privacy-policy.html` and `terms.html` stay as they are.

## Before you publish
- The contact form still needs your Web3Forms access key: replace `YOUR_ACCESS_KEY_HERE` in `index.html`.
- Analytics still uses the placeholder `G-XXXXXXXXXX`: replace it with your GA4 Measurement ID.

## Add to sitemap.xml

    <url><loc>https://scoopful.in/franchise.html</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>

## Updating the numbers later
Replace the PDFs in `downloads/` and keep the same file names. That way, links already shared keep working.
