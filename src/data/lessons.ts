import { Lesson } from "@/types";

export const lessons: Lesson[] = [
  {
    id: "lesson-1",
    number: 1,
    title: "Greetings",
    description: "Learn to say hello, goodbye, and introduce yourself.",
    conversationContext:
      "You are meeting a Japanese person for the first time. Practice greeting them and introducing yourself. Keep it simple and friendly.",
    phrases: [
      { id: "l1p1", english: "Hello", romaji: "konnichiwa", syllables: ["kon", "ni", "chi", "wa"] },
      { id: "l1p2", english: "Good morning", romaji: "ohayou gozaimasu", syllables: ["o", "ha", "you", "go", "za", "i", "ma", "su"] },
      { id: "l1p3", english: "Good evening", romaji: "konbanwa", syllables: ["kon", "ban", "wa"] },
      { id: "l1p4", english: "Goodbye", romaji: "sayounara", syllables: ["sa", "you", "na", "ra"] },
      { id: "l1p5", english: "Nice to meet you", romaji: "hajimemashite", syllables: ["ha", "ji", "me", "ma", "shi", "te"] },
      { id: "l1p6", english: "My name is...", romaji: "watashi no namae wa...desu", syllables: ["wa", "ta", "shi", "no", "na", "ma", "e", "wa", "de", "su"] },
    ],
  },
  {
    id: "lesson-2",
    number: 2,
    title: "Self-Introduction",
    description: "Tell people about yourself — where you're from and what you do.",
    conversationContext:
      "You are at a casual meet-and-greet in Japan. Introduce yourself, say where you're from, and ask the other person about themselves.",
    phrases: [
      { id: "l2p1", english: "I'm from America", romaji: "amerika kara kimashita", syllables: ["a", "me", "ri", "ka", "ka", "ra", "ki", "ma", "shi", "ta"] },
      { id: "l2p2", english: "I'm a tourist", romaji: "kankoukyaku desu", syllables: ["kan", "kou", "kya", "ku", "de", "su"] },
      { id: "l2p3", english: "I don't speak Japanese well", romaji: "nihongo ga jouzu ja arimasen", syllables: ["ni", "hon", "go", "ga", "jou", "zu", "ja", "a", "ri", "ma", "sen"] },
      { id: "l2p4", english: "Please speak slowly", romaji: "yukkuri hanashite kudasai", syllables: ["yu", "kku", "ri", "ha", "na", "shi", "te", "ku", "da", "sa", "i"] },
      { id: "l2p5", english: "I'm studying Japanese", romaji: "nihongo o benkyou shiteimasu", syllables: ["ni", "hon", "go", "o", "ben", "kyou", "shi", "te", "i", "ma", "su"] },
    ],
  },
  {
    id: "lesson-3",
    number: 3,
    title: "At a Restaurant",
    description: "Order food, ask for the menu, and pay the bill like a local.",
    conversationContext:
      "You just walked into a small Japanese restaurant. The waiter greets you. Practice ordering food, asking about the menu, and paying.",
    phrases: [
      { id: "l3p1", english: "A table for one, please", romaji: "hitori desu", syllables: ["hi", "to", "ri", "de", "su"] },
      { id: "l3p2", english: "What do you recommend?", romaji: "osusume wa nan desu ka", syllables: ["o", "su", "su", "me", "wa", "nan", "de", "su", "ka"] },
      { id: "l3p3", english: "This one, please", romaji: "kore o kudasai", syllables: ["ko", "re", "o", "ku", "da", "sa", "i"] },
      { id: "l3p4", english: "It's delicious!", romaji: "oishii desu", syllables: ["o", "i", "shii", "de", "su"] },
      { id: "l3p5", english: "The check, please", romaji: "okaikei kudasai", syllables: ["o", "ka", "i", "ke", "i", "ku", "da", "sa", "i"] },
      { id: "l3p6", english: "Thank you for the meal", romaji: "gochisousama deshita", syllables: ["go", "chi", "sou", "sa", "ma", "de", "shi", "ta"] },
    ],
  },
  {
    id: "lesson-4",
    number: 4,
    title: "Getting Around",
    description: "Ask for directions, take trains, and navigate the city.",
    conversationContext:
      "You are at a train station in Tokyo trying to get to your hotel. Ask for help with directions and tickets.",
    phrases: [
      { id: "l4p1", english: "Where is the station?", romaji: "eki wa doko desu ka", syllables: ["e", "ki", "wa", "do", "ko", "de", "su", "ka"] },
      { id: "l4p2", english: "One ticket, please", romaji: "kippu o ichimai kudasai", syllables: ["ki", "ppu", "o", "i", "chi", "ma", "i", "ku", "da", "sa", "i"] },
      { id: "l4p3", english: "Which line should I take?", romaji: "dono sen ni noreba ii desu ka", syllables: ["do", "no", "sen", "ni", "no", "re", "ba", "i", "i", "de", "su", "ka"] },
      { id: "l4p4", english: "How long does it take?", romaji: "dono kurai kakarimasu ka", syllables: ["do", "no", "ku", "ra", "i", "ka", "ka", "ri", "ma", "su", "ka"] },
      { id: "l4p5", english: "Please take me to this address", romaji: "kono juusho made onegaishimasu", syllables: ["ko", "no", "juu", "sho", "ma", "de", "o", "ne", "ga", "i", "shi", "ma", "su"] },
    ],
  },
  {
    id: "lesson-5",
    number: 5,
    title: "Shopping & Numbers",
    description: "Buy things, ask about prices, and learn basic numbers.",
    conversationContext:
      "You are shopping at a market in Japan. Practice asking about prices, bargaining politely, and buying items.",
    phrases: [
      { id: "l5p1", english: "How much?", romaji: "ikura desu ka", syllables: ["i", "ku", "ra", "de", "su", "ka"] },
      { id: "l5p2", english: "I'm just looking", romaji: "miteiru dake desu", syllables: ["mi", "te", "i", "ru", "da", "ke", "de", "su"] },
      { id: "l5p3", english: "Do you have this in another color?", romaji: "hoka no iro wa arimasu ka", syllables: ["ho", "ka", "no", "i", "ro", "wa", "a", "ri", "ma", "su", "ka"] },
      { id: "l5p4", english: "I'll take this one", romaji: "kore ni shimasu", syllables: ["ko", "re", "ni", "shi", "ma", "su"] },
      { id: "l5p5", english: "Can I get a bag?", romaji: "fukuro o moraemasu ka", syllables: ["fu", "ku", "ro", "o", "mo", "ra", "e", "ma", "su", "ka"] },
      { id: "l5p6", english: "Tax-free, please", romaji: "menzei de onegaishimasu", syllables: ["men", "ze", "i", "de", "o", "ne", "ga", "i", "shi", "ma", "su"] },
    ],
  },
  {
    id: "lesson-6",
    number: 6,
    title: "At the Hotel",
    description: "Check in, ask about amenities, and handle common hotel situations.",
    conversationContext:
      "You just arrived at your hotel in Japan. Check in, ask about breakfast, Wi-Fi, and other amenities.",
    phrases: [
      { id: "l6p1", english: "I have a reservation", romaji: "yoyaku shiteimasu", syllables: ["yo", "ya", "ku", "shi", "te", "i", "ma", "su"] },
      { id: "l6p2", english: "What floor is my room?", romaji: "heya wa nankai desu ka", syllables: ["he", "ya", "wa", "nan", "ka", "i", "de", "su", "ka"] },
      { id: "l6p3", english: "Is breakfast included?", romaji: "choushoku wa tsuite imasu ka", syllables: ["chou", "sho", "ku", "wa", "tsu", "i", "te", "i", "ma", "su", "ka"] },
      { id: "l6p4", english: "Can I leave my luggage?", romaji: "nimotsu o azukete moraemasu ka", syllables: ["ni", "mo", "tsu", "o", "a", "zu", "ke", "te", "mo", "ra", "e", "ma", "su", "ka"] },
      { id: "l6p5", english: "Check-out, please", romaji: "chekkuauto onegaishimasu", syllables: ["che", "kku", "au", "to", "o", "ne", "ga", "i", "shi", "ma", "su"] },
    ],
  },
];
