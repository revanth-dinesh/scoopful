/**
 * Scoopy: Scoopful's website assistant.
 *
 * Fully scripted. It runs entirely in the visitor's browser: no backend, no accounts,
 * no API keys, no cost. It only says what is written in this file, so it cannot make up
 * a price. Anything it does not know goes to WhatsApp.
 *
 * Add to any page, just before </body>:
 *   <script src="assets/scoopy.js" defer></script>
 *
 * KEEP IT CURRENT: when the menu, prices, hours or outlets change, edit the data and the
 * ANS texts below.
 */
(function () {
  'use strict';
  if (window.__scoopyLoaded) return;
  window.__scoopyLoaded = true;

  var WA = 'https://wa.me/919019414130';
  var SITE = /^https?:$/.test(location.protocol) ? location.origin : 'https://scoopful.in';
  var STORE_KEY = 'scoopy_chat_v2';
  var LINK_HOSTS = ['wa.me', 'maps.app.goo.gl', 'www.scoopful.in', 'scoopful.in', 'revanthdinesh.info', 'www.revanthdinesh.info', 'share.google'];
  var GREETING = "Hi, I'm Scoopy, Scoopful's assistant. Tap a topic or type a question. For orders, WhatsApp is the surest route.";

  /* ------------------------------------------------------------------ data */

  var SCOOPS = [
    { t: 'scoop', n: 'Vanilla', tier: 'Classic', p: 100, a: ['vanilla'] },
    { t: 'scoop', n: 'Cookies N Cream', tier: 'Classic', p: 100, a: ['cookies n cream', 'cookies and cream', 'cookie and cream', 'cookies cream', 'oreo'] },
    { t: 'scoop', n: 'Jackfruit', tier: 'Classic', p: 100, a: ['jackfruit', 'jack fruit'] },
    { t: 'scoop', n: 'Sitaphal', tier: 'Classic', p: 100, a: ['sitaphal', 'sitafal', 'seetaphal', 'custard apple'] },
    { t: 'scoop', n: 'Belgian Chocolate', tier: 'Signature', p: 110, a: ['belgian chocolate', 'belgian choco', 'belgian', 'chocolate', 'choco'] },
    { t: 'scoop', n: 'Mango Alphonso', tier: 'Signature', p: 110, a: ['mango alphonso', 'alphonso', 'mango'] },
    { t: 'scoop', n: 'Chocolate Roasted Almond', tier: 'Signature', p: 110, a: ['chocolate roasted almond', 'choco roasted almond', 'choco almond', 'roasted almond', 'almond'] },
    { t: 'scoop', n: 'Pistachio', tier: 'Special', p: 120, a: ['pistachio', 'pista'] },
    { t: 'scoop', n: 'Rasmalai', tier: 'Special', p: 120, a: ['rasmalai', 'ras malai'] },
    { t: 'scoop', n: 'Kundha', tier: 'Special', p: 120, a: ['kundha', 'kunda'] },
    { t: 'scoop', n: 'Red Velvet', tier: 'Special', p: 120, a: ['red velvet'] },
    { t: 'scoop', n: 'Butterscotch', tier: 'Classic', p: 100, a: ['butterscotch', 'butter scotch'] }
  ];
  var SUNDAES = [
    { t: 'sundae', n: 'Classic Vanilla Bean', tier: 'Classic', mini: 150, reg: 180, a: ['classic vanilla bean', 'vanilla bean', 'vanilla'] },
    { t: 'sundae', n: 'Cookie Crumble', tier: 'Classic', mini: 150, reg: 180, a: ['cookie crumble', 'cookies crumble'] },
    { t: 'sundae', n: 'Jackfruit Delight', tier: 'Classic', mini: 150, reg: 180, a: ['jackfruit delight', 'jackfruit'] },
    { t: 'sundae', n: 'Royal Dry Fruit', tier: 'Classic', mini: 150, reg: 180, a: ['royal dry fruit', 'dry fruit', 'dryfruit'] },
    { t: 'sundae', n: 'Oreo KitKat', tier: 'Classic', mini: 150, reg: 180, a: ['oreo kitkat', 'oreo kit kat', 'kitkat', 'kit kat', 'oreo'] },
    { t: 'sundae', n: 'Mango Raspberry', tier: 'Signature', mini: 170, reg: 200, a: ['mango raspberry', 'raspberry', 'mango'] },
    { t: 'sundae', n: 'Classic Duo', tier: 'Signature', mini: 170, reg: 200, a: ['classic duo', 'duo'] },
    { t: 'sundae', n: 'Oreo Choco Storm', tier: 'Signature', mini: 170, reg: 200, a: ['oreo choco storm', 'choco storm', 'oreo'] },
    { t: 'sundae', n: 'Pistachio Royale', tier: 'Special', mini: 190, reg: 220, a: ['pistachio royale', 'royale', 'pistachio'] },
    { t: 'sundae', n: 'Almond Fudge Crunch', tier: 'Special', mini: 190, reg: 220, a: ['almond fudge crunch', 'almond fudge', 'fudge crunch', 'almond'] },
    { t: 'sundae', n: 'Cookie Almond Delight', tier: 'Special', mini: 190, reg: 220, a: ['cookie almond delight', 'cookie almond', 'almond'] }
  ];
  var SIX = { t: 'six', n: 'Six Wonders', a: ['six wonders', '6 wonders', 'sixwonders'] };
  var ITEMS = SCOOPS.concat(SUNDAES, [SIX]);

  /* ----------------------------------------------------------- link helpers */

  function wa(text) { return WA + '?text=' + encodeURIComponent(text); }
  function waLink(label, text) { return '[' + label + '](' + wa(text) + ')'; }
  var WA_GENERAL = waLink('Chat on WhatsApp', "Hi Scoopful! I'd like to know more about your flavours and pricing.");
  function waAbout(label, topic) { return waLink(label, "Hi Scoopful! I'm interested in " + topic + '.'); }

  /* --------------------------------------------------------------- answers */

  var MAIN = ['Menu & prices', 'Our outlets', 'How to order', 'Partner with us', 'Allergies & diet', 'ScoopfulCares', 'Talk to a person'];

  var ANS = {
    main: { t: 'What would you like to know?', c: MAIN },
    greet: { t: 'Hi! What would you like to know?', c: MAIN },
    thanks: { t: "You're welcome. Anything else?", c: MAIN },
    fallback: {
      t: "I don't have an answer for that. I only know what's on this site, so WhatsApp is the best place to ask: " + WA_GENERAL + '\nOr tap a topic below.',
      c: MAIN
    },

    menu: {
      t: 'Our menu has three parts:\n- Scoops, ₹100 to ₹120\n- Sundaes, Mini from ₹150 and Regular from ₹180\n- Six Wonders, ₹699 (six flavours in one 700 ml cup)\nEverything is served in cups, not cones. Tap one for details, or type a flavour name to get its price.\n[Open the full menu with photos and allergens]({site}/menu.html) | [Download the menu (PDF)]({site}/assets/Scoopful-Menu.pdf)',
      c: ['Scoops', 'Sundaes', 'Six Wonders', 'New flavours', 'Sugar-free & jars', 'Main menu']
    },
    scoops: {
      t: 'Scoops (single scoop, 250 ml cup):\n- Classic ₹100: Vanilla, Cookies N Cream, Jackfruit, Sitaphal, Butterscotch\n- Signature ₹110: Belgian Chocolate, Mango Alphonso, Chocolate Roasted Almond\n- Special ₹120: Pistachio, Rasmalai, Kundha, Red Velvet',
      c: ['Sundaes', 'Six Wonders', 'How to order', 'Main menu']
    },
    sundaes: {
      t: 'Sundaes (450 ml cup). Mini has 2 scoops, Regular has 3.\n- Classic, Mini ₹150 / Regular ₹180: Classic Vanilla Bean, Cookie Crumble, Jackfruit Delight, Royal Dry Fruit, Oreo KitKat\n- Signature, ₹170 / ₹200: Mango Raspberry, Classic Duo, Oreo Choco Storm\n- Special, ₹190 / ₹220: Pistachio Royale, Almond Fudge Crunch, Cookie Almond Delight',
      c: ['Scoops', 'Six Wonders', 'How to order', 'Main menu']
    },
    six: {
      t: 'Six Wonders is ₹699 for one 700 ml cup: Vanilla, Belgian Chocolate, Pistachio, Mango Alphonso, Rasmalai and Chocolate Roasted Almond, finished with mixed nuts and sauces. Built for sharing.\n' + waLink('Order Six Wonders on WhatsApp', "Hi Scoopful! I'd like to order Six Wonders."),
      c: ['Scoops', 'Sundaes', 'Main menu']
    },
    newf: {
      t: 'Red Velvet (Special scoop, ₹120) and Butterscotch (Classic scoop, ₹100) were added to the menu in October 2026.\n' + waLink('Order on WhatsApp', "Hi Scoopful! I'd like to order Red Velvet and Butterscotch."),
      c: ['Scoops', 'Menu & prices', 'Main menu']
    },
    sugarfree: {
      t: "We make a sugar-free range, plus individual jars and popsicles (Belgian Bliss, Choco Classic, Cookie Crave). What's in stock changes, so please ask on WhatsApp which flavours are available.\nWe can't say sugar-free suits any medical condition. If that matters, please check with your doctor first.\n" + waLink('Ask about sugar-free', "Hi Scoopful! Which sugar-free flavours do you have right now?"),
      c: ['Allergies & diet', 'How to order', 'Main menu']
    },
    allergy: {
      t: "Our ice creams contain dairy, and several contain nuts. I can't promise anything about allergies, ingredients or dietary needs from here, so please confirm on WhatsApp or with the staff at the outlet before ordering.\n" + waLink('Ask on WhatsApp', "Hi Scoopful! I have a question about ingredients and allergens."),
      c: ['Sugar-free & jars', 'Menu & prices', 'Talk to a person', 'Main menu']
    },
    recommend: {
      t: "Going by our own outlet sales from August to November 2026, the most ordered scoops are Belgian Chocolate, Cookies N Cream, Sitaphal, Kundha and Chocolate Roasted Almond. The most ordered sundaes are Oreo KitKat, Royal Dry Fruit and Mango Raspberry. Taste is personal, though, so browse the menu or ask on WhatsApp what's good right now.",
      c: ['Scoops', 'Sundaes', 'Six Wonders', 'Main menu']
    },
    notmenu: {
      t: "That isn't on the Scoopful menu I have. You can see everything I know about under Menu & prices, or ask on WhatsApp.\n" + WA_GENERAL,
      c: ['Menu & prices', 'Main menu']
    },
    cups: { t: 'Everything is served in cups, not cones.', c: ['Menu & prices', 'Our outlets', 'Main menu'] },
    whipped: { t: "We don't serve whipped cream on anything.", c: ['Menu & prices', 'Main menu'] },
    offers: {
      t: "I can't see current offers from here. Please ask on WhatsApp or check Instagram @Scoopfulicecream.\n" + WA_GENERAL,
      c: ['How to order', 'Contact details', 'Main menu']
    },

    order: {
      t: "I can't take orders or payments in this chat. The surest way to order is WhatsApp: " + waLink('Order on WhatsApp', "Hi Scoopful! I'd like to place an order.") + "\nOr visit us inside 1966 - The Mumbai Cafe at Sahakarnagar, Sarjapur or Basavanagudi. Some outlets are also on delivery apps, but I don't have live links, and app prices can be higher than in-store prices.",
      c: ['Our outlets', 'Menu & prices', 'Main menu']
    },

    outlets: {
      t: "We're live at three outlets, all inside 1966 - The Mumbai Cafe:\n- Sahakarnagar\n- Sarjapur (Sarjapur Road)\n- Basavanagudi (newest)\nAll three are open daily, 9am to 11pm. More are planned across Bengaluru, with no dates yet. Which outlet would you like?\n[See all outlets]({site}/#locations)",
      c: ['Sahakarnagar', 'Sarjapur', 'Basavanagudi', 'Opening hours', 'Coming soon', 'Main menu']
    },
    sahakarnagar: {
      t: "Sahakarnagar: 1417, Ground Floor, B Block, 13th Main Road, Near Kleidsys Technologies Pvt Ltd, Sahakara Nagar, inside 1966 - The Mumbai Cafe. Open daily, 9am to 11pm.\n[Directions](https://maps.app.goo.gl/Y1kCEeNxEKq9Fuwf6) | [Outlet page]({site}/sahakarnagar.html)",
      c: ['Opening hours', 'Our outlets', 'How to order', 'Main menu']
    },
    sarjapur: {
      t: "Sarjapur is on Sarjapur Road, inside 1966 - The Mumbai Cafe. Open daily, 9am to 11pm.\n[Directions](https://maps.app.goo.gl/oybdThoEJsd9X21X8) | [Outlet page]({site}/sarjapur.html)",
      c: ['Opening hours', 'Our outlets', 'How to order', 'Main menu']
    },
    basavanagudi: {
      t: 'Basavanagudi is our newest outlet, inside 1966 - The Mumbai Cafe. Open daily, 9am to 11pm.\n[Directions](https://maps.app.goo.gl/d9NchxGLFNveLQxc6) | [Outlet page]({site}/basavanagudi.html)',
      c: ['Opening hours', 'Our outlets', 'How to order', 'Main menu']
    },
    rajajinagar: {
      t: 'Our original Rajajinagar shop is currently closed. Rajajinagar is on the list of planned outlets, with no date yet.',
      c: ['Our outlets', 'Coming soon', 'Main menu']
    },
    hours: {
      t: 'All three outlets (Sahakarnagar, Sarjapur and Basavanagudi) are open daily, 9am to 11pm.',
      c: ['Our outlets', 'How to order', 'Main menu']
    },
    comingsoon: {
      t: "More outlets are planned: Indiranagar, Koramangala, Brookfield, Munnekollal, JP Nagar, BTM Layout, HSR Layout, Jayanagar, Vasanth Nagar, Chandra Layout, Kammanahalli and Rajajinagar. There are no dates yet.\nWant us in your area sooner? " + waLink('Tell us on WhatsApp', "Hi Scoopful! I'd love to see a Scoopful outlet in my area."),
      c: ['Our outlets', 'Contact details', 'Main menu']
    },

    partner: {
      t: 'We work with cafés, distributors, retailers, franchisees, hotels and restaurants, and white-label clients. Which one are you interested in?\n[See all partner programmes]({site}/#partners)',
      c: ['Café programme', 'Distributor & retail', 'Franchise', 'HORECA & B2B', 'White label', 'Main menu']
    },
    cafe: {
      t: 'Café programme: Scoopful places its ice cream in your café under a revenue-share model. We install and stock a branded freezer, your POS bills the customer, and we settle weekly with a SKU-wise report. You invest nothing, and there is a 30-day exit clause. A wholesale option also exists. Full terms are shared on WhatsApp.\n[Café partnership page]({site}/cafe-partnership.html) | [Café brochure (PDF)]({site}/assets/Scoopful-Cafe-Partnership-Brochure.pdf)\n' + waAbout('Enquire on WhatsApp', 'the Cafe Programme'),
      c: ['Partner with us', 'Contact details', 'Main menu']
    },
    distributor: {
      t: 'Partner tiers:\n- Retail Partner: 20% margin, minimum purchase ₹20,000\n- Distributor: 30% margin, minimum ₹50,000, exclusive territory\n- Superstocker: 50% margin, minimum ₹2,00,000\n[Distribution page]({site}/distributor.html) | [Distributor brochure (PDF)]({site}/assets/Scoopful-Distributor-Brochure.pdf)\n' + waAbout('Apply on WhatsApp', 'becoming a distributor'),
      c: ['Partner with us', 'Contact details', 'Main menu']
    },
    franchise: {
      t: "Franchise parlours come in two models: FOCO (you invest, we run it) and FOFO (you run it with our system). Founding Partner outlets are open on special terms: 12 slots until 31 March 2027, either a food court counter at ₹7.6L–₹8.4L or a QSR scoop bar at ₹8.9L–₹9.9L, all-in including the rent deposit. Full parlours of 500 sq ft and up are also available. The guides give the fee, setup estimate and payback for each, including a conservative case. These are estimates, not promises.\n[Franchise page]({site}/franchise.html) | [Partner Guide (PDF)]({site}/downloads/scoopful-franchise-partner-guide-2026.pdf)\n" + waAbout('Enquire about a franchise', 'a Franchise'),
      c: ['Partner with us', 'Contact details', 'Main menu']
    },
    horeca: {
      t: 'HORECA and B2B: handcrafted ice cream in 4 litre tubs, 12 flavours across Classic, Premium and Signature tiers (mix any flavours). The minimum order is 3 tubs, and the price per tub falls as the order grows (3–5, 6–15 and 16+ tubs). Prices exclude GST, which is added on the invoice. Tubs are delivered in a refrigerated vehicle anywhere in Bengaluru, with delivery charges confirmed per order. You can pay on delivery, and regular accounts can be billed monthly. Event catering, live scoop stations and corporate gifting are available too. Ask for the price list on WhatsApp.\n[HORECA page]({site}/horeca.html) | [HORECA brochure (PDF)]({site}/assets/Scoopful-HORECA-Brochure.pdf) | [Corporate & events page]({site}/b2b.html)\n' + waLink('Ask for the B2B price list', "Hi Scoopful! I'd like the B2B price list."),
      c: ['Partner with us', 'Contact details', 'Main menu']
    },
    whitelabel: {
      t: 'White label: we manufacture under your brand, with custom branding, from a minimum of 500 L of base mix, split across flavours as you choose. We can give you Scoopful\'s existing products to taste, but we do not make custom samples. An NDA is available. Details are on WhatsApp.\n[White label page]({site}/white-label.html) | [White label brochure (PDF)]({site}/assets/Scoopful-White-Label-Brochure.pdf)\n' + waAbout('Discuss white label', 'White Label'),
      c: ['Partner with us', 'Contact details', 'Main menu']
    },
    branding: {
      t: 'Custom branding (your logo on cups, tubs or packs) is for white-label clients only. Cafés, HORECA and other B2B buyers get Scoopful-branded products.',
      c: ['White label', 'Partner with us', 'Main menu']
    },

    cares: {
      t: 'ScoopfulCares gives free scoops to schools, children\'s homes, hospital communities and underserved communities, mostly through Robin Hood Army events. 10,000+ scoops so far. [Read more]({site}/#cares) Want to be part of an event? ' + waLink('Message us on WhatsApp', "Hi Scoopful! I'd like to know about ScoopfulCares."),
      c: ['Contact details', 'About Scoopful', 'Main menu']
    },
    contact: {
      t: 'WhatsApp or call: +91 90194 14130\nEmail: scoopsnswirlsicecream@gmail.com\nInstagram: @Scoopfulicecream\n' + WA_GENERAL,
      c: ['How to order', 'Our outlets', 'Main menu']
    },
    person: {
      t: 'For a person, WhatsApp is the quickest way: ' + WA_GENERAL,
      c: ['Contact details', 'Main menu']
    },
    founder: {
      t: 'Scoopful was founded by Revanth Dinesh, who bootstrapped it from personal savings. He also consults early-stage founders on operations, growth and brand-building: [Portfolio](https://revanthdinesh.info), or message him on WhatsApp: ' + waLink('Discuss a consultation', "Hi Revanth, I'd like to discuss a consultation."),
      c: ['Contact details', 'About Scoopful', 'Main menu']
    },
    about: {
      t: 'Scoopful makes handcrafted, small-batch ice cream in Bengaluru. We launched on 2 March 2025 and are rated 4.8 on Google from 200+ reviews. We use real Alphonso mango fruit and Van Houten cocoa, and our pistachio has no artificial flavours or colours. Everything is served in cups, not cones.',
      c: ['Menu & prices', 'Our outlets', 'Partner with us', 'Main menu']
    },
    reviews: {
      t: 'We are rated 4.8 on Google from 200+ reviews. [Read them on Google](https://share.google/SEZgqIIKLXwIXUWTM)',
      c: ['About Scoopful', 'Our outlets', 'Main menu']
    },
    jobs: {
      t: "I don't have information on job openings. Please message us on WhatsApp or email scoopsnswirlsicecream@gmail.com.\n" + WA_GENERAL,
      c: ['Contact details', 'Main menu']
    }
  };

  /* Chip label -> answer id */
  var LABEL = {
    'Menu & prices': 'menu', 'Scoops': 'scoops', 'Sundaes': 'sundaes', 'Six Wonders': 'six', 'New flavours': 'newf', 'Sugar-free & jars': 'sugarfree',
    'Our outlets': 'outlets', 'Sahakarnagar': 'sahakarnagar', 'Sarjapur': 'sarjapur', 'Basavanagudi': 'basavanagudi', 'Opening hours': 'hours', 'Coming soon': 'comingsoon',
    'How to order': 'order', 'Partner with us': 'partner', 'Café programme': 'cafe', 'Distributor & retail': 'distributor', 'Franchise': 'franchise',
    'HORECA & B2B': 'horeca', 'White label': 'whitelabel', 'Allergies & diet': 'allergy', 'ScoopfulCares': 'cares', 'Talk to a person': 'person',
    'Contact details': 'contact', 'About Scoopful': 'about', 'Main menu': 'main'
  };

  /* Free-text keywords: [answer id, [[keyword, weight], ...]]. Highest total wins; ties go to the earlier row. */
  var INTENTS = [
    ['sahakarnagar', [['sahakarnagar', 5], ['sahakar nagar', 5], ['sahakara nagar', 5]]],
    ['sarjapur', [['sarjapur', 5]]],
    ['basavanagudi', [['basavanagudi', 5], ['basavangudi', 5], ['basvanagudi', 5]]],
    ['rajajinagar', [['rajajinagar', 5], ['original outlet', 3]]],
    ['notmenu', [['chocolate chip', 7], ['choco chip', 7], ['brownie', 7], ['cake', 7], ['shake', 7], ['milkshake', 7], ['lassi', 7], ['falooda', 7], ['faluda', 7], ['kulfi', 7], ['cheesecake', 7]]],
    ['whipped', [['whipped cream', 6], ['whipped', 5]]],
    ['branding', [['custom branding', 5], ['custom brand', 5], ['branded packaging', 5], ['logo on', 4], ['own logo', 4]]],
    ['whitelabel', [['white label', 5], ['whitelabel', 5], ['private label', 5], ['own brand', 4], ['custom flavour', 4], ['custom flavor', 4], ['oem', 4], ['manufacture', 3], ['manufacturing', 3], ['moq', 3]]],
    ['franchise', [['franchise', 4], ['franchisee', 4], ['open an outlet', 4], ['start an outlet', 4], ['open my own', 3], ['own outlet', 3], ['fofo', 3], ['foco', 3], ['founding partner', 4], ['founding', 3], ['royalty', 3], ['parlour', 2], ['parlor', 2]]],
    ['distributor', [['distributor', 4], ['distribution', 3], ['dealer', 3], ['retail partner', 4], ['superstocker', 4], ['superstockist', 4], ['margin', 3], ['territory', 3], ['reseller', 3], ['retailer', 3]]],
    ['cafe', [['cafe programme', 6], ['cafe program', 6], ['my cafe', 4], ['our cafe', 4], ['own a cafe', 4], ['cafe owner', 4], ['freezer', 3], ['revenue share', 4], ['wholesale', 3], ['stock your', 3], ['sell your', 3], ['cafe', 1]]],
    ['horeca', [['horeca', 5], ['b2b', 5], ['bulk', 7], ['tubs', 3], ['4l', 3], ['4 litre', 3], ['catering', 3], ['event', 3], ['party', 3], ['corporate', 3], ['office', 2], ['gifting', 3], ['hotel', 2], ['restaurant', 2], ['live scoop', 4], ['minimum order', 3]]],
    ['partner', [['partner', 3], ['partnership', 3], ['tie up', 3], ['collaborate', 3], ['collaboration', 3], ['business with you', 3]]],
    ['allergy', [['allergy', 5], ['allergic', 5], ['allergen', 5], ['nuts', 3], ['peanut', 3], ['gluten', 4], ['egg', 3], ['eggless', 4], ['vegan', 4], ['vegetarian', 3], ['veg', 2], ['non veg', 3], ['dairy', 3], ['lactose', 4], ['ingredients', 3], ['halal', 3], ['jain', 3], ['preservatives', 3]]],
    ['sugarfree', [['sugar free', 5], ['sugarfree', 5], ['sugarless', 5], ['no sugar', 4], ['diabetic', 3], ['diabetes', 3], ['jar', 3], ['jars', 3], ['popsicle', 4], ['take home', 3]]],
    ['newf', [['new flavour', 4], ['new flavor', 4], ['new on the menu', 4], ['whats new', 4], ['what is new', 4], ['latest', 2]]],
    ['scoops', [['scoop', 3], ['single scoop', 4]]],
    ['sundaes', [['sundae', 3]]],
    ['menu', [['menu', 4], ['price', 3], ['pricing', 3], ['cost', 3], ['how much', 4], ['rate', 2], ['flavour', 3], ['flavor', 3], ['what do you have', 4], ['do you have', 2], ['kitna', 3], ['price list', 4]]],
    ['recommend', [['recommend', 4], ['best', 3], ['popular', 4], ['bestseller', 4], ['best seller', 4], ['favourite', 3], ['favorite', 3], ['what should i try', 5], ['suggest', 3], ['must try', 4]]],
    ['cups', [['cone', 4], ['cup', 3], ['waffle', 3]]],
    ['offers', [['offer', 3], ['discount', 4], ['coupon', 4], ['promo', 3], ['loyalty', 4], ['combo', 3], ['deal', 3], ['bogo', 5], ['buy one get one', 5], ['student discount', 5]]],
    ['order', [['order', 3], ['buy', 3], ['delivery', 3], ['deliver', 3], ['swiggy', 4], ['zomato', 4], ['ownly', 4], ['online', 2], ['takeaway', 3], ['pick up', 3], ['pre order', 4], ['preorder', 4]]],
    ['hours', [['timing', 4], ['hours', 4], ['open now', 3], ['opening time', 4], ['closing time', 4], ['what time', 3], ['when do you open', 5], ['till what time', 4], ['open', 2], ['close', 2]]],
    ['comingsoon', [['coming soon', 5], ['planned', 2], ['new outlet', 3], ['expansion', 3], ['open in', 3], ['opening in', 3], ['when will you open', 5], ['will you open', 4], ['come to', 3], ['indiranagar', 3], ['koramangala', 3], ['brookfield', 3], ['munnekollal', 3], ['jp nagar', 3], ['btm', 3], ['hsr', 3], ['jayanagar', 3], ['vasanth nagar', 3], ['chandra layout', 3], ['kammanahalli', 3]]],
    ['outlets', [['outlet', 3], ['location', 3], ['store', 2], ['branch', 3], ['shop', 2], ['visit', 3], ['where', 2], ['near me', 4], ['nearby', 3], ['address', 3], ['directions', 4], ['map', 3], ['find you', 3], ['how to reach', 4], ['dine in', 3]]],
    ['cares', [['free scoop', 4], ['charity', 4], ['donate', 4], ['donation', 4], ['csr', 4], ['robin hood', 5], ['orphanage', 4], ['school', 2], ['hospital', 2], ['cares', 5], ['scoopfulcares', 5], ['underserved', 4], ['give back', 4], ['ngo', 4]]],
    ['contact', [['contact', 4], ['phone', 3], ['number', 3], ['call', 2], ['email', 4], ['mail', 3], ['instagram', 4], ['insta', 4], ['whatsapp', 2], ['whatsapp number', 5], ['reach you', 3], ['get in touch', 5]]],
    ['founder', [['founder', 4], ['revanth', 5], ['owner', 3], ['consult', 4], ['consulting', 5], ['consultation', 5], ['advice', 3], ['mentor', 3], ['start a business', 4], ['ice cream business', 4], ['food business', 4], ['portfolio', 4], ['who started', 4], ['who runs', 3]]],
    ['reviews', [['rating', 4], ['reviews', 4], ['review', 4], ['stars', 3], ['google', 2], ['how good', 3]]],
    ['about', [['about', 3], ['story', 3], ['who are you', 2], ['tell me about', 3], ['handcrafted', 2], ['small batch', 2], ['launched', 3], ['started', 2], ['founded', 3], ['real mango', 3], ['cocoa', 3], ['van houten', 4], ['artificial', 3], ['natural', 3]]],
    ['jobs', [['job', 4], ['jobs', 4], ['career', 4], ['careers', 4], ['hiring', 4], ['vacancy', 4], ['internship', 4], ['work for', 3]]],
    ['person', [['human', 3], ['person', 3], ['agent', 3], ['talk to someone', 4], ['speak to', 3], ['customer care', 3], ['support', 2], ['complaint', 3], ['refund', 3]]],
    ['thanks', [['thanks', 3], ['thank you', 3], ['thx', 3], ['bye', 3], ['goodbye', 3]]],
    ['greet', [['hi', 3], ['hello', 3], ['hey', 3], ['namaste', 3], ['good morning', 3], ['good evening', 3], ['good afternoon', 3]]]
  ];

  /* ---------------------------------------------------------------- engine */

  function norm(s) {
    return ' ' + String(s).toLowerCase().replace(/&/g, ' and ').replace(/\u20b9/g, ' rs ').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  }

  function lev(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length, i, j, prev = [], cur;
    if (Math.abs(m - n) > 1) return 2;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur = [i];
      for (j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }

  // Where does the keyword occur in the padded text? Whole words, simple plurals, and a one-letter typo for long words.
  function locate(n, tokens, kw) {
    var forms = [kw, kw + 's', kw + 'es'], i, p, j, t, q;
    for (i = 0; i < forms.length; i++) {
      p = n.indexOf(' ' + forms[i] + ' ');
      if (p > -1) return { s: p + 1, e: p + 1 + kw.length };
    }
    if (kw.length >= 7 && kw.indexOf(' ') === -1) {
      for (j = 0; j < tokens.length; j++) {
        t = tokens[j];
        if (t.length >= 6 && lev(t, kw) <= 1) { q = n.indexOf(' ' + t + ' '); return { s: q + 1, e: q + 1 + t.length }; }
      }
    }
    return null;
  }

  function findItems(n, tokens) {
    var hits = [], out = [];
    ITEMS.forEach(function (it) {
      it.a.forEach(function (al) {
        var loc = locate(n, tokens, al);
        if (loc) hits.push({ it: it, s: loc.s, e: loc.e });
      });
    });
    // A longer match inside which a shorter one of another item sits wins (e.g. "pistachio royale" beats "pistachio").
    hits = hits.filter(function (h) {
      return !hits.some(function (g) { return g.it !== h.it && g.s <= h.s && g.e >= h.e && (g.e - g.s) > (h.e - h.s); });
    });
    hits.forEach(function (h) { if (out.indexOf(h.it) === -1) out.push(h.it); });
    return out;
  }

  function itemLine(it) {
    if (it.t === 'scoop') return it.n + ': ' + it.tier + ' scoop, ₹' + it.p;
    if (it.t === 'sundae') return it.n + ': ' + it.tier + ' sundae, Mini ₹' + it.mini + ' or Regular ₹' + it.reg;
    return 'Six Wonders: ₹699, one 700 ml cup with six flavours (Vanilla, Belgian Chocolate, Pistachio, Mango Alphonso, Rasmalai and Chocolate Roasted Almond), finished with mixed nuts and sauces.';
  }

  function flavourAnswer(items, n) {
    var wantsSundae = / sundaes? /.test(n), wantsScoop = / scoops? /.test(n), f = items, a, text, name;
    if (wantsSundae && !wantsScoop) { a = items.filter(function (i) { return i.t === 'sundae'; }); if (a.length) f = a; }
    else if (wantsScoop && !wantsSundae) { a = items.filter(function (i) { return i.t === 'scoop'; }); if (a.length) f = a; }
    if (f.length === 1) {
      name = f[0].n;
      text = itemLine(f[0]) + (f[0].t === 'sundae' ? '\n(Mini has 2 scoops, Regular has 3.)' : '') + '\n' + waLink('Order ' + name + ' on WhatsApp', "Hi Scoopful! I'd like to order " + name + '.');
    } else {
      text = "Here's what I found:\n" + f.map(function (i) { return '- ' + itemLine(i); }).join('\n') + '\n' + waLink('Order on WhatsApp', "Hi Scoopful! I'd like to place an order.");
    }
    return { t: text, c: ['Scoops', 'Sundaes', 'How to order', 'Main menu'] };
  }

  function reply(text) {
    var key = LABEL[text], n, tokens, items, best, bestScore, i, s, row, j;
    if (key) return ANS[key];
    n = norm(String(text).slice(0, 200));
    tokens = n.trim().split(' ');
    if (!n.trim()) return ANS.fallback;
    items = findItems(n, tokens);
    best = 'fallback'; bestScore = 1;
    if (items.length) { best = 'flavour'; bestScore = 6; }
    for (i = 0; i < INTENTS.length; i++) {
      row = INTENTS[i]; s = 0;
      for (j = 0; j < row[1].length; j++) if (locate(n, tokens, row[1][j][0])) s += row[1][j][1];
      if (s > bestScore) { best = row[0]; bestScore = s; }
    }
    // Safety first: allergy / dietary / sugar-free questions are never answered with just a price.
    for (i = 0; i < INTENTS.length; i++) {
      if (INTENTS[i][0] !== 'allergy' && INTENTS[i][0] !== 'sugarfree') continue;
      s = 0;
      for (j = 0; j < INTENTS[i][1].length; j++) if (locate(n, tokens, INTENTS[i][1][j][0])) s += INTENTS[i][1][j][1];
      if (s >= 3 && best !== 'notmenu') { best = INTENTS[i][0]; break; }
    }
    if (best === 'flavour') return flavourAnswer(items, n);
    return ANS[best];
  }

  window.__scoopyEngine = { reply: reply };

  /* -------------------------------------------------------------------- UI */

  var CSS = [
    ".scoopy-root{position:fixed;right:20px;bottom:20px;z-index:90;font-family:'Work Sans',system-ui,sans-serif;color:#241209;}",
    '.scoopy-root *{box-sizing:border-box;}',
    '.scoopy-launcher{display:flex;align-items:center;gap:10px;background:#241209;color:#fff4e9;border:none;border-radius:999px;padding:8px 18px 8px 8px;',
    "font:600 15px 'Work Sans',system-ui,sans-serif;cursor:pointer;box-shadow:0 0 0 2px #fff4e9,0 8px 24px rgba(36,18,9,.3);}",
    '.scoopy-launcher:hover{background:#b23611;}',
    '.scoopy-launcher:focus-visible,.scoopy-close:focus-visible,.scoopy-chip:focus-visible,.scoopy-send:focus-visible,.scoopy-input:focus-visible{outline:3px solid #ff6b35;outline-offset:2px;}',
    '.scoopy-avatar{width:36px;height:36px;border-radius:50%;flex:none;display:block;}',
    '.scoopy-panel{position:absolute;right:0;bottom:68px;width:380px;max-width:calc(100vw - 32px);height:min(560px,calc(100vh - 120px));',
    'background:#fff4e9;border:1px solid #ead9c8;border-radius:20px;box-shadow:0 20px 50px rgba(36,18,9,.28);display:none;flex-direction:column;overflow:hidden;}',
    '.scoopy-panel.open{display:flex;}',
    '.scoopy-head{background:#241209;color:#fff4e9;padding:14px 16px;display:flex;align-items:center;gap:12px;}',
    ".scoopy-head .t{font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:18px;line-height:1.1;}",
    '.scoopy-head .s{font-size:12px;color:#d8c9bc;}',
    '.scoopy-close{margin-left:auto;background:none;border:none;color:#fff4e9;font-size:22px;line-height:1;cursor:pointer;padding:6px 10px;border-radius:8px;}',
    '.scoopy-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;}',
    '.scoopy-msg{max-width:90%;padding:10px 14px;border-radius:16px;font-size:14.5px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere;}',
    '.scoopy-msg.bot{background:#fff;color:#241209;border:1px solid #ead9c8;border-bottom-left-radius:4px;align-self:flex-start;}',
    '.scoopy-msg.user{background:#ff6b35;color:#241209;border-bottom-right-radius:4px;align-self:flex-end;}',
    '.scoopy-msg a{color:#b23611;font-weight:600;text-decoration:underline;}',
    '.scoopy-chips{display:flex;flex-wrap:wrap;gap:8px;padding:0 16px 8px;max-height:132px;overflow-y:auto;}',
    '.scoopy-chips:empty{display:none;}',
    ".scoopy-chip{background:transparent;border:1.5px solid #241209;color:#241209;border-radius:999px;padding:7px 13px;font:600 13px 'Work Sans',system-ui,sans-serif;cursor:pointer;}",
    '.scoopy-chip:hover{background:#241209;color:#fff4e9;}',
    '.scoopy-typing{align-self:flex-start;display:flex;gap:4px;padding:12px 14px;background:#fff;border:1px solid #ead9c8;border-radius:16px;border-bottom-left-radius:4px;}',
    '.scoopy-typing i{width:7px;height:7px;border-radius:50%;background:#6b5a4e;display:block;}',
    '@media (prefers-reduced-motion:no-preference){.scoopy-typing i{animation:scoopy-bounce 1s infinite ease-in-out;}.scoopy-typing i:nth-child(2){animation-delay:.15s;}.scoopy-typing i:nth-child(3){animation-delay:.3s;}}',
    '@keyframes scoopy-bounce{0%,80%,100%{transform:translateY(0);opacity:.5;}40%{transform:translateY(-4px);opacity:1;}}',
    '.scoopy-form{display:flex;gap:8px;padding:12px 14px 6px;border-top:1px solid #ead9c8;}',
    ".scoopy-input{flex:1;min-width:0;border:1.5px solid #ead9c8;border-radius:12px;padding:10px 12px;font:400 14.5px 'Work Sans',system-ui,sans-serif;background:#fff;color:#241209;}",
    ".scoopy-send{background:#241209;color:#fff4e9;border:none;border-radius:12px;padding:0 16px;font:600 14px 'Work Sans',system-ui,sans-serif;cursor:pointer;}",
    '.scoopy-foot{padding:0 16px 12px;font-size:11.5px;color:#6b5a4e;line-height:1.4;}',
    '.scoopy-foot a{color:#b23611;font-weight:600;}',
    '@media (max-width:600px){',
    '.scoopy-root{right:12px;bottom:12px;}',
    '.scoopy-launcher{padding:8px;}.scoopy-launcher .lbl{display:none;}',
    '.scoopy-panel{position:fixed;left:8px;right:8px;bottom:8px;width:auto;max-width:none;height:min(78vh,620px);border-radius:18px;}',
    '.scoopy-root.raised .scoopy-panel{bottom:var(--scoopy-raise,150px);height:min(calc(100vh - var(--scoopy-raise,150px) - 16px),560px);}',
    '}',
    '.scoopy-root.raised{bottom:var(--scoopy-raise,150px);}',
    '.scoopy-root.raised .scoopy-panel{height:min(520px,calc(100vh - var(--scoopy-raise,150px) - 90px));}',
    '@media (max-width:600px){.scoopy-root.raised .scoopy-panel{height:min(calc(100vh - var(--scoopy-raise,150px) - 16px),560px);}}'
  ].join('');

  var AVATAR =
    '<svg class="scoopy-avatar" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
    '<circle cx="32" cy="32" r="32" fill="#fff4e9"/><circle cx="32" cy="26" r="14" fill="#ff6b35"/>' +
    '<path d="M23 42 L32 61 L41 42 Z" fill="#4a2c1d"/></svg>';

  var state = { messages: [], open: false, busy: false };
  var els = {};

  function save() {
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify({ m: state.messages.slice(-40), o: state.open })); } catch (e) {}
  }
  function load() {
    try {
      var d = JSON.parse(sessionStorage.getItem(STORE_KEY) || 'null');
      if (d && Array.isArray(d.m)) {
        state.messages = d.m.filter(function (x) { return x && (x.r === 'u' || x.r === 'b') && typeof x.t === 'string'; });
        state.open = !!d.o;
      }
    } catch (e) {}
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function linkLabel(u) {
    if (u.hostname === 'wa.me') return 'Chat on WhatsApp';
    if (u.hostname === 'maps.app.goo.gl') return 'Open in Maps';
    return u.hostname.replace(/^www\./, '') + (u.pathname === '/' ? '' : u.pathname);
  }

  // Build DOM nodes (never innerHTML). Links work only for known Scoopful-related hosts.
  function addLink(container, label, url) {
    var u, a;
    try { u = new URL(url.replace('{site}', SITE)); } catch (e) { container.appendChild(document.createTextNode(label || url)); return; }
    var sameHost = u.hostname === location.hostname;
    var okProto = u.protocol === 'https:' || (u.protocol === 'http:' && sameHost);
    if (!okProto || (LINK_HOSTS.indexOf(u.hostname) === -1 && !sameHost)) { container.appendChild(document.createTextNode(label || url)); return; }
    a = el('a', null, label || linkLabel(u));
    a.href = u.href;
    if (!sameHost) { a.target = '_blank'; a.rel = 'noopener'; }
    container.appendChild(a);
  }

  function addPlain(container, text) {
    var parts = text.split(/(https?:\/\/[^\s<>"']+[^\s<>"'.,;:!?)\]])/g);
    parts.forEach(function (part, i) {
      if (i % 2 === 0) { if (part) container.appendChild(document.createTextNode(part)); }
      else addLink(container, null, part);
    });
  }

  function renderRich(container, text) {
    var re = /\[([^\]]+)\]\(([^)\s]+)\)/g, last = 0, m;
    while ((m = re.exec(text))) {
      addPlain(container, text.slice(last, m.index));
      addLink(container, m[1], m[2]);
      last = m.index + m[0].length;
    }
    addPlain(container, text.slice(last));
  }

  function scrollDown() { els.log.scrollTop = els.log.scrollHeight; }
  // After the topic buttons appear the log gets shorter, so re-scroll. A long answer is aligned to its start.
  function scrollToLatest() {
    var last = els.log.lastElementChild;
    if (!last) return;
    if (last.offsetHeight > els.log.clientHeight - 24) {
      els.log.scrollTop = last.getBoundingClientRect().top - els.log.getBoundingClientRect().top + els.log.scrollTop - 8;
    } else {
      scrollDown();
    }
  }

  function addBubble(role, text) {
    var b = el('div', 'scoopy-msg ' + (role === 'user' ? 'user' : 'bot'));
    if (role === 'user') b.textContent = text; else renderRich(b, text);
    els.log.appendChild(b);
    scrollDown();
  }

  function showTyping() {
    var t = el('div', 'scoopy-typing');
    t.setAttribute('role', 'status');
    t.setAttribute('aria-label', 'Scoopy is typing');
    t.appendChild(el('i')); t.appendChild(el('i')); t.appendChild(el('i'));
    els.log.appendChild(t);
    els.typing = t;
    scrollDown();
  }
  function hideTyping() { if (els.typing) { els.typing.remove(); els.typing = null; } }

  function setChips(labels) {
    els.chips.textContent = '';
    (labels || []).forEach(function (c) {
      var b = el('button', 'scoopy-chip', c);
      b.type = 'button';
      b.addEventListener('click', function () { send(c, false); });
      els.chips.appendChild(b);
    });
  }

  function send(text, typed) {
    text = (text || '').trim().slice(0, 200);
    if (!text || state.busy) return;
    var out = reply(text);
    addBubble('user', text);
    state.messages.push({ r: 'u', t: text });
    els.input.value = '';
    state.busy = true;
    setChips([]);
    showTyping();
    setTimeout(function () {
      hideTyping();
      addBubble('bot', out.t);
      state.messages.push({ r: 'b', t: out.t });
      setChips(out.c);
      scrollToLatest();
      state.busy = false;
      save();
      if (typed) els.input.focus();
    }, 380);
  }

  function openPanel() {
    state.open = true;
    els.panel.classList.add('open');
    els.launcher.setAttribute('aria-expanded', 'true');
    els.input.focus();
    save();
  }
  function closePanel(returnFocus) {
    state.open = false;
    els.panel.classList.remove('open');
    els.launcher.setAttribute('aria-expanded', 'false');
    if (returnFocus) els.launcher.focus();
    save();
  }

  var bannerVisible = false;
  function updateRaise() {
    var banner = document.getElementById('cookieBanner');
    var need = bannerVisible && banner && window.innerWidth <= 900;
    if (need) els.root.style.setProperty('--scoopy-raise', (banner.offsetHeight + 28) + 'px');
    els.root.classList.toggle('raised', !!need);
  }
  function setRaised(visible) { bannerVisible = !!visible; updateRaise(); }

  function build() {
    var style = el('style');
    style.id = 'scoopy-styles';
    style.textContent = CSS;
    document.head.appendChild(style);

    els.root = el('div', 'scoopy-root');

    els.launcher = el('button', 'scoopy-launcher');
    els.launcher.type = 'button';
    els.launcher.setAttribute('aria-label', 'Chat with Scoopy, Scoopful assistant');
    els.launcher.setAttribute('aria-expanded', 'false');
    els.launcher.setAttribute('aria-controls', 'scoopy-panel');
    els.launcher.innerHTML = AVATAR;
    els.launcher.appendChild(el('span', 'lbl', 'Ask Scoopy'));

    els.panel = el('div', 'scoopy-panel');
    els.panel.id = 'scoopy-panel';
    els.panel.setAttribute('role', 'dialog');
    els.panel.setAttribute('aria-label', 'Chat with Scoopy');

    var head = el('div', 'scoopy-head');
    head.innerHTML = AVATAR;
    var titles = el('div');
    titles.appendChild(el('div', 't', 'Scoopy'));
    titles.appendChild(el('div', 's', "Scoopful's assistant"));
    head.appendChild(titles);
    var close = el('button', 'scoopy-close', '\u00d7');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close chat');
    close.addEventListener('click', function () { closePanel(true); });
    head.appendChild(close);

    els.log = el('div', 'scoopy-log');
    els.log.setAttribute('role', 'log');
    els.log.setAttribute('aria-live', 'polite');
    els.log.setAttribute('aria-relevant', 'additions');

    els.chips = el('div', 'scoopy-chips');
    els.chips.setAttribute('role', 'group');
    els.chips.setAttribute('aria-label', 'Suggested topics');

    var form = el('form', 'scoopy-form');
    form.setAttribute('novalidate', '');
    els.input = el('input', 'scoopy-input');
    els.input.type = 'text';
    els.input.maxLength = 200;
    els.input.placeholder = 'Type a question\u2026';
    els.input.setAttribute('aria-label', 'Your question for Scoopy');
    els.input.autocomplete = 'off';
    els.send = el('button', 'scoopy-send', 'Send');
    els.send.type = 'submit';
    form.appendChild(els.input);
    form.appendChild(els.send);
    form.addEventListener('submit', function (e) { e.preventDefault(); send(els.input.value, true); });

    var foot = el('div', 'scoopy-foot');
    foot.appendChild(document.createTextNode("Automated assistant. I only know what's on this site, so please confirm prices and allergens on "));
    var waA = el('a', null, 'WhatsApp');
    waA.href = WA; waA.target = '_blank'; waA.rel = 'noopener';
    foot.appendChild(waA);
    foot.appendChild(document.createTextNode('. Please don\u2019t share personal details here.'));

    els.panel.appendChild(head);
    els.panel.appendChild(els.log);
    els.panel.appendChild(els.chips);
    els.panel.appendChild(form);
    els.panel.appendChild(foot);

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !state.open) return;
      closePanel(els.root.contains(document.activeElement));
    });

    els.root.appendChild(els.panel);
    els.root.appendChild(els.launcher);
    document.body.appendChild(els.root);

    els.launcher.addEventListener('click', function () { state.open ? closePanel(false) : openPanel(); });

    addBubble('bot', GREETING);
    state.messages.forEach(function (m) { addBubble(m.r === 'u' ? 'user' : 'bot', m.t); });
    setChips(MAIN);
    if (state.open) { els.panel.classList.add('open'); els.launcher.setAttribute('aria-expanded', 'true'); }

    var banner = document.getElementById('cookieBanner');
    if (banner && banner.classList.contains('show')) setRaised(true);
    document.addEventListener('scoopful:cookie-banner', function (e) { setRaised(e.detail && e.detail.visible); });
    window.addEventListener('resize', updateRaise);
  }

  load();
  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);
})();
