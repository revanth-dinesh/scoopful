# Scoopful franchise page: how to add it to scoopful.in

## What's in this folder
- `franchise.html`: the franchise page
- `img/`: images used by the page (14 photos, the logo and the social preview image)
- `img/menu/`: 31 product photos (single scoops and sundaes) for the "What your parlour will serve" gallery, compressed for the web
- `downloads/`: the four public PDF guides (including the Founding Partner Programme)

## Upload
Upload `franchise.html`, `img/` (including the `img/menu/` folder) and `downloads/` to the root of the website, next to `index.html`.
If your site already has an `img/` folder, merge the files into it. None of the file names clash with the existing site.

The page will then be live at **https://scoopful.in/franchise.html**.

## Add a link from the homepage
In `index.html`, add this inside the nav links list:

    <a href="franchise.html">Franchise</a>

In the Partners section, you can also add a button:

    <a class="btn" href="franchise.html">Explore franchising</a>

## Add to sitemap.xml

    <url><loc>https://scoopful.in/franchise.html</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>

## Updating the numbers later
Replace the PDFs in `downloads/` and keep the same file names. That way, links already shared keep working.
