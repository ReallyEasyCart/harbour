# Harbour

A REC+ storefront template for the "Harbour Home" demo store. It is a thin child of
[rivendell](https://github.com/ReallyEasyCart/rivendell): anything not in this folder comes from rivendell,
then `responsive-base`.

## What it overrides

| File | Why |
| --- | --- |
| `template_config.json` | `"extends": "rivendell"` |
| `scss/vars.scss` | Colours, fonts and layout width. Start here to restyle it. |
| `scss/harbour.scss` + `scss/harbour/*` | Everything else: header, footer, product card and page styles |
| `css/site.css.twig` | Loads rivendell's `site.scss`, then `harbour.scss` |
| `html/main.html.twig` | Adds the Outfit and Inter fonts |
| `html/sections/header.html.twig` | Announcement bar, search, basket total, category menu, phone icons and menu drawer |
| `html/sections/menu.html.twig` | Menu links, with the back and "View all" rows the phone drawer's sub menus need |
| `html/sections/footer.html.twig` | Link columns, and the address, phone and email with their icons |
| `html/store/product.html.twig` | Extends responsive-base's product card: its own badge, a bigger picture, the name without the code, and a stock note under the price |
| `html/store/product_info.html.twig` | Extends responsive-base's product page: the product code above the name, the short description under the price, and what a set is made of |
| `html/store/product_info/product_tags.html.twig` | Vehicle fitment as one row per vehicle |
| `html/blog/category.html.twig` | Journal categories as a row of pills |
| `html/blog/item.html.twig` | Journal post card: category, date, title and a line about it |
| `js/site.js.twig` + `js/harbour.js` | Phone menu drawer and search |

## Using it

Clone into `views/harbour` of a REC+ install that has `views/rivendell`, then make it live in
Admin > Templates. The demo seeder (`make db-seed-demo`) does both.

Only existing slice types are used, so pages built for Harbour still render on rivendell.
