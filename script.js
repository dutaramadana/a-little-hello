// Two moods:
// - Warm ("Give me a hug", and the first message on every visit): any + ancient + figures
//   + the list for the current time of day. These continue the sentence "Good <time of day>, ..."
//   so they start lowercase.
// - Cold ("Give me a push"): the `cold` list at the end. The page turns dark and the
//   greeting is hidden, so these stand on their own and start with a capital letter.
const messages = {
  // ---------- Warm ----------
  any: [
    "may good things happen to you.",
    "you're doing better than you think.",
    "the world is a little brighter with you in it.",
    "be gentle with yourself today.",
    "small steps still move you forward.",
    "you deserve the same kindness you give to others.",
    "your effort matters, even when no one sees it.",
    "it's okay to not have everything figured out.",
    "you are allowed to rest.",
    "someone out there is really glad you exist.",
    "be proud of how far you've come.",
    "your pace is perfectly fine.",
    "you are more than what you get done.",
    "you've made it through every hard day so far.",
    "may you find a little reason to smile.",
    "you are enough, just as you are.",
    "keep going, you're closer than you think.",
    "thank you for not giving up.",
    "you matter more than you know.",
    "it's okay to ask for help.",
    "your feelings are valid.",
    "you are not behind, you are on your own path.",
    "may kindness find its way to you.",
    "you are worthy of good things.",
    "mistakes just mean you're trying.",
    "you bring something special to this world.",
    "one bad day doesn't define you.",
    "there's no one else quite like you.",
    "you're allowed to start over as many times as you need.",
    "may your heart feel light.",
    "you are growing, even if you can't see it yet.",
    "your kindness makes a difference.",
    "you are loved more than you realize.",
    "you don't need to earn your rest.",
    "it's okay to go slow.",
    "you're stronger than you feel right now.",
    "may peace find you wherever you are.",
    "good things take time, and so do you.",
    "you are doing the best you can, and that's enough.",
    "your story isn't over yet.",
    "you're allowed to be proud of small wins.",
    "you make the people around you better.",
    "may you be surrounded by people who care.",
    "the hard part won't last forever.",
    "you've got this, one breath at a time.",
    "there's still so much good waiting for you.",
    "don't forget to be kind to yourself too.",
    "you are a good person trying your best.",
    "may something make you laugh soon.",
    "your presence is a gift.",
    "it's okay to take a break from being strong.",
    "you are not alone in this.",
    "your dreams are worth chasing.",
    "may you feel safe and at ease.",
    "the little things you do really count.",
    "you're allowed to change your mind.",
    "you deserve some good news.",
    "you're handling more than people know.",
    "better days are already on their way to you.",
    "the best parts of your life may still be ahead of you.",
    "somewhere, something good is quietly growing for you.",
    "flowers grow back, and so will you.",
    "the sky has seen many storms, and it's still beautiful. So are you.",
    "you are allowed to hope again.",
    "the things you're worried about may turn out just fine.",
    "there are people who would be so happy to hear from you.",
    "you might be the reason someone smiled today.",
    "hope looks good on you.",
    "you were made for brighter days.",
    "someday you'll look back and be so glad you kept going.",
    "your laugh is one of the world's good things.",
    "even on cloudy days, the sun hasn't gone anywhere.",
    "what's meant for you won't pass you by.",
    "you're allowed to take up space.",
    "it's never too late to bloom.",
    "your soft heart is a strength, not a weakness.",
    "the light in you has never gone out.",
    "joy is still possible, even now.",
    "there's so much love out there with your name on it.",
    "the people who love you are cheering for you.",
    "you're going to be okay. Really.",
    "it's hard, and you're doing it anyway.",
    "the hard days are building a stronger you.",
    "you're not stuck, you're just not done yet.",
    "the first to apologize is the bravest. The first to forgive is the strongest. The first to forget is the happiest.",
  ],

  // Old sayings from civilizations around the world.
  // `original` (optional) is shown in its own language under the message, followed by `source`.
  ancient: [
    { text: "this too shall pass.", original: "این نیز بگذرد", source: "Persian proverb" },
    { text: "remember to live.", original: "Memento vivere", source: "Latin" },
    { text: "through adversity to the stars.", original: "Per aspera ad astra", source: "Latin" },
    { text: "while there's breath, there's hope.", original: "Dum spiro, spero", source: "Latin" },
    { text: "some things are solved by walking.", original: "Solvitur ambulando", source: "Latin" },
    { text: "love conquers all.", original: "Omnia vincit amor", source: "Virgil" },
    { text: "you can, because you believe you can.", original: "Possunt, quia posse videntur", source: "Virgil" },
    { text: "perhaps one day even this will be a joy to remember.", original: "Forsan et haec olim meminisse iuvabit", source: "Virgil" },
    { text: "never despair.", original: "Nil desperandum", source: "Horace" },
    { text: "remember to keep a calm mind in hard times.", original: "Aequam memento rebus in arduis servare mentem", source: "Horace" },
    { text: "we suffer more often in imagination than in reality.", original: "Saepius opinione quam re laboramus", source: "Seneca" },
    { text: "if you wish to be loved, love.", original: "Si vis amari, ama", source: "Seneca" },
    { text: "wherever there is a person, there is room for kindness.", original: "Ubicumque homo est, ibi beneficii locus est", source: "Seneca" },
    { text: "very little is needed to make a happy life.", source: "Marcus Aurelius" },
    { text: "be strong, my heart, you have endured worse than this.", original: "τέτλαθι δή, κραδίη", source: "Homer, Odyssey" },
    { text: "everything flows.", original: "Πάντα ῥεῖ", source: "Heraclitus" },
    { text: "slow and steady wins the race.", source: "Aesop's Fables" },
    { text: "a journey of a thousand miles begins with a single step.", original: "千里之行，始於足下", source: "Laozi" },
    { text: "whoever knows they have enough is rich.", original: "知足者富", source: "Laozi" },
    { text: "is it not a joy to have friends come from afar?", original: "有朋自遠方來，不亦樂乎", source: "Confucius" },
    { text: "dripping water wears through stone.", original: "水滴石穿", source: "Chinese proverb" },
    { text: "a loss may turn out to be a blessing.", original: "塞翁失馬，焉知非福", source: "Chinese proverb" },
    { text: "fall seven times, stand up eight.", original: "七転び八起き", source: "Japanese proverb" },
    { text: "after the rain, the ground grows firmer.", original: "雨降って地固まる", source: "Japanese proverb" },
    { text: "treasure this moment, it comes only once.", original: "一期一会", source: "Japanese saying" },
    { text: "may all beings be happy.", original: "सर्वे भवन्तु सुखिनः", source: "Sanskrit prayer" },
    { text: "the whole world is one family.", original: "वसुधैव कुटुम्बकम्", source: "Maha Upanishad" },
    { text: "follow your heart as long as you live.", source: "Ptahhotep, Ancient Egypt" },
    { text: "people are each other's joy.", original: "Maðr er manns gaman", source: "Hávamál, Old Norse" },
    { text: "people live in each other's shelter.", original: "Ar scáth a chéile a mhaireann na daoine", source: "Irish proverb" },
    { text: "a person is a person through other people.", original: "Umuntu ngumuntu ngabantu", source: "Zulu proverb" },
    { text: "slowly, as long as you get there.", original: "Alon-alon asal kelakon", source: "Javanese proverb" },
    { text: "hardship first, and joy will follow.", original: "Bersakit-sakit dahulu, bersenang-senang kemudian", source: "Malay pantun" },
    { text: "those who are sincere will find what they seek.", original: "Sing sapa temen bakal tinemu", source: "Javanese proverb" },
    { text: "no act of kindness, no matter how small, is ever wasted.", source: "Aesop's Fables" },
    { text: "whoever keeps trying will find their way.", original: "مَنْ جَدَّ وَجَدَ", source: "Arabic proverb" },
    { text: "shared joy is double joy, and shared sorrow is half a sorrow.", original: "Delad glädje är dubbel glädje, delad sorg är halv sorg", source: "Swedish proverb" },
    { text: "no bad time lasts a hundred years.", original: "No hay mal que dure cien años", source: "Spanish proverb" },
    { text: "may the road rise up to meet you, and the wind be always at your back.", original: "Go n-éirí an bóthar leat", source: "Irish blessing" },
    { text: "even if the sky falls, there is always a way through.", original: "하늘이 무너져도 솟아날 구멍이 있다", source: "Korean proverb" },
    { text: "good fortune comes to the home where there is laughter.", original: "笑う門には福来る", source: "Japanese proverb" },
    { text: "when the worst is over, good times will come.", original: "否極泰來", source: "Chinese proverb" },
    { text: "just when the road seems to end, a new village appears among the willows and flowers.", original: "山重水複疑無路，柳暗花明又一村", source: "Lu You, Song dynasty" },
    { text: "heavy or light, we carry it together.", original: "Berat sama dipikul, ringan sama dijinjing", source: "Indonesian proverb" },
    { text: "to live is to shine for others.", original: "Urip iku urup", source: "Javanese saying" },
    { text: "teach one another, love one another, care for one another.", original: "Silih asah, silih asih, silih asuh", source: "Sundanese saying" },
    { text: "patience is the key to relief.", original: "الصَّبْرُ مِفْتَاحُ الفَرَجِ", source: "Arabic proverb" },
    { text: "the world lives on hope.", original: "دنیا به امید زنده است", source: "Persian proverb" },
    { text: "turn your face to the sun, and the shadows will fall behind you.", original: "Hurihia tō aroaro ki te rā, tukuna tō ātārangi kia taka ki muri i a koe", source: "Māori proverb" },
    { text: "with patience, there's a warm meal at the end.", original: "Kapag may tiyaga, may nilaga", source: "Filipino proverb" },
  ],

  // Quotes from well-known people, shown the same way as the old sayings.
  figures: [
    { text: "there is nothing impossible to him who will try.", source: "Alexander the Great" },
    { text: "you've made this day a special day, just by being you.", source: "Fred Rogers" },
    { text: "there's no person in the whole world like you, and I like you just the way you are.", source: "Fred Rogers" },
    { text: "think of all the beauty still left around you and be happy.", source: "Anne Frank" },
    { text: "although the world is full of suffering, it is full also of the overcoming of it.", source: "Helen Keller" },
    { text: "alone we can do so little; together we can do so much.", source: "Helen Keller" },
    { text: "sometimes our light goes out, but is blown again into flame by an encounter with another human being.", source: "Albert Schweitzer" },
    { text: "because you are alive, everything is possible.", source: "Thich Nhat Hanh" },
    { text: "often when you think you're at the end of something, you're at the beginning of something else.", source: "Fred Rogers" },
    { text: "in spite of everything, I still believe that people are really good at heart.", source: "Anne Frank" },
    { text: "laughter is sunshine; it chases winter from the human face.", original: "Le rire, c'est le soleil : il chasse l'hiver du visage humain", source: "Victor Hugo, Les Misérables" },
    { text: "forgive others, not because they deserve forgiveness, but because you deserve peace.", source: "Jonathan Lockwood Huie" },
  ],
  morning: [
    "may today be kind to you.",
    "a fresh start is waiting for you.",
    "may your coffee be warm and your worries be small.",
    "today is a new page, write it gently.",
    "you woke up, and that's already a win.",
    "may the sun bring you something to look forward to.",
    "take a deep breath, today is yours.",
    "start slow, there's no rush.",
    "may your breakfast be tasty and your day be easy.",
    "new day, new chances.",
    "may today hold a nice surprise for you.",
    "you're ready for whatever today brings.",
    "let yesterday stay in yesterday.",
    "may your morning be as bright as you are.",
    "may something good find you today.",
    "don't forget to drink some water.",
    "remember to stretch a little.",
    "may your to-do list be kind to you.",
    "tackle one thing at a time, no need to rush.",
    "may the people you meet today be kind.",
    { text: "seize the day.", original: "Carpe diem", source: "Horace" },
    { text: "of each day make a feast of rejoicing.", source: "Epic of Gilgamesh, Mesopotamia" },
    "every sunrise is proof that things can begin again.",
    "the sun came back for you, just like it always does.",
    "the birds are already singing for your new day.",
    "whatever today brings, you won't face it alone.",
    { text: "starting is already half the journey.", original: "시작이 반이다", source: "Korean proverb" },
  ],
  afternoon: [
    "hope your day is going gently.",
    "you're doing great so far.",
    "it's a good day to be proud of yourself.",
    "don't forget to eat something good.",
    "take a little break, you've earned it.",
    "step away from the screen for a moment.",
    "refuel, you've been working hard.",
    "a good meal can fix a lot of things.",
    "pause, breathe, then carry on.",
    "you've already done so much today.",
    "may the second half of your day be lighter.",
    "a glass of water and a deep breath might help.",
    "the day isn't over, good things can still happen.",
    "keep going, you're almost through today.",
    "a little snack and a short stretch might do wonders.",
    "you've come this far today, be proud.",
    "it's okay if the day didn't go as planned.",
    "may the rest of your afternoon be smooth.",
    "slow down if you need to, the day can wait.",
    "a cup of tea might be a good idea right now.",
    "you're closer to the end of the day than the start.",
    "may the afternoon sun warm your heart.",
    "the best part of today might still be on its way.",
    "there's still plenty of sunlight left in today.",
    "you're allowed to enjoy the little moments in between.",
    "someone is probably thinking of you fondly right now.",
  ],
  evening: [
    "you did enough today.",
    "let the day go, you did your best.",
    "may your evening be slow and peaceful.",
    "time to rest, you've earned it.",
    "may dinner be warm and the company be kind.",
    "be proud of what you did today, big or small.",
    "let your shoulders drop, the day is done.",
    "whatever didn't get done can wait until tomorrow.",
    "may the sunset remind you that endings can be beautiful.",
    "treat yourself to something nice tonight.",
    "you showed up today, and that matters.",
    "may your evening be full of little comforts.",
    "look up for a moment, the sky is painting something just for you.",
    "the day is softening, and you can too.",
    { text: "clouds come floating into my life, no longer to carry rain or usher storm, but to add color to my sunset sky.", source: "Rabindranath Tagore" },
    "may your home feel warm tonight.",
    "the evening is here to hold you gently.",
    "today counted, even the quiet parts.",
    { text: "there is nothing like staying at home for real comfort.", source: "Jane Austen, Emma" },
  ],
  night: [
    "rest well, tomorrow can wait.",
    "may your dreams be soft and kind.",
    "whatever happened today, you made it through.",
    "it's okay to put the worries down for tonight.",
    "sleep well, you deserve it.",
    "tomorrow is a brand new chance.",
    "close your eyes, you're safe now.",
    "the stars are out, and it's your turn to rest.",
    "the moon is keeping watch, you can let go now.",
    "be kind to your tired heart tonight.",
    "may you wake up feeling refreshed.",
    "don't stay up too late, okay?",
    "thank you for getting through another day.",
    "may tonight be quiet and gentle with you.",
    "the worries can wait until tomorrow, or forever.",
    "even the longest night is followed by a morning.",
    "the stars came out just to keep you company.",
    { text: "isn't it nice to think that tomorrow is a new day with no mistakes in it yet?", source: "L.M. Montgomery, Anne of Green Gables" },
    { text: "faith is the bird that feels the light and sings when the dawn is still dark.", source: "Rabindranath Tagore" },
    "tomorrow has good things waiting, so rest up for them.",
    "the night sky is full of wishes, and one of them is for you.",
    "may tomorrow greet you kindly.",
    { text: "if you shed tears when you miss the sun, you also miss the stars.", source: "Rabindranath Tagore" },
    { text: "may we all live long, and share the same lovely moon though a thousand miles apart.", original: "但願人長久，千里共嬋娟", source: "Su Shi, Song dynasty" },
    { text: "tomorrow, a new wind will blow.", original: "明日は明日の風が吹く", source: "Japanese proverb" },
    { text: "a good laugh and a long sleep are the best cures in the doctor's book.", original: "Gáire maith agus codladh fada, an dá leigheas is fearr i leabhar an dochtúra", source: "Irish proverb" },
  ],

  // ---------- Cold ----------
  // Blunt, but never against the visitor: every line pushes toward something.
  cold: [
    // Blunt lines
    "No one cares. Work harder.",
    "Just do it. Nobody's watching anyway.",
    "Some days even the devil sits back and admires your work.",
    "The world doesn't owe you anything. Go earn it.",
    "Nobody remembers who almost did it.",
    "Nobody is impressed by your excuses.",
    "Excuses feel comfortable, but they won't build what you want.",
    "Wishing costs nothing, and gets you exactly that.",
    "Comfort zones are nice. Nothing grows there.",
    "You don't have to feel like it. You just have to do it.",
    "Results don't care about your mood.",
    "Discipline will carry you on the days motivation doesn't show up.",
    "The clock is running. Are you?",
    "Nobody wins by waiting. Go get it.",
    "Stop waiting for the perfect moment. Start with this one.",
    "Stop scrolling. Start doing.",
    "Less overthinking, more doing. You already know what to do.",
    "Someone with less is doing more right now.",
    "If it were easy, everyone would do it.",
    "Average is a choice. So is great.",
    "You can complain, or you can climb. Pick one.",
    "Choose the harder thing. You'll thank yourself later.",
    "Nobody can do this part for you, and that's exactly why you'll be proud of it.",
    "No one is coming to do it for you, so go show yourself what you can do.",
    "Your future self is counting on what you do today.",
    "The person you want to become is built on days like this.",
    "Do it scared, do it tired, but do it.",
    "Tired is allowed. Giving up on yourself isn't.",
    "Cry if you need to. Then get back to work.",
    "Rest if you must, but don't quit.",
    "One more try. That's all you need right now.",
    "You didn't come this far to only come this far.",
    "Stop doubting yourself. You've already proven you can.",
    "Prove them wrong. Better yet, prove yourself right.",
    "You've survived worse. Now go win this one.",
    "The comeback is always stronger than the setback.",
    "It won't be easy, but it will be worth it.",
    "The climb is steep because the view is worth it.",
    "Sweat now, smile later.",

    // Old sayings and ancient voices
    { text: "Fortune favors the bold.", original: "Audentes fortuna iuvat", source: "Virgil" },
    { text: "Hard work conquers everything.", original: "Labor omnia vincit", source: "Virgil" },
    { text: "Whoever endures, wins.", original: "Vincit qui patitur", source: "Latin" },
    { text: "Be patient and tough; someday this pain will be useful to you.", original: "Perfer et obdura; dolor hic tibi proderit olim", source: "Ovid" },
    { text: "It's not because things are difficult that we don't dare; it's because we don't dare that they are difficult.", original: "Non quia difficilia sunt non audemus, sed quia non audemus difficilia sunt", source: "Seneca" },
    { text: "Waste no more time arguing about what a good man should be. Be one.", source: "Marcus Aurelius" },
    { text: "What stands in the way becomes the way.", source: "Marcus Aurelius" },
    { text: "First say to yourself what you would be, and then do what you have to do.", source: "Epictetus" },
    { text: "I will either find a way or make one.", original: "Aut viam inveniam aut faciam", source: "Hannibal" },
    { text: "Whoever seeks the heights must give up some sleep.", original: "مَنْ طَلَبَ العُلَا سَهِرَ اللَّيَالِي", source: "Imam al-Shafi'i" },
    { text: "A sword's edge comes from the grindstone; the plum blossom's scent comes from the bitter cold.", original: "寶劍鋒從磨礪出，梅花香自苦寒來", source: "Chinese saying" },
    { text: "Persistence is power.", original: "継続は力なり", source: "Japanese proverb" },
    { text: "Every success has its price.", original: "Jer basuki mawa beya", source: "Javanese proverb" },

    // Well-known people
    { text: "Knowing is not enough; we must apply. Willing is not enough; we must do.", original: "Es ist nicht genug zu wissen, man muß auch anwenden; es ist nicht genug zu wollen, man muß auch tun", source: "Johann Wolfgang von Goethe" },
    { text: "Victory belongs to the most persevering.", original: "La victoire appartient au plus persévérant", source: "Napoleon Bonaparte" },
    { text: "The best way out is always through.", source: "Robert Frost" },
    { text: "Do what you can, with what you have, where you are.", source: "Theodore Roosevelt" },
    { text: "You must do the thing you think you cannot do.", source: "Eleanor Roosevelt" },
    { text: "Never give in, never give in, never, never, never.", source: "Winston Churchill" },
    { text: "Don't quit. Suffer now and live the rest of your life as a champion.", source: "Muhammad Ali" },
    { text: "I've failed over and over and over again in my life. And that is why I succeed.", source: "Michael Jordan" },
    { text: "Be so good they can't ignore you.", source: "Steve Martin" },
    { text: "Never give up. Today is hard, tomorrow will be worse, but the day after tomorrow will be sunshine.", source: "Jack Ma" },
    { text: "Discipline equals freedom.", source: "Jocko Willink" },
    { text: "You are in danger of living a life so comfortable and soft that you will die without ever realizing your true potential.", source: "David Goggins" },
  ],
};

// Greetings — the part between *asterisks* is shown in the accent color.
// Each one ends with a comma, because the message continues the sentence.
// Half of the visits get "Good <time of day>,", the other half a friendly hello.
const friendlyGreetings = ["Hello *there*,", "Hey *there*,", "Oh, *hello*,", "*Hey*,", "*Hi*,"];

// Only used for people who have been here before
const returningGreetings = ["Welcome *back*,", "Hello *again*,", "Good to see you *again*,"];

const favicons = {
  morning: "🌅",
  afternoon: "☀️",
  evening: "🌇",
  night: "🌙",
};

// Scripts that look wrong when slanted: Arabic/Persian, Devanagari, Japanese, Chinese, Korean
const UPRIGHT_SCRIPTS = /[؀-ۿऀ-ॿ぀-ヿ㐀-鿿가-힣]/;

const mainEl = document.querySelector("main");
const greetingEl = document.getElementById("greeting");
const quoteEl = document.getElementById("quote");
const messageEl = document.getElementById("message");
const originEl = document.getElementById("origin");
const dateEl = document.getElementById("date");
const hugBtn = document.getElementById("hug");
const heartEl = hugBtn.querySelector(".heart");
const pushBtn = document.getElementById("push");
const pushArrowEl = pushBtn.querySelector(".push-arrow");
const orbEl = document.getElementById("orb");
const starsEl = document.getElementById("stars");
const embersEl = document.getElementById("embers");
const faviconEl = document.getElementById("favicon");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let currentPeriod = null;
let currentMessage = "";
let currentKind = "warm"; // "warm", or "cold" after "Give me a push"
let isChanging = false;

// Keys are prefixed with the repo name: all GitHub Pages sites of one account share storage.
const VISITED_KEY = "a-little-hello:visited";
const SEEN_KEY = "a-little-hello:seen";

// Messages already shown, so every message appears once before any of them repeats.
// Kept in the visitor's own browser, so it also carries over a refresh.
const seenMessages = loadSeenMessages();

// Decided once per visit, so the greeting stays put while the messages change
const isReturningVisitor = rememberVisit();
const useTimeGreeting = Math.random() < 0.5;
const friendlyGreeting = randomItem(
  isReturningVisitor ? [...friendlyGreetings, ...returningGreetings] : friendlyGreetings
);

function getPeriod(hour) {
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 21) return "evening";
  return "night"; // 21:00 – 04:59
}

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function loadSeenMessages() {
  try {
    const saved = JSON.parse(localStorage.getItem(SEEN_KEY)) ?? [];
    // Forget messages that have since been removed from the lists
    const known = new Set(Object.values(messages).flat().map((entry) => toEntry(entry).text));
    return new Set(saved.filter((text) => known.has(text)));
  } catch {
    return new Set(); // storage blocked or unreadable — just remember during this visit
  }
}

function saveSeenMessages() {
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify([...seenMessages]));
  } catch {
    // storage blocked — the list still works until the page is closed
  }
}

// Returns true if this browser has opened the page before, then remembers this visit.
// Only a "yes" flag and the list of messages already shown are kept in the visitor's
// own browser; nothing is sent anywhere.
function rememberVisit() {
  try {
    const hasVisited = localStorage.getItem(VISITED_KEY) === "yes";
    localStorage.setItem(VISITED_KEY, "yes");
    return hasVisited;
  } catch {
    return false; // storage blocked (e.g. some private modes) — treat as a first visit
  }
}

// "Morning, *sunshine*," → Morning, <em>sunshine</em>,
function renderGreeting(template) {
  const parts = template.split("*").map((part, i) => {
    if (i % 2 === 0) return part;
    const em = document.createElement("em");
    em.textContent = part;
    return em;
  });
  greetingEl.replaceChildren(...parts);
}

// Entries are either a plain string or an object { text, original?, source }
function toEntry(entry) {
  return typeof entry === "string" ? { text: entry } : entry;
}

// "warm" is the usual mix for this time of day; "cold" is the "Give me a push" list
function messagesFor(kind, period) {
  if (kind === "cold") return messages.cold;
  return [...messages.any, ...messages.ancient, ...messages.figures, ...messages[period]];
}

function pickMessage(kind, period) {
  const pool = messagesFor(kind, period).map(toEntry);

  let unseen = pool.filter((entry) => !seenMessages.has(entry.text));
  if (unseen.length === 0) {
    // Every message in this list has been shown: start a new round of it,
    // without repeating the current one right away
    for (const entry of pool) seenMessages.delete(entry.text);
    unseen = pool.filter((entry) => entry.text !== currentMessage);
  }

  const entry = randomItem(unseen);
  seenMessages.add(entry.text);
  saveSeenMessages();
  return entry;
}

function renderMessage(entry, startDelay = 0) {
  currentMessage = entry.text;

  // Wrap each word in a span so they can float in one after another
  const words = entry.text.split(" ");
  messageEl.replaceChildren();
  words.forEach((word, i) => {
    const span = document.createElement("span");
    span.className = "word";
    span.textContent = word;
    span.style.animationDelay = `${startDelay + i * 60}ms`;
    messageEl.append(span);
    if (i < words.length - 1) messageEl.append(" ");
  });

  // For old sayings and quotes, show the original words and where they come from
  originEl.replaceChildren();
  if (entry.source) {
    const inner = document.createElement("span");
    inner.className = "origin-inner";
    inner.style.animationDelay = `${startDelay + words.length * 60 + 250}ms`;

    if (entry.original) {
      const original = document.createElement("bdi"); // keeps right-to-left text (Persian) in place
      original.className = "origin-original";
      if (UPRIGHT_SCRIPTS.test(entry.original)) original.classList.add("is-upright");
      original.textContent = entry.original;
      inner.append(original, " — ");
    }

    const source = document.createElement("span");
    source.className = "origin-source";
    source.textContent = entry.source;
    inner.append(source);
    originEl.append(inner);
  }
}

function changeMessage(kind = "warm") {
  if (isChanging) return;
  isChanging = true;
  quoteEl.classList.add("is-leaving");
  setTimeout(() => {
    // "Give me a push" turns the page dark and hides the greeting; "Give me a hug" brings it back
    currentKind = kind;
    document.body.classList.toggle("is-push", kind === "cold");
    renderMessage(pickMessage(kind, currentPeriod));
    quoteEl.classList.remove("is-leaving");
    isChanging = false;
    placeOrb(new Date()); // a longer message can push the text up — make room if needed
  }, 350);
}

// The sun crosses the sky from 05:00 to 21:00, the moon from 21:00 to 05:00
function placeOrb(now, jump = false) {
  const minutes = now.getHours() * 60 + now.getMinutes();
  const isNight = minutes >= 21 * 60 || minutes < 5 * 60;
  const start = isNight ? 21 * 60 : 5 * 60;
  const length = isNight ? 8 * 60 : 16 * 60;
  const progress = ((minutes - start + 24 * 60) % (24 * 60)) / length;

  const width = window.innerWidth;
  const height = window.innerHeight;
  const radius = orbEl.offsetWidth / 2;
  const gap = 16;

  // An arc: low at the sides, high in the middle
  const x = (0.08 + progress * 0.84) * width;
  let y = (0.5 - 0.4 * Math.sqrt(Math.sin(progress * Math.PI))) * height;

  // Never cover the text: while above the text column, stay above the top of the content
  const column = messageEl.getBoundingClientRect();
  const contentTop = mainEl.getBoundingClientRect().top;
  const isOverText = x + radius > column.left - gap && x - radius < column.right + gap;
  if (isOverText) y = Math.min(y, contentTop - gap - radius);
  y = Math.max(y, -radius * 0.4); // on very short screens, just peek in from the top

  if (jump) orbEl.classList.add("no-transition");
  orbEl.style.left = `${x}px`;
  orbEl.style.top = `${y}px`;
  if (jump) {
    void orbEl.offsetWidth; // apply the new position before re-enabling the slide
    orbEl.classList.remove("no-transition");
  }
}

function createStars(count) {
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 80}%`;
    star.style.setProperty("--size", `${(Math.random() * 2 + 1).toFixed(1)}px`);
    star.style.setProperty("--duration", `${(Math.random() * 3 + 2).toFixed(1)}s`);
    star.style.animationDelay = `${(-Math.random() * 5).toFixed(1)}s`;
    fragment.append(star);
  }
  starsEl.append(fragment);
}

// Small sparks for the dark "Give me a push" sky, each with its own size, speed and path
function createEmbers(count) {
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const ember = document.createElement("span");
    ember.className = "ember";
    ember.style.setProperty("--x", `${(Math.random() * 100).toFixed(1)}%`);
    ember.style.setProperty("--size", `${(Math.random() * 2.5 + 1.5).toFixed(1)}px`);
    ember.style.setProperty("--duration", `${(Math.random() * 7 + 8).toFixed(1)}s`);
    ember.style.setProperty("--delay", `${(-Math.random() * 15).toFixed(1)}s`); // already mid-flight
    ember.style.setProperty("--rise", `${Math.round(Math.random() * 40 + 50)}vh`);
    ember.style.setProperty("--drift", `${Math.round(Math.random() * 120 - 60)}px`);
    ember.style.setProperty("--sway", `${(Math.random() * 2 + 2.5).toFixed(1)}s`);
    ember.style.setProperty("--peak", (Math.random() * 0.5 + 0.4).toFixed(2));
    fragment.append(ember);
  }
  embersEl.append(fragment);
}

function setFavicon(period) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${favicons[period]}</text></svg>`;
  faviconEl.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function update() {
  const now = new Date();
  const period = getPeriod(now.getHours());
  const periodChanged = period !== currentPeriod;

  dateEl.textContent =
    now.toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long" }) +
    " · " +
    now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

  placeOrb(now, periodChanged);

  if (periodChanged) {
    const isFirstLoad = currentPeriod === null;
    currentPeriod = period;
    document.body.dataset.period = period;
    renderGreeting(useTimeGreeting ? `Good *${period}*,` : friendlyGreeting);
    setFavicon(period);

    if (isFirstLoad) renderMessage(pickMessage("warm", period), 550);
    else if (currentKind === "warm") changeMessage(); // a push stays on screen until the visitor moves on
  }
}

// Re-check right when each new minute starts, so the clock and greeting stay accurate
function scheduleNextMinute() {
  const now = new Date();
  const msUntilNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds();
  setTimeout(() => {
    update();
    scheduleNextMinute();
  }, msUntilNextMinute);
}

hugBtn.addEventListener("click", () => {
  changeMessage("warm");
  if (!reducedMotion.matches) {
    // A little heartbeat
    heartEl.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.3)" },
        { transform: "scale(0.95)" },
        { transform: "scale(1.15)" },
        { transform: "scale(1)" },
      ],
      { duration: 700, easing: "ease-in-out" }
    );
  }
});

pushBtn.addEventListener("click", () => {
  changeMessage("cold");
  if (!reducedMotion.matches) {
    pushArrowEl.animate(
      [
        { transform: "translateY(0)" },
        { transform: "translateY(-6px)" },
        { transform: "translateY(0)" },
      ],
      { duration: 500, easing: "cubic-bezier(0.2, 0.75, 0.25, 1)" }
    );
  }
});

window.addEventListener("resize", () => placeOrb(new Date(), true));
document.fonts?.ready.then(() => placeOrb(new Date())); // text size settles once fonts load

createStars(90);
createEmbers(28);
update();
scheduleNextMinute();

// Turn on smooth color fades only after the first frame is drawn
requestAnimationFrame(() => {
  requestAnimationFrame(() => document.body.classList.remove("is-loading"));
});
