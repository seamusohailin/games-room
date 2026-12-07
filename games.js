/* The Games Room catalogue.
   This is the only file to edit when a game is added: add one entry to GAMES.

   Fields
     id       short name, letters and hyphens only (also the folder name under games/)
     title    as the girls will see it
     blurb    one short line, written for the child
     players  who sees it: "maggie", "maeve", or both
     subject  Geography, History, Science, Maths, English, Music, Art, Languages, Health and PE, Technology
     source   the curriculum lesson it supports (shown to grown-ups only)
     added    YYYY-MM-DD (a game shows a "New" ribbon for 14 days, until that girl opens it)
     colour   the tile colour
     href     games/<id>/index.html for games kept in this site, or a full https:// address for games hosted elsewhere
*/
window.PLAYERS = [
  { id: "maggie", name: "Maggie", colour: "#E2557A" },
  { id: "maeve",  name: "Maeve",  colour: "#16A08F" }
];

window.GAMES = [
  {
    id: "wedding-in-athens",
    title: "A Wedding in Athens",
    blurb: "Eleni’s family is gathering in Athens from the mountains and the islands. Find out how the land of Greece shapes where its people live.",
    players: ["maggie"],
    subject: "Geography",
    source: "Exploring Europe, Lesson 5: A Wedding in Athens, Greece (ebook pp. 23 to 26; bundle pp. 19 to 23). Opens with the whole Geodiode film Greece: Geography, Economy & Culture (23 minutes) and the reading, then about 10 minutes of revision (seas, Crete, Athens, Olympus, why Greeks live by the sea, rivers, island water, wedding customs, climate) and a fresh island puzzle. Ends with the printed Map Work and her three most interesting things written in her workbook",
    added: "2026-12-07",
    colour: "#1D5A9E",
    href: "games/wedding-in-athens/index.html"
  },
  {
    id: "compass-rose",
    title: "Captain Hale’s Compass Rose",
    blurb: "A wave shook the letters off the ship’s compass. Fix it, then steer for the treasure.",
    players: ["maeve"],
    subject: "Geography",
    source: "Earth is Our Home, Lesson 13: The Points of a Compass (Earth pp. 33 to 34; My Earth Notebook p. 18). The four cardinal points, the four in-between points, 90 degrees in each quarter, why the needle swings the other way when you turn, steering by the needle, finding north from a noon shadow (return item), and a 32-point compass rose. About 8 minutes of play in five parts, then she writes three things she learned and tells them to Mum",
    added: "2026-12-07",
    colour: "#B5651D",
    href: "games/compass-rose/index.html"
  },
  {
    id: "wobbly-tower",
    title: "The Wobbly Tower",
    blurb: "Your spine is a wobbly stack of bones. Find the muscles that hold it steady, then do a core workout together.",
    players: ["maggie", "maeve"],
    subject: "Health and PE",
    source: "Health and PE: core strength for gymnastics (the core as a box of muscles: rectus abdominis, obliques, transversus abdominis, back muscles, diaphragm, pelvic floor; stability versus movement; how training makes muscles stronger, with rest days; what a strong core helps with; hollow hold form). About 8 minutes, then the whole 15-minute GVO Kids core workout together. For the Thursday Games Room health slot",
    added: "2026-12-02",
    colour: "#9E3A2C",
    href: "games/wobbly-tower/index.html"
  },
  {
    id: "hammurabis-stone",
    title: "Hammurabi’s Stone",
    blurb: "A black stone taller than a grown-up stood in Babylon. Find out what it said, then judge the cases brought before it.",
    players: ["maggie", "maeve"],
    subject: "History",
    source: "Story of the World, Vol. 1, chapter 7: Hammurabi's Code (text pp. 51 to 55). Revision tour (Babylon between the rivers, the stele, four laws), a court of cases and a short recall test, then the whole History Science Theater 3000 film The Code of Hammurabi: Why do we have laws and rules? (8 minutes). Ends by sending each girl to write three things she learned in her history book and do the chapter 7 worksheets (Student Workbook pp. 23 to 26). About 9 minutes of play plus the film",
    added: "2026-12-02",
    colour: "#1F4E8C",
    href: "games/hammurabis-stone/index.html"
  },
  {
    id: "missing-day",
    title: "Captain Hale and the Missing Day",
    blurb: "Magellan’s sailors wrote in their diary every day, but came home a day out. Where did the day go?",
    players: ["maeve"],
    subject: "Geography",
    source: "Earth is Our Home, Lesson 12: Time Travel (Earth pp. 31 to 32; My Earth Notebook p. 17). Day and night as the Earth turns west to east, midday lines (meridians), two lines crossing to find a place, line 0 at Greenwich, the Date Line, and Magellan's lost day (Pigafetta, 1522). About 14 minutes of play in five parts, then about 3 minutes outside near 1 pm and the notebook page",
    added: "2026-12-01",
    colour: "#2F5F8F",
    href: "games/missing-day/index.html"
  },
  {
    id: "times-table-quilt",
    title: "The Times Table Quilt",
    blurb: "Five minutes of remembering. Every fact you know by heart sews a square of your quilt.",
    players: ["maggie", "maeve"],
    subject: "Maths",
    source: "Times table fluency, 5 minutes every lesson day straight after Quick Burst. Adaptive spaced recall that remembers which facts each girl finds hardest. Maggie: all facts to 12 × 12, checking the 1s to 5s and 10s first. Maeve: all facts to 12 × 12, starting with the 2s, 10s and 5s, with a short tour of 'groups of' the first time (ahead of Maths 2B Lesson 49). Keep each girl on the same device: her record is kept on the device. Grown-ups area: press and hold the title, then the PIN",
    added: "2026-11-29",
    colour: "#B5476B",
    href: "games/times-table-quilt/index.html"
  },
  {
    id: "danube-concert-tour",
    title: "The Danube Concert Tour",
    blurb: "Join András’s orchestra on the Danube, from the Black Forest to the Black Sea, and solve the river of capitals.",
    players: ["maggie"],
    subject: "Geography",
    source: "Exploring Europe (Pleasant Talk of Places), Lesson 4: The Heart of the Danube, Austria, Hungary, Serbia and Romania (ebook pp. 18 to 22; map p. 62). Opens with the whole DW Travel video Let's explore Europe along the Danube! (7 min 42 s) and the reading, then five short parts and a closing page with writing and the printed Map Work from memory. About 40 minutes in all (about 18 of play)",
    added: "2026-11-29",
    colour: "#2E6B4F",
    href: "games/danube-concert-tour/index.html"
  },
  {
    id: "ashcombe-watch",
    title: "The Ashcombe Watch",
    blurb: "Thomas says the glasses leak and Cook blames the sun. Keep watch on your own glass of ice and find out where the water really goes.",
    players: ["maggie"],
    subject: "Science",
    source: "Science Strands Year 5, Lesson 14: Mini Investigation, Watch Water Change (ebook p. 38). Sequel to The Puzzles of Ashcombe House. Opens with the two whole videos (States of Matter: Liquids; Melting Matter read-aloud), then she sets up a real ice cube (with an optional covered glass as a fair test), checks it when melted and again later, and writes a short report. About 25 minutes on Monday, 3 minutes when the ice has melted, and 10 minutes at the later look",
    added: "2026-11-29",
    colour: "#2F6F8F",
    href: "games/ashcombe-watch/index.html"
  },
  {
    id: "over-the-bridge",
    title: "Over the Bridge",
    blurb: "Why don’t you land on your head in a walkover? Find your balance point, learn the beats, then find your first step.",
    players: ["maggie", "maeve"],
    subject: "Health and PE",
    source: "Health and PE: the back walkover (sequel to The Rainbow Bridge). Balance point over the hands, the walkover's beats, and a step-by-step ladder from The Tumbling Coach's three back walkover videos. About 10 minutes, then about 8 minutes practising one rung with a grown-up. For the Thursday Games Room health slot",
    added: "2026-11-26",
    colour: "#C2452D",
    href: "games/over-the-bridge/index.html"
  },
  {
    id: "great-plain-express",
    title: "The Great Plain Express",
    blurb: "Ride with Zofia from Finland across Russia to Poland, and find out why her train needs new wheels.",
    players: ["maggie"],
    subject: "Geography",
    source: "Exploring Europe (Pleasant Talk of Places), Lesson 3: The Great Plain of the East, Finland, Russia and Poland (ebook pp. 12 to 17). Includes two whole videos: Let's Take a Journey: Russia (Miacademy, 11 minutes) and Poland Explained in 10 Minutes (Opentiera, 10 minutes). About 20 minutes of play plus the videos, about 40 minutes in all",
    added: "2026-11-24",
    colour: "#2E3F6E",
    href: "games/great-plain-express/index.html"
  },
  {
    id: "sun-compass",
    title: "Captain Hale’s Sun Compass",
    blurb: "Nutmeg knocked the compass overboard! Help Captain Hale find north using only the Sun.",
    players: ["maeve"],
    subject: "Geography",
    source: "Earth is Our Home and My Earth Notebook, Lesson 11: Sunrise and Sunset (Earth pp. 29 to 30). About 14 minutes in five short parts (the Sun's day, the spinning Earth, the right-hand trick, noon shadows, a voyage north), then a short outdoor check with the compass and My Earth Notebook p. 16",
    added: "2026-11-22",
    colour: "#C8642B",
    href: "games/sun-compass/index.html"
  },
  {
    id: "ashcombe-house",
    title: "The Puzzles of Ashcombe House",
    blurb: "Why do puddles vanish, windows weep and cold jugs sweat? Solve the housekeeper's puzzles with particles.",
    players: ["maggie"],
    subject: "Science",
    source: "Science Strands Year 5, Lesson 13: Matter in Action (ebook pp. 35 to 37). Opens with the lesson's two videos (Melting Matter read-aloud; States of Matter: Liquids), then four puzzle rooms, then two paragraphs in her science workbook. About 35 minutes in all",
    added: "2026-11-22",
    colour: "#5E2A4A",
    href: "games/ashcombe-house/index.html"
  },
  {
    id: "midnight-sun",
    title: "The Land of the Midnight Sun",
    blurb: "Follow Ingrid over the mountains from Norway to Sweden, and find out why her sun shines at midnight.",
    players: ["maggie"],
    subject: "Geography",
    source: "Exploring Europe (Pleasant Talk of Places), Lesson 2: The Land of the Midnight Sun, Norway and Sweden (ebook pp. 9 to 11). Opens with the whole Miacademy video European Geography Made Easy (about 9 minutes) as a refresh. About 25 minutes in all",
    added: "2026-11-15",
    colour: "#1F4E6B",
    href: "games/midnight-sun/index.html"
  },
  {
    id: "pole-to-pole",
    title: "The Pole-to-Pole Balloon",
    blurb: "Draw the rings around the world, then fly a balloon from the tropics to the ice.",
    players: ["maeve"],
    subject: "Geography",
    source: "Earth is Our Home and My Earth Notebook, Lesson 10: Tropics and Poles (Earth pp. 27 to 28). About 15 minutes in five short parts, then it sends her to My Earth Notebook p. 15 and to show Mum",
    added: "2026-11-15",
    colour: "#D9822B",
    href: "games/pole-to-pole/index.html"
  },
  {
    id: "rainbow-bridge",
    title: "The Rainbow Bridge",
    blurb: "Look inside a back bend with X-ray eyes, learn to bend safely, then do a stretching video together.",
    players: ["maggie", "maeve"],
    subject: "Health and PE",
    source: "Health and PE: back flexibility and safe stretching (the spine's regions, many small joints, sharing the bend in a bridge, stretch sensors, stretch versus pain, warming up, growth spurts). About 10 minutes, then a follow-along stretching video. For the Thursday Games Room health slot",
    added: "2026-11-15",
    colour: "#2B4C9B",
    href: "games/rainbow-bridge/index.html"
  },
  {
    id: "tooth-worm-inquiry",
    title: "The Tooth Worm Inquiry",
    blurb: "People once blamed a worm for holes in teeth. Reopen the case, then make a snack your teeth will thank you for.",
    players: ["maggie", "maeve"],
    subject: "Health and PE",
    source: "Health education: teeth and oral health (tooth structure, how decay works, the history of explanations, fluoride, brushing, tooth-friendly snacks). About 20 minutes in one sitting, with one kitchen task. For the Thursday Games Room health slot",
    added: "2026-11-11",
    colour: "#6B2D5C",
    href: "games/tooth-worm-inquiry/index.html"
  },
  {
    id: "pyramid-builders",
    title: "The Pyramid Builders",
    blurb: "Find out how Egypt went from a mud-brick bench to the Great Pyramid, then build it in Minecraft.",
    players: ["maggie", "maeve"],
    subject: "History",
    source: "Story of the World, Vol. 1, chapter 4: Egyptian Pyramids (text pp. 32 to 35). Ends with a Minecraft build challenge and an optional podcast",
    added: "2026-11-11",
    colour: "#B7792B",
    href: "games/pyramid-builders/index.html"
  },
  {
    id: "peahens-visit",
    title: "The Peahen's Visit",
    blurb: "A peahen came to visit! Find out who she is, and plan our place so she'll want to stay.",
    players: ["maggie", "maeve"],
    subject: "Science",
    source: "Nature study: the Indian peafowl (identification, origin, daily routine, diet, nesting, the train), and planning our place to welcome one. Prompted by a peahen's visit, 10 November 2026",
    added: "2026-11-10",
    colour: "#0E6E6A",
    href: "games/peahens-visit/index.html"
  },
  {
    id: "pattern-engine",
    title: "The Pattern Engine",
    blurb: "Watch Ada Lovelace's story, then punch cards to make a machine stitch patterns.",
    players: ["maggie", "maeve"],
    subject: "Technology",
    source: "Introduction to coding (ICTDT): sequence, debugging and repeat loops, through Ada Lovelace and the Jacquard loom. Follows MYHS Maths 2B Lessons 29 to 32 (coding) for Maeve",
    added: "2026-11-04",
    colour: "#A87A22",
    href: "games/pattern-engine/index.html"
  },
  {
    id: "wind-reader",
    title: "The Wind Reader",
    blurb: "Find a wind nobody can see, and use it to sail Captain Hale’s ship.",
    players: ["maeve"],
    subject: "Geography",
    source: "Earth is Our Home and My Earth Notebook, Lesson 8: the winds",
    added: "2026-11-04",
    colour: "#2F6FA0",
    href: "games/wind-reader/index.html"
  },
  {
    id: "season-machine",
    title: "Mistress Wren's Season Machine",
    blurb: "Solve Captain Hale's Christmas puzzle, then read the sky for his voyage home.",
    players: ["maeve"],
    subject: "Geography",
    source: "Earth is Our Home and My Earth Notebook, Lessons 6 and 7: the seasons; the weather",
    added: "2026-10-27",
    colour: "#C9973E",
    href: "games/season-machine/index.html"
  },
  {
    id: "daniels-island-chart",
    title: "Daniel's Island Chart",
    blurb: "Finish Daniel's sea chart and find out why no two Caribbean islands are alike.",
    players: ["maggie"],
    subject: "Geography",
    source: "Exploring North America (Pleasant Talk of Places), Lesson 7: Islands of Sun and Sea",
    added: "2026-10-27",
    colour: "#0F7C80",
    href: "games/daniels-island-chart/index.html"
  },
  {
    id: "invisible-theatre",
    title: "The Invisible Theatre",
    blurb: "Direct the dancers so your stage behaves like ice, water and air.",
    players: ["maggie"],
    subject: "Science",
    source: "Science Strands Year 5, Part 2 Chemistry, Lesson 9: The Hidden World of Particles",
    added: "2026-10-25",
    colour: "#7B2037",
    href: "games/invisible-theatre/index.html"
  },
  {
    id: "kings-tally-book",
    title: "The King's Tally Book",
    blurb: "Help the King's clerk test a lucky coin and read the weather.",
    players: ["maeve"],
    subject: "Maths",
    source: "MYHS Maths 2B, Lessons 25 to 28: chance (heads or tails; impossible, unlikely, likely, certain), tally marks and reading a bar chart",
    added: "2026-10-25",
    colour: "#8E2A25",
    href: "games/kings-tally-book/index.html"
  },
  {
    id: "puffing-mystery",
    title: "The Puffing Mystery",
    blurb: "Find out what happens inside you when you run, then test it on yourself.",
    players: ["maggie", "maeve"],
    subject: "Health and PE",
    source: "Health and PE introduction: why the body changes during exercise (heart, lungs, heat, muscles and bones), leading into a heart-rate test",
    added: "2026-10-21",
    colour: "#C92E4A",
    href: "games/puffing-mystery/index.html"
  },
  {
    id: "lyrebird-course",
    title: "Nell's Treasure Map",
    blurb: "Learn to read a map and use a compass, then find Nell's treasure.",
    players: ["maggie", "maeve"],
    subject: "Health and PE",
    source: "Friday special activity: first steps in navigation with a map and compass, before a map walk on the Rokeby to Crossover Rail Trail",
    added: "2026-10-21",
    colour: "#B5179E",
    href: "games/lyrebird-course/index.html"
  },
  {
    id: "globe-makers-apprentice",
    title: "The Globe-Maker's Apprentice",
    blurb: "Help Mistress Wren make a globe for Captain Hale.",
    players: ["maeve"],
    subject: "Geography",
    source: "Earth is Our Home, Lessons 4 and 5: day and night; the Northern and Southern Hemispheres",
    added: "2026-10-20",
    colour: "#16A08F",
    href: "games/globe-makers-apprentice/index.html"
  },
  {
    id: "sofias-map-of-mexico",
    title: "Sofia's Map of Mexico",
    blurb: "Travel across Mexico with Sofia and finish her map.",
    players: ["maggie"],
    subject: "Geography",
    source: "Exploring North America (Pleasant Talk of Places), Lesson 6",
    added: "2026-10-20",
    colour: "#D6246E",
    href: "games/sofias-map-of-mexico/index.html"
  },
  {
    id: "gods-of-ancient-egypt",
    title: "Gods of Ancient Egypt",
    blurb: "Meet the gods, guess who's who, and tell the story of Osiris.",
    players: ["maggie", "maeve"],
    subject: "History",
    source: "Story of the World, Vol. 1: the gods of ancient Egypt",
    added: "2026-10-18",
    colour: "#2453A3",
    href: "games/gods-of-ancient-egypt/index.html"
  },
  {
    id: "purrrrrfect-piano",
    title: "Purrrrrfect Piano",
    blurb: "Tap the falling tiles in time and earn Pusheens.",
    players: ["maggie", "maeve"],
    subject: "Music",
    source: "Rhythm and keyboard practice",
    added: "2026-10-10",
    colour: "#7A4FB5",
    href: "games/purrrrrfect-piano/index.html"
  },
  {
    id: "whisker-and-pearl",
    title: "Whisker & Pearl",
    blurb: "Serve the cats at the café and climb the times tables.",
    players: ["maggie", "maeve"],
    subject: "Maths",
    source: "Times tables fluency",
    added: "2026-09-14",
    colour: "#E08A1E",
    href: "games/whisker-and-pearl/index.html"
  },
  {
    id: "shadow-keeper",
    title: "The Shadow Keeper of Misselthwaite",
    blurb: "Check Colin's shadow record and decide who is right.",
    players: ["maggie"],
    subject: "Science",
    source: "Light and shadow, set in The Secret Garden",
    added: "2026-09-13",
    colour: "#4C4677",
    href: "games/shadow-keeper/index.html"
  }
];
