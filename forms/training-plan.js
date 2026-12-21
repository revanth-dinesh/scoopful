/* Scoopful training plan and quiz questions. Used by /training and /staff.
   Day numbers 1 to 7 match the rows of the "Training Plan" tab (the sheet counts the steps from there). */
window.SCOOPFUL_TRAINING = {
  parts: [
    { name: "Scoop Start", days: [1, 2, 3], about: "Basic skills in 3 days: cleaning, weighing, scooping, serving. Several trainees can learn together." },
    { name: "Scoopful Insider", days: [4, 5, 6, 7], about: "Brand knowledge in 4 short sessions during the first month: our flavours, our quality, our customers, our brand." }
  ],
  champion: "Scoopful Champion",
  days: {
    "1": { part: "Scoop Start", code: "S1", name: "Clean & Weigh", when: "Between orders. Finish all steps the same day.", weights: true,
      proof: "Photo of 3 single scoops on the scale, weight seen",
      steps: [
        ["Hygiene. Wash hands, gloves on, cap on for the whole shift. No ring, watch or bangle. Change gloves after touching money, phone, face or the bin.", "Trainee says when gloves must be changed."],
        ["Open the shift. Wash hands, gloves, cap, check the freezer temperature, send it to the group.", "Trainee does the opening steps in order."],
        ["Freezer. -18 or colder. Checks at 9, 12, 3, 6, 9 and at closing. Lid on every tub, nothing on top. Power cut or soft ice cream: keep the freezer closed, do not serve, do not freeze again, tell Naveen.", "Trainee says what to do in a power cut."],
        ["Cleaning. Rinse the scoop before every new flavour. Change the water when it is not clear. Wipe the counter and the cup edges. Deep clean the freezer every 15 days with a photo.", "Trainee rinses the scoop and changes the water without help."],
        ["Weighing. Put the empty cup on the scale and set it to 0. One scoop is 80 g, a sundae scoop is 60 g. 5 g more or less is OK. Every scoop goes on the scale.", "Trainee weighs 5 single scoops, all between 75 and 85 g. Write the 5 weights below."],
        ["Why weighing matters. One 4 litre tub is about 2300 g, so about 28 single scoops or 38 sundae scoops. Big scoops mean lost money.", "Trainee says how many single scoops one tub gives."],
        ["Flavours and cups. Show all 12 flavours in the freezer. Cups: 250 ml for one scoop, 450 ml for a sundae, 700 ml for Six Wonders.", "Trainee names all 12 flavours and picks the right cup for 4 items."],
        ["Close the shift. Tubs closed, scoop washed, counter clean, closing temperature and freezer photo sent to the group.", "Trainee does the closing steps in order."]
      ] },
    "2": { part: "Scoop Start", code: "S2", name: "Scoop & Serve", when: "Between orders. Finish all steps the same day.",
      proof: "Photo of the Mini Classic Vanilla Bean and Mini Oreo KitKat made by the trainee",
      steps: [
        ["Prices. Scoops 69, 79, 89. Sundaes Mini / Regular: 119 / 159, 139 / 169, 159 / 199. Six Wonders 499.", "Trainee says the price of any 5 items you ask."],
        ["Sundaes. Mini = 2 scoops of 60 g. Regular = 3 scoops of 60 g. Practice only these two Minis: Classic Vanilla Bean (Vanilla x2) and Oreo KitKat (Vanilla + Cookies N Cream). Read the recipe card. Do not make a Regular or any other sundae for practice.", "Right flavours, 2 scoops each, 450 ml cup."],
        ["Sauce and toppings. Sauce weighed (15 g Mini, 25 g Regular). Classic Vanilla Bean: chocolate sauce, 1 spoon sprinkles, 1 wafer. Oreo KitKat: chocolate sauce, 1 spoon Oreo, 1 spoon KitKat. Sticker on, cup edge clean.", "Both Minis pass the check."],
        ["Six Wonders. Do not make one in training, it uses 6 scoops, nuts and 2 sauces. Read the card together: 6 flavours, 80 g each. Almond, cashew, pistachio 2 spoons each. Caramel 15 g, chocolate sauce 15 g. No wafer. 700 ml cup.", "Trainee says what goes in a Six Wonders without looking at the card."],
        ["Customers. Greet. Offer a bigger size once, politely. Not sure: say 'let me check'. Nut allergy: show the allergy card, never guess. Belgian Chocolate is the name of the flavour, it is not from Belgium.", "Trainee plays the staff for a flavour question, a bigger size offer and a nut allergy question."],
        ["Complaints. Do not argue. Make a new one. Write it down. Tell Naveen.", "Trainee says the 4 steps."],
        ["Billing. Bill Scoopful items under Scoopful. No discount without permission.", "Trainee makes 2 test bills, both under Scoopful."],
        ["Daily updates to the group: opening temperature, closing temperature, closing freezer photo, order photos.", "Trainee says the 4 things to send every day."]
      ] },
    "3": { part: "Scoop Start", code: "S3", name: "Solo Shift", when: "During real orders. Finish all steps the same day.",
      proof: "Video of the trainee serving one real customer",
      steps: [
        ["Trainee opens the shift alone. Trainer only watches.", "All opening steps done in order."],
        ["Trainee serves at least 5 real orders. Trainer does not help, notes every mistake.", "5 orders done."],
        ["Without warning, weigh 3 scoops made by the trainee.", "All 3 in range."],
        ["Trainer goes away for 10 minutes. Comes back and checks gloves, cap, water, stickers.", "Same work when the trainer is not there."],
        ["Final test on this page (Final test button). Mark every item.", "Test saved. Result CLEARED, or a re-training date is fixed."],
        ["Trainee closes the shift alone. Trainer tells every mistake and shows the right way once.", "All closing steps done in order."]
      ] },
    "4": { part: "Scoopful Insider", code: "I1", name: "Our Flavours", when: "Any day in the first month. 20 to 30 minutes between orders.",
      proof: "Photo of the trainee with the flavour menu",
      steps: [
        ["Taste 3 flavours. Say how each one tastes, in simple words a customer understands.", "Trainee describes 3 flavours like talking to a customer."],
        ["Real ingredients. Mango is made with real Alphonso mango. Cocoa is Van Houten. Cookies N Cream uses Oreo. Pistachio has no artificial colours or flavours.", "Trainee says 3 of these facts."],
        ["Belgian Chocolate is the name of the flavour. It is not from Belgium. Never say it is.", "Trainee answers: 'Is this from Belgium?'"],
        ["Suggest a sundae for a child, a chocolate lover and a fruit lover.", "Trainee gives a sensible suggestion for each."],
        ["Never make up a fact. If not sure, say 'let me check'.", "Trainee says what to do when not sure."]
      ] },
    "5": { part: "Scoopful Insider", code: "I2", name: "Our Quality", when: "Any day in the first month. 20 to 30 minutes between orders.",
      proof: "Photo of a clean counter and freezer after the session",
      steps: [
        ["Why every scoop is weighed: every customer gets the same, and we do not lose money.", "Trainee explains it in one line."],
        ["The cold chain: -18 or colder, lids on, never freeze melted ice cream again.", "Trainee says why melted ice cream is never refrozen."],
        ["What the customer sees: clean counter, clean cup edges, gloves, cap. This is our brand.", "Trainee finds 2 things to fix at the counter right now."],
        ["Photos to the group are our proof of quality: temperatures, freezer, orders.", "Trainee says which photos go to the group every day."],
        ["When something is wrong (a bad tub, a broken freezer, a mistake): stop, tell Naveen, never hide it.", "Trainee says what to do with a bad tub."]
      ] },
    "6": { part: "Scoopful Insider", code: "I3", name: "Our Customers", when: "Any day in the first month. 20 to 30 minutes between orders.",
      proof: "Photo of a finished order at the counter",
      steps: [
        ["Greeting: smile, greet, help the customer choose. Offer a bigger size once only.", "Trainee greets and helps one real customer."],
        ["Scoopful has a 4.8 star Google rating with 200+ reviews. After a happy order, politely ask the customer to leave a review.", "Trainee asks one happy customer politely."],
        ["Complaint: listen, do not argue, make a new one, write it down, tell Naveen.", "Trainee says the steps."],
        ["Allergy questions: show the allergy card, never guess.", "Trainee shows where the card is."],
        ["Thank the customer and invite them back.", "Trainee does it with one real customer."]
      ] },
    "7": { part: "Scoopful Insider", code: "I4", name: "Our Brand", when: "Any day in the first month. 20 to 30 minutes between orders.",
      proof: "Photo of the trainee in uniform at the counter",
      steps: [
        ["Our story: Scoopful started on 2 March 2025 (Scoops N Swirls Ice Cream). Our line is 'Pure Magic in Every Scoop'.", "Trainee says when Scoopful started and the tagline."],
        ["Where we are: our counters are inside 1966 - The Mumbai Cafe at Sahakarnagar, Sarjapur and Basavanagudi.", "Trainee names the 3 outlets."],
        ["ScoopfulCares: free scoops for people in need with the Robin Hood Army, more than 10,000 so far.", "Trainee explains ScoopfulCares in one line."],
        ["Instagram @Scoopfulicecream. Good, clean order photos help us. Send them to the group.", "Trainee takes one good order photo."],
        ["How to talk about Scoopful: friendly, honest, only true facts. Wear the uniform and cap.", "Trainee says one thing they will never say to a customer."]
      ] }
  },
  /* Quiz: question, right answer, two wrong answers */
  quiz: [
    ["How much does one single scoop weigh?", "80 g (75 to 85 is OK)", "60 g", "100 g"],
    ["How much does one sundae scoop weigh?", "60 g", "80 g", "50 g"],
    ["How many scoops in a Mini sundae?", "2 scoops", "3 scoops", "1 scoop"],
    ["What is a Regular sundae?", "3 scoops of 60 g", "2 scoops of 90 g", "3 scoops of 80 g"],
    ["What temperature must the freezer be?", "-18 or colder", "-5", "0"],
    ["The ice cream is soft after a power cut. What do you do?", "Do not serve it, do not freeze it again, tell Naveen", "Freeze it again and serve later", "Serve it quickly"],
    ["When must you change gloves?", "After touching money, phone, face or the bin", "Once a shift", "Only if they tear"],
    ["Which cup for one scoop?", "250 ml", "450 ml", "700 ml"],
    ["Which cup for a sundae?", "450 ml", "250 ml", "700 ml"],
    ["What goes in a Six Wonders?", "6 flavours, 80 g each", "6 flavours, 60 g each", "4 flavours, 80 g each"],
    ["Is Belgian Chocolate from Belgium?", "No, it is the name of the flavour", "Yes", "Only the chocolate sauce"],
    ["A customer asks something you do not know. What do you say?", "'Let me check'", "Guess the answer", "Say it is not possible"],
    ["A customer complains. What do you do?", "Do not argue, make a new one, write it down, tell Naveen", "Explain why they are wrong", "Give a discount"],
    ["Can you give a discount without permission?", "Never", "Small ones are OK", "If the customer asks twice"],
    ["About how many single scoops come from one 4 litre tub?", "About 28", "About 15", "About 40"],
    ["When do you rinse the scoop?", "Before every new flavour", "At the end of the day", "Once an hour"],
    ["A customer has a nut allergy. What do you do?", "Show the allergy card, never guess", "Say everything is fine", "Remove the nuts and serve"],
    ["How often is the freezer deep cleaned?", "Every 15 days, with a photo", "Once a month", "Once a year"],
    ["Our Mango flavour is made with...", "Real Alphonso mango", "Mango essence", "Mango syrup"],
    ["Which cocoa does Scoopful use?", "Van Houten", "Any cocoa", "Drinking chocolate"],
    ["When did Scoopful start?", "2 March 2025", "2022", "2019"],
    ["What is Scoopful's Google rating?", "4.8 stars, 200+ reviews", "4.0 stars", "3.5 stars"],
    ["ScoopfulCares gives free scoops with...", "The Robin Hood Army", "The Red Cross", "Nobody yet"],
    ["What is Scoopful's tagline?", "Pure Magic in Every Scoop", "Scoop Happiness Daily", "The Coolest Treat"],
    ["What 4 things go to the group every day?", "Opening temp, closing temp, closing freezer photo, order photos", "Only the sales total", "Nothing unless asked"]
  ]
};
