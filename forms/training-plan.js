/* Scoopful training: 2 short basics sessions, a final test, 4 quick lessons. Used by /training, /training/cards.html and /staff.
   One step = [what to show, what the trainee does before you go on, picture, line to remember in English, Hindi and Kannada].
   Session numbers match the rows of the "Training Plan" tab (1, 2 = basics, 4 to 7 = quick lessons). Number 3 was the old third day. */
window.SCOOPFUL_TRAINING = {
  parts: [
    { name: "Basics", days: [1, 2], about: "Two sessions of 40 minutes, on one day or on two days. After that the final test." },
    { name: "Quick lessons", days: [4, 5, 6, 7], about: "15 minutes each, 3 things to remember. Any calm hour in the first month." }
  ],
  champion: "Scoopful Champion",
  videos: { "1": "/training/video/scoopful-basics-1", "2": "/training/video/scoopful-basics-2" },   /* + -en / -hi / -kn .mp4 and .jpg */
  langs: { en: "English", hi: "हिन्दी", kn: "ಕನ್ನಡ" },
  days: {
    "1": { part: "Basics", code: "B1", name: "Clean, cold, weigh", when: "40 minutes at the counter.", weights: true, proof: "Photo of 3 single scoops on the scale, weight seen",
      steps: [
        ["Wash hands. Gloves and cap on, no ring or watch. New gloves after money, phone, face or the bin.", "Names the 4 things that need new gloves.", "hands", { en: "Money, phone, face, bin: new gloves.", hi: "पैसा, फ़ोन, चेहरा, कूड़ेदान: नए दस्ताने।", kn: "ಹಣ, ಫೋನ್, ಮುಖ, ಕಸದ ಬುಟ್ಟಿ: ಹೊಸ ಗ್ಲೌಸ್." }],
        ["The freezer is always -18 or colder. Read it at opening, during the day and at closing. Lid on every tub.", "Reads the thermometer and says if it is good.", "cold", { en: "Minus 18 or colder. Lid on.", hi: "माइनस 18 या उससे ठंडा। ढक्कन बंद।", kn: "ಮೈನಸ್ 18 ಅಥವಾ ಇನ್ನೂ ತಣ್ಣಗೆ. ಮುಚ್ಚಳ ಹಾಕಿ." }],
        ["Soft ice cream is not served and never frozen again. Keep it aside, keep the freezer closed, call Naveen.", "Says what to do after a power cut.", "soft", { en: "Soft? Do not serve. Call Naveen.", hi: "नरम है? मत परोसो। नवीन को कॉल करो।", kn: "ಮೆತ್ತಗಾಗಿದೆಯಾ? ಕೊಡಬೇಡಿ. ನವೀನ್‌ಗೆ ಕರೆ ಮಾಡಿ." }],
        ["Rinse the scoop before every new flavour. Change the water when it is not clear.", "Scoops two flavours and rinses in between.", "rinse", { en: "New flavour, rinse first.", hi: "नया फ्लेवर, पहले स्कूप धोओ।", kn: "ಹೊಸ ಫ್ಲೇವರ್, ಮೊದಲು ಸ್ಕೂಪ್ ತೊಳೆಯಿರಿ." }],
        ["Empty cup on the scale, set it to 0, then scoop. Single scoop 80 g, sundae scoop 60 g. 5 g more or less is fine.", "Weighs 5 single scoops, all between 75 and 85 g. Write them below.", "scale", { en: "80 single. 60 sundae.", hi: "सिंगल 80। संडे 60।", kn: "ಸಿಂಗಲ್ 80. ಸಂಡೇ 60." }]
      ] },
    "2": { part: "Basics", code: "B2", name: "Make, serve, close", when: "40 minutes at the counter.", proof: "Photo of the Mini Classic Vanilla Bean and the Mini Oreo KitKat made by the trainee",
      steps: [
        ["Three cups: 250 ml for one scoop, 450 ml for a sundae, 700 ml for Six Wonders.", "Picks the right cup for 4 items you name.", "cups", { en: "Small one scoop, middle sundae, big Six Wonders.", hi: "छोटा कप एक स्कूप, बीच वाला संडे, बड़ा सिक्स वंडर्स।", kn: "ಚಿಕ್ಕದು ಒಂದು ಸ್ಕೂಪ್, ಮಧ್ಯದ್ದು ಸಂಡೇ, ದೊಡ್ಡದು ಸಿಕ್ಸ್ ವಂಡರ್ಸ್." }],
        ["Mini = 2 scoops and 15 g sauce. Regular = 3 scoops and 25 g sauce. The recipe card is at the counter: look, do not guess. Practice only two Minis: Classic Vanilla Bean and Oreo KitKat.", "Makes both Minis with the card.", "sundae", { en: "Mini 2 scoops, 15 g sauce. Regular 3 scoops, 25 g sauce.", hi: "मिनी 2 स्कूप, 15 ग्राम सॉस। रेगुलर 3 स्कूप, 25 ग्राम सॉस।", kn: "ಮಿನಿ 2 ಸ್ಕೂಪ್, 15 ಗ್ರಾಂ ಸಾಸ್. ರೆಗ್ಯುಲರ್ 3 ಸ್ಕೂಪ್, 25 ಗ್ರಾಂ ಸಾಸ್." }],
        ["Before it goes out: sticker straight, cup edge clean, spoon in. Bill it under Scoopful. No discount without permission.", "Finishes one cup and makes a test bill.", "finish", { en: "Sticker, clean edge, spoon.", hi: "स्टिकर, साफ़ किनारा, चम्मच।", kn: "ಸ್ಟಿಕ್ಕರ್, ಸ್ವಚ್ಛ ಅಂಚು, ಚಮಚ." }],
        ["Say hello. Offer a bigger size once, politely. If you do not know something, say: let me check. Nut allergy: show the allergy card, never guess.", "Plays the staff: one flavour question, one nut allergy question.", "nuts", { en: "Not sure? Let me check. Nuts? Show the card.", hi: "पक्का नहीं? बोलो, मैं पूछकर बताता हूँ। नट्स से एलर्जी? कार्ड दिखाओ।", kn: "ಗೊತ್ತಿಲ್ಲವಾ? ಕೇಳಿ ಹೇಳುತ್ತೇನೆ ಎನ್ನಿ. ನಟ್ಸ್ ಅಲರ್ಜಿಯಾ? ಕಾರ್ಡ್ ತೋರಿಸಿ." }],
        ["Complaint: listen, do not argue. Make a new one. Write it down. Tell Naveen.", "Shows the 4 steps with 4 fingers.", "complaint", { en: "Listen. New one. Write. Tell.", hi: "सुनो। नया दो। लिखो। बताओ।", kn: "ಕೇಳಿ. ಹೊಸದು ಕೊಡಿ. ಬರೆಯಿರಿ. ತಿಳಿಸಿ." }],
        ["Opening check: temperature and a photo of scoop and water. Closing check: temperature, freezer photo and order photos. Both on scoopful.in/daily.", "Opens the daily check page on the phone and shows both.", "openclose", { en: "Morning: temperature, scoop photo. Night: temperature, freezer photo, order photos.", hi: "सुबह: तापमान और स्कूप की फ़ोटो। रात: तापमान, फ्रीज़र की फ़ोटो, ऑर्डर की फ़ोटो।", kn: "ಬೆಳಿಗ್ಗೆ: ತಾಪಮಾನ, ಸ್ಕೂಪ್ ಫೋಟೋ. ರಾತ್ರಿ: ತಾಪಮಾನ, ಫ್ರೀಜರ್ ಫೋಟೋ, ಆರ್ಡರ್ ಫೋಟೋ." }]
      ] },
    "4": { part: "Quick lessons", code: "Q1", name: "Our flavours", when: "15 minutes between orders.", proof: "Photo of the trainee tasting a flavour",
      steps: [
        ["Taste 3 flavours. Say how each one tastes, in simple words.", "Tells you like a customer.", "flavours", { en: "Taste it, then you can sell it.", hi: "पहले चखो, फिर बेचो।", kn: "ಮೊದಲು ರುಚಿ ನೋಡಿ, ಆಮೇಲೆ ಮಾರಿ." }],
        ["Mango is made with real Alphonso mango. Belgian Chocolate is only the name, it is not from Belgium.", "Answers: is this from Belgium?", "check", { en: "Real Alphonso. Belgian is only a name.", hi: "असली अल्फांसो। बेल्जियन सिर्फ़ नाम है।", kn: "ನಿಜವಾದ ಅಲ್ಫಾನ್ಸೋ. ಬೆಲ್ಜಿಯನ್ ಬರೀ ಹೆಸರು." }],
        ["Suggest one: for a child, for a chocolate lover, for a fruit lover.", "Suggests all three.", "hello", { en: "Child, chocolate, fruit: have one ready.", hi: "बच्चा, चॉकलेट, फल: एक सुझाव तैयार रखो।", kn: "ಮಗು, ಚಾಕೊಲೇಟ್, ಹಣ್ಣು: ಒಂದೊಂದು ಸಲಹೆ ಸಿದ್ಧವಿರಲಿ." }]
      ] },
    "5": { part: "Quick lessons", code: "Q2", name: "Our quality", when: "15 minutes between orders.", proof: "Photo of a clean counter and freezer",
      steps: [
        ["We weigh every scoop, so every customer gets the same. Big scoops cost us money, small scoops cost us customers.", "Says it in one line.", "scale", { en: "Same scoop for everybody.", hi: "सबको बराबर स्कूप।", kn: "ಎಲ್ಲರಿಗೂ ಒಂದೇ ಅಳತೆ." }],
        ["The customer looks at the counter, the glass, your gloves and your cap before the ice cream.", "Finds 2 things to clean right now.", "wipe", { en: "Clean first. Then sell.", hi: "पहले सफ़ाई, फिर बिक्री।", kn: "ಮೊದಲು ಸ್ವಚ್ಛತೆ, ನಂತರ ಮಾರಾಟ." }],
        ["Something is wrong: a bad tub, a broken freezer, a mistake? Stop, tell Naveen, never hide it.", "Says what to do with a bad tub.", "phone", { en: "Stop. Tell. Do not hide.", hi: "रुको। बताओ। छुपाओ मत।", kn: "ನಿಲ್ಲಿಸಿ. ತಿಳಿಸಿ. ಮುಚ್ಚಿಡಬೇಡಿ." }]
      ] },
    "6": { part: "Quick lessons", code: "Q3", name: "Our customers", when: "15 minutes between orders.", proof: "Photo of a finished order at the counter",
      steps: [
        ["Smile, say hello, help to choose. Thank them and invite them back.", "Does it with one real customer.", "hello", { en: "Hello, help, thank you.", hi: "नमस्ते, मदद, धन्यवाद।", kn: "ನಮಸ್ಕಾರ, ಸಹಾಯ, ಧನ್ಯವಾದ." }],
        ["After a happy order, show the Google review card and ask politely. Never offer anything for a good review.", "Asks one happy customer.", "customer", { en: "Happy customer? Ask for a review.", hi: "ग्राहक खुश? रिव्यू माँगो।", kn: "ಗ್ರಾಹಕರು ಖುಷಿಯಾ? ರಿವ್ಯೂ ಕೇಳಿ." }],
        ["Complaint, the 4 fingers again: listen, new one, write, tell.", "Plays it with you.", "complaint", { en: "Listen. New one. Write. Tell.", hi: "सुनो। नया दो। लिखो। बताओ।", kn: "ಕೇಳಿ. ಹೊಸದು ಕೊಡಿ. ಬರೆಯಿರಿ. ತಿಳಿಸಿ." }]
      ] },
    "7": { part: "Quick lessons", code: "Q4", name: "Our brand", when: "15 minutes between orders.", proof: "Photo of the trainee in uniform at the counter",
      steps: [
        ["Scoopful started on 2 March 2025. Our line: Pure Magic in Every Scoop.", "Says the line.", "brand", { en: "Pure Magic in Every Scoop.", hi: "हमारी लाइन: Pure Magic in Every Scoop.", kn: "ನಮ್ಮ ಸಾಲು: Pure Magic in Every Scoop." }],
        ["Our counters are inside 1966 - The Mumbai Cafe at Sahakarnagar, Sarjapur and Basavanagudi.", "Names the 3 outlets.", "pin", { en: "Three outlets: Sahakarnagar, Sarjapur, Basavanagudi.", hi: "तीन आउटलेट: सहकारनगर, सर्जापुर, बसवनगुडी।", kn: "ಮೂರು ಔಟ್‌ಲೆಟ್: ಸಹಕಾರನಗರ, ಸರ್ಜಾಪುರ, ಬಸವನಗುಡಿ." }],
        ["Every cup is a photo for somebody. A good order photo: near light, clean edge, sticker to the front.", "Takes one good order photo.", "camera", { en: "Light, clean edge, sticker in front.", hi: "रोशनी, साफ़ किनारा, स्टिकर सामने।", kn: "ಬೆಳಕು, ಸ್ವಚ್ಛ ಅಂಚು, ಸ್ಟಿಕ್ಕರ್ ಮುಂದೆ." }]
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
