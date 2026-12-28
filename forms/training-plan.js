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
        ["Wash hands. Gloves and cap on, no ring or watch. New gloves after money, phone, face or the bin.", "Names the 4 things that need new gloves.", "hands", { en: "Touched money, phone, face or dustbin? Change your gloves.", hi: "पैसा, फ़ोन, चेहरा या डस्टबिन छुआ? ग्लव्स बदलो।", kn: "ದುಡ್ಡು, ಫೋನ್, ಮುಖ, ಡಸ್ಟ್‌ಬಿನ್ ಮುಟ್ಟಿದ್ರಾ? ಗ್ಲೌಸ್ ಚೇಂಜ್ ಮಾಡಿ." }],
        ["The freezer is always -18 or colder. Read it at opening, during the day and at closing. Lid on every tub.", "Reads the thermometer and says if it is good.", "cold", { en: "-18, -19, -20 is OK. -15 is not OK. Lid closed.", hi: "-18, -19, -20 मतलब ओके। -15 मतलब गड़बड़। ढक्कन बंद।", kn: "-18, -19, -20 ಅಂದ್ರೆ ಓಕೆ. -15 ಅಂದ್ರೆ ಪ್ರಾಬ್ಲಮ್. ಮುಚ್ಚಳ ಹಾಕಿ." }],
        ["Soft ice cream is not served and never frozen again. Keep it aside, keep the freezer closed, call Naveen.", "Says what to do after a power cut.", "soft", { en: "Ice cream melted? Don't give it. Call Naveen.", hi: "आइसक्रीम पिघल गई? कस्टमर को मत दो। नवीन को फ़ोन करो।", kn: "ಐಸ್ ಕ್ರೀಮ್ ಕರಗಿದ್ಯಾ? ಕಸ್ಟಮರ್‌ಗೆ ಕೊಡ್ಬೇಡಿ. ನವೀನ್‌ಗೆ ಫೋನ್ ಮಾಡಿ." }],
        ["Rinse the scoop before every new flavour. Change the water when it is not clear.", "Scoops two flavours and rinses in between.", "rinse", { en: "New flavour? First wash the scoop.", hi: "दूसरा फ्लेवर? पहले स्कूप धो लो।", kn: "ಬೇರೆ ಫ್ಲೇವರಾ? ಮೊದ್ಲು ಸ್ಕೂಪ್ ತೊಳೀರಿ." }],
        ["Empty cup on the scale, set it to 0, then scoop. Single scoop 80 g, sundae scoop 60 g. 5 g more or less is fine.", "Weighs 5 single scoops, all between 75 and 85 g. Write them below.", "scale", { en: "Single scoop: 80 grams. Sundae: 60 grams each scoop.", hi: "सिंगल स्कूप: 80 ग्राम। संडे में हर स्कूप: 60 ग्राम।", kn: "ಸಿಂಗಲ್ ಸ್ಕೂಪ್: 80 ಗ್ರಾಂ. ಸಂಡೇ, ಒಂದೊಂದು ಸ್ಕೂಪ್: 60 ಗ್ರಾಂ." }]
      ] },
    "2": { part: "Basics", code: "B2", name: "Make, serve, close", when: "40 minutes at the counter.", proof: "Photo of the Mini Classic Vanilla Bean and the Mini Oreo KitKat made by the trainee",
      steps: [
        ["Three cups: 250 ml for one scoop, 450 ml for a sundae, 700 ml for Six Wonders.", "Picks the right cup for 4 items you name.", "cups", { en: "Small cup: 1 scoop. Medium cup: sundae. Big cup: Six Wonders.", hi: "छोटा कप: 1 स्कूप। मीडियम कप: संडे। बड़ा कप: सिक्स वंडर्स।", kn: "ಚಿಕ್ಕ ಕಪ್: 1 ಸ್ಕೂಪ್. ಮೀಡಿಯಂ ಕಪ್: ಸಂಡೇ. ದೊಡ್ಡ ಕಪ್: ಸಿಕ್ಸ್ ವಂಡರ್ಸ್." }],
        ["Mini = 2 scoops and 15 g sauce. Regular = 3 scoops and 25 g sauce. The recipe card is at the counter: look, do not guess. Practice only two Minis: Classic Vanilla Bean and Oreo KitKat.", "Makes both Minis with the card.", "sundae", { en: "Mini: 2 scoops, 15 grams sauce. Regular: 3 scoops, 25 grams sauce.", hi: "मिनी: 2 स्कूप, 15 ग्राम सॉस। रेगुलर: 3 स्कूप, 25 ग्राम सॉस।", kn: "ಮಿನಿ: 2 ಸ್ಕೂಪ್, 15 ಗ್ರಾಂ ಸಾಸ್. ರೆಗ್ಯುಲರ್: 3 ಸ್ಕೂಪ್, 25 ಗ್ರಾಂ ಸಾಸ್." }],
        ["Before it goes out: sticker straight, cup edge clean, spoon in. Bill it under Scoopful. No discount without permission.", "Finishes one cup and makes a test bill.", "finish", { en: "Sticker, clean cup, spoon. Then give it.", hi: "स्टिकर, साफ़ कप, चम्मच। फिर दे दो।", kn: "ಸ್ಟಿಕ್ಕರ್, ಕ್ಲೀನ್ ಕಪ್, ಸ್ಪೂನ್. ಆಮೇಲೆ ಕೊಡಿ." }],
        ["Say hello. Offer a bigger size once, politely. If you do not know something, say: let me check. Nut allergy: show the allergy card, never guess.", "Plays the staff: one flavour question, one nut allergy question.", "nuts", { en: "Don't know? Say: one minute, I will check. Nut allergy? Show the card.", hi: "पता नहीं? बोलो: एक मिनट, पूछकर बताता हूँ। नट्स से एलर्जी? कार्ड दिखाओ।", kn: "ಗೊತ್ತಿಲ್ವಾ? ಒಂದ್ ನಿಮಿಷ, ಕೇಳಿ ಹೇಳ್ತೀನಿ ಅನ್ನಿ. ನಟ್ಸ್ ಅಲರ್ಜಿನಾ? ಕಾರ್ಡ್ ತೋರಿಸಿ." }],
        ["Complaint: listen, do not argue. Make a new one. Write it down. Tell Naveen.", "Shows the 4 steps with 4 fingers.", "complaint", { en: "Listen. Give a new one. Write it down. Tell Naveen.", hi: "सुनो। नया बनाकर दो। लिख लो। नवीन को बताओ।", kn: "ಕೇಳಿ. ಹೊಸದು ಕೊಡಿ. ಬರೆದಿಡಿ. ನವೀನ್‌ಗೆ ಹೇಳಿ." }],
        ["Opening check: temperature and a photo of scoop and water. Closing check: temperature, freezer photo and order photos. Both on scoopful.in/daily.", "Opens the daily check page on the phone and shows both.", "openclose", { en: "Morning: temperature, scoop photo. Night: temperature, freezer photo, order photos.", hi: "सुबह: टेम्परेचर, स्कूप की फ़ोटो। रात को: टेम्परेचर, फ्रीज़र की फ़ोटो, ऑर्डर की फ़ोटो।", kn: "ಬೆಳಿಗ್ಗೆ: ಟೆಂಪರೇಚರ್, ಸ್ಕೂಪ್ ಫೋಟೋ. ರಾತ್ರಿ: ಟೆಂಪರೇಚರ್, ಫ್ರೀಜರ್ ಫೋಟೋ, ಆರ್ಡರ್ ಫೋಟೋ." }]
      ] },
    "4": { part: "Quick lessons", code: "Q1", name: "Our flavours", when: "15 minutes between orders.", proof: "Photo of the trainee tasting a flavour",
      steps: [
        ["Taste 3 flavours. Say how each one tastes, in simple words.", "Tells you like a customer.", "flavours", { en: "First taste it yourself. Then tell the customer.", hi: "पहले खुद टेस्ट करो। फिर कस्टमर को बताओ।", kn: "ಮೊದ್ಲು ನೀವು ಟೇಸ್ಟ್ ಮಾಡಿ. ಆಮೇಲೆ ಕಸ್ಟಮರ್‌ಗೆ ಹೇಳಿ." }],
        ["Mango is made with real Alphonso mango. Belgian Chocolate is only the name, it is not from Belgium.", "Answers: is this from Belgium?", "check", { en: "Mango is real Alphonso. Belgian Chocolate is only a name.", hi: "मैंगो असली अल्फांसो है। बेल्जियन चॉकलेट सिर्फ़ नाम है।", kn: "ಮ್ಯಾಂಗೋ ನಿಜವಾದ ಅಲ್ಫಾನ್ಸೋ. ಬೆಲ್ಜಿಯನ್ ಚಾಕೊಲೇಟ್ ಬರೀ ಹೆಸರು." }],
        ["Suggest one: for a child, for a chocolate lover, for a fruit lover.", "Suggests all three.", "hello", { en: "For kids, for chocolate lovers, for fruit lovers: know one flavour each.", hi: "बच्चों के लिए, चॉकलेट वालों के लिए, फ्रूट वालों के लिए: एक-एक फ्लेवर याद रखो।", kn: "ಮಕ್ಕಳಿಗೆ, ಚಾಕೊಲೇಟ್ ಇಷ್ಟ ಇರೋರಿಗೆ, ಫ್ರೂಟ್ ಇಷ್ಟ ಇರೋರಿಗೆ: ಒಂದೊಂದು ಫ್ಲೇವರ್ ನೆನಪಿಡಿ." }]
      ] },
    "5": { part: "Quick lessons", code: "Q2", name: "Our quality", when: "15 minutes between orders.", proof: "Photo of a clean counter and freezer",
      steps: [
        ["We weigh every scoop, so every customer gets the same. Big scoops cost us money, small scoops cost us customers.", "Says it in one line.", "scale", { en: "Same weight for every customer. Not more, not less.", hi: "हर कस्टमर को बराबर वज़न। ना ज़्यादा, ना कम।", kn: "ಎಲ್ಲಾ ಕಸ್ಟಮರ್‌ಗೂ ಒಂದೇ ತೂಕ. ಜಾಸ್ತಿನೂ ಬೇಡ, ಕಮ್ಮಿನೂ ಬೇಡ." }],
        ["The customer looks at the counter, the glass, your gloves and your cap before the ice cream.", "Finds 2 things to clean right now.", "wipe", { en: "First clean the counter. Then sell.", hi: "पहले काउंटर साफ़ करो। फिर बेचो।", kn: "ಮೊದ್ಲು ಕೌಂಟರ್ ಕ್ಲೀನ್ ಮಾಡಿ. ಆಮೇಲೆ ಸೇಲ್ ಮಾಡಿ." }],
        ["Something is wrong: a bad tub, a broken freezer, a mistake? Stop, tell Naveen, never hide it.", "Says what to do with a bad tub.", "phone", { en: "Something wrong? Stop. Tell Naveen. Don't hide it.", hi: "कुछ गड़बड़ है? रुको। नवीन को बताओ। छुपाओ मत।", kn: "ಏನಾದ್ರೂ ಪ್ರಾಬ್ಲಮ್ಮಾ? ನಿಲ್ಸಿ. ನವೀನ್‌ಗೆ ಹೇಳಿ. ಮುಚ್ಚಿಡ್ಬೇಡಿ." }]
      ] },
    "6": { part: "Quick lessons", code: "Q3", name: "Our customers", when: "15 minutes between orders.", proof: "Photo of a finished order at the counter",
      steps: [
        ["Smile, say hello, help to choose. Thank them and invite them back.", "Does it with one real customer.", "hello", { en: "Say hello. Help them choose. Say thank you.", hi: "हैलो बोलो। चुनने में मदद करो। थैंक यू बोलो।", kn: "ಹಲೋ ಹೇಳಿ. ಸೆಲೆಕ್ಟ್ ಮಾಡೋಕೆ ಹೆಲ್ಪ್ ಮಾಡಿ. ಥ್ಯಾಂಕ್ ಯೂ ಹೇಳಿ." }],
        ["After a happy order, show the Google review card and ask politely. Never offer anything for a good review.", "Asks one happy customer.", "customer", { en: "Customer happy? Ask for a Google review.", hi: "कस्टमर खुश है? गूगल रिव्यू माँगो।", kn: "ಕಸ್ಟಮರ್ ಖುಷಿಯಾಗಿದ್ದಾರಾ? ಗೂಗಲ್ ರಿವ್ಯೂ ಕೇಳಿ." }],
        ["Complaint, the 4 fingers again: listen, new one, write, tell.", "Plays it with you.", "complaint", { en: "Listen. Give a new one. Write it down. Tell Naveen.", hi: "सुनो। नया बनाकर दो। लिख लो। नवीन को बताओ।", kn: "ಕೇಳಿ. ಹೊಸದು ಕೊಡಿ. ಬರೆದಿಡಿ. ನವೀನ್‌ಗೆ ಹೇಳಿ." }]
      ] },
    "7": { part: "Quick lessons", code: "Q4", name: "Our brand", when: "15 minutes between orders.", proof: "Photo of the trainee in uniform at the counter",
      steps: [
        ["Scoopful started on 2 March 2025. Our line: Pure Magic in Every Scoop.", "Says the line.", "brand", { en: "Pure Magic in Every Scoop.", hi: "हमारी लाइन: Pure Magic in Every Scoop.", kn: "ನಮ್ಮ ಸಾಲು: Pure Magic in Every Scoop." }],
        ["Our counters are inside 1966 - The Mumbai Cafe at Sahakarnagar, Sarjapur and Basavanagudi.", "Names the 3 outlets.", "pin", { en: "Three outlets: Sahakarnagar, Sarjapur, Basavanagudi.", hi: "तीन आउटलेट: सहकारनगर, सर्जापुर, बसवनगुडी।", kn: "ಮೂರು ಔಟ್‌ಲೆಟ್: ಸಹಕಾರನಗರ, ಸರ್ಜಾಪುರ, ಬಸವನಗುಡಿ." }],
        ["Every cup is a photo for somebody. A good order photo: near light, clean edge, sticker to the front.", "Takes one good order photo.", "camera", { en: "Good photo: nice light, clean cup, sticker in front.", hi: "अच्छी फ़ोटो: अच्छी रोशनी, साफ़ कप, स्टिकर सामने।", kn: "ಒಳ್ಳೆ ಫೋಟೋ: ಬೆಳಕು, ಕ್ಲೀನ್ ಕಪ್, ಸ್ಟಿಕ್ಕರ್ ಮುಂದೆ." }]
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
