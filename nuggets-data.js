/* Thameen: 'Did you know?' content, shared by the home screen and nuggets.html */
/* =========================================================
   CONTENT. Every nugget needs a source.
   kind: hadith | story | fact | sunnah | companions | prophets | mothers | women
   ========================================================= */
const NUGGETS = [
  {
    kind: "hadith",
    title: "Your smile counts!",
    quote: { who: "The Prophet ﷺ said:", words: "Your smiling in the face of your brother is charity." },
    discovery: "Charity isn't limited to giving money. A simple act of kindness, like greeting someone with a smile, can also be an act of charity.",
    prompt: { label: "Think about it", text: "Who could you make smile today?" },
    source: "Jamiʿ at-Tirmidhi 1956 · Graded Hasan by Darussalam",
    url: "https://qaf.ai/passages/f705bd1e-5c5c-5b35-bd11-944c876bcc2c"
  },
  {
    kind: "hadith",
    title: "Never underestimate a small good deed",
    body: ["The Prophet ﷺ encouraged people to protect themselves from the Fire, even if only by giving half a date in charity."],
    discovery: "You don't need to be wealthy to give charity. Even something very small can be meaningful.",
    prompt: { label: "Think about it", text: "What's one small act of generosity you can do today?" },
    source: "Sahih Muslim 1016a",
    url: "https://qaf.ai/passages/3f72d9a3-11ad-5151-947d-5555551da43e"
  },
  {
    kind: "hadith",
    title: "Words matter",
    quote: { who: "The Prophet ﷺ said:", words: "Whoever believes in Allah and the Last Day should speak good or remain silent." },
    discovery: "Our words matter. Before speaking, consider whether what we're about to say is good.",
    prompt: { label: "Your challenge", text: "Before your next reply today, pause for a moment and think about your words." },
    source: "Sahih al-Bukhari 6475 · Sahih Muslim 47",
    url: "https://qaf.ai/passages/69387255-1168-55d2-bab4-c3662e992725"
  },
  {
    kind: "story",
    title: "The woman of the two belts",
    body: [
      "When the Prophet ﷺ and Abu Bakr (RA) were preparing to migrate, Asma (RA) helped prepare their travel provisions.",
      "She couldn't find anything to tie the mouth of their food bag, so she tore a piece from her waist belt and used it.",
      "This earned her the nickname Dhat-un-Nitaqayn, meaning \"the woman of the two belts\"."
    ],
    prompt: { label: "A little takeaway", text: "Sometimes the smallest practical contributions become part of a remarkable story." },
    source: "Sahih al-Bukhari 2979",
    url: "https://qaf.ai/passages/f9737558-f7f5-59bd-ad0e-75cec530566c"
  },
  {
    kind: "story",
    title: "Anas ibn Malik (RA) served the Prophet ﷺ for ten years",
    body: ["Anas (RA) began serving the Prophet ﷺ when he was young. He later narrated that throughout those ten years, the Prophet ﷺ never even said \"uff\" to him, nor asked why he had done something or not done something."],
    source: "Sahih al-Bukhari 6038 · Sahih Muslim 2309",
    url: "https://qaf.ai/passages/32e8f3d6-7774-52d0-9226-5ca796b95c24"
  },
  {
    kind: "fact",
    title: "Abu Bakr wasn't his actual name!",
    body: ["The first Caliph, Abu Bakr (RA), was born Abdullah ibn Uthman. Abu Bakr was his kunya, a traditional Arabic form of address."],
    source: "Ibn al-Athīr, Usd al-Ghāba 3/309",
    url: "https://qaf.ai/passages/c8415e58-e7a6-5315-abfb-8ae71e0a4c73"
  },
  {
    kind: "sunnah",
    title: "Remove something harmful from someone's path",
    body: ["Removing something troublesome from a road is an act of goodness recognised in the Sunnah."],
    prompt: { label: "Try it today", text: "If you notice litter or something unsafe in a walkway, and it is safe to do so, clear it away." },
    source: "Sahih Muslim 2618b",
    url: "https://qaf.ai/passages/47687bac-236c-5dc3-b858-44c36fc79e8d"
  },
  {"kind": "companions", "title": "Why Ali loved the name \"Abu Turāb\"", "body": ["One day the Prophet ﷺ found Ali (RA) lying in the mosque. His cloak had slipped off his side and he was covered in dust.", "The Prophet ﷺ began wiping the dust off him, saying: \"Get up, Abu Turāb! Get up, Abu Turāb!\" Abu Turāb means \"father of dust\"."], "source": "Sahih al-Bukhari 3703, 6204, 6280", "url": "https://qaf.ai/passages/04d73eea-04cc-586f-a415-45a85765641c"},
  {"kind": "companions", "title": "The flag at Khaybar", "body": ["Before Khaybar, the Prophet ﷺ said he would give the flag to a man who loves Allah and His Messenger, and whom Allah and His Messenger love. Everyone spent the night hoping it would be them.", "In the morning he asked for Ali (RA), who was suffering from sore eyes. The Prophet ﷺ applied his saliva to his eyes and made dua, and they healed as if there had never been any pain. Then he gave him the flag."], "source": "Sahih al-Bukhari 3701 · Sahih Muslim 2406", "url": "https://qaf.ai/passages/464b9b8f-ceba-5fc9-a79b-6e025a85f077"},
  {"kind": "companions", "title": "Shaytan takes another path", "body": ["Some women of Quraysh were talking loudly with the Prophet ﷺ. When Umar (RA) asked to come in, they rushed behind the screen, and the Prophet ﷺ laughed.", "He then said to Umar: \"By the One in whose hand is my soul, whenever Shaytan meets you on a path, he takes a different path.\""], "source": "Sahih al-Bukhari 3683", "url": "https://qaf.ai/passages/aa052b62-6b93-522c-a777-73d04e4d3180"},
  {"kind": "companions", "title": "A palace in Jannah", "body": ["The Prophet ﷺ said he saw a palace in Jannah and asked whose it was. He was told: \"It belongs to Umar.\" He wanted to go in, but remembered Umar's protective jealousy.", "When Umar heard this, he wept and said: \"May my father and mother be sacrificed for you, O Messenger of Allah! Would I feel jealous over you?\""], "source": "Sahih al-Bukhari 3680 · Sahih Muslim 2395", "url": "https://qaf.ai/passages/3186a808-81ef-5315-a029-50ddd7aab6d0"},
  {"kind": "companions", "title": "The angels are shy of him", "body": ["The Prophet ﷺ was relaxing at home when Abu Bakr and then Umar came in, and he stayed as he was. When Uthman (RA) came, he sat up and straightened his clothes.", "Aisha (RA) asked why. He said: \"Should I not feel shy before a man whom the angels feel shy of?\""], "source": "Sahih Muslim 2401", "url": "https://qaf.ai/passages/19cb6cca-b87c-51cc-afb0-5d72fe9a3341"},
  {"kind": "companions", "title": "The well of Rūmah", "body": ["When the Prophet ﷺ arrived in Madinah, the only sweet water was the well of Rūmah. He ﷺ asked: \"Who will buy the well of Rūmah and put his bucket in it alongside the buckets of the Muslims, in return for something better in Paradise?\" Uthman bought it from his own wealth."], "source": "Jami' al-Tirmidhi; graded hasan.", "url": "https://qaf.ai/passages/5b4372ee-65f0-524a-8375-e87a1cbd019f"},
  {"kind": "companions", "title": "Nine broken swords", "body": ["Khalid ibn al-Walid (RA) said: \"On the day of Muʾtah, nine swords broke in my hand. Only a broad Yemeni sword was left in my hand.\""], "source": "Sahih al-Bukhari 4265", "url": "https://qaf.ai/passages/b4e51355-4c05-5149-a508-4472181b318a"},
  {"kind": "companions", "title": "\"A sword from the swords of Allah\"", "body": ["Before news of the battle of Muʾtah reached Madinah, the Prophet ﷺ told the people that Zayd, then Jaʿfar, then Ibn Rawāḥa had each taken the flag and been killed, with tears in his eyes.", "Then he said: \"Until the flag was taken by a sword from the swords of Allah, and Allah gave them victory.\" He meant Khalid ibn al-Walid."], "source": "Sahih al-Bukhari 4262", "url": "https://qaf.ai/passages/6742f23c-cb69-55fa-b69a-0767f7fde5ee"},
  {"kind": "companions", "title": "Khalid and the lizard", "body": ["A roasted lizard (ḍabb) was served to the Prophet ﷺ. When he was told what it was, he took his hand back.", "Khalid (RA) asked: \"Is it haram, O Messenger of Allah?\" He said: \"No, but it is not found in the land of my people, so I find I don't like it.\" Khalid said: \"So I pulled it over and ate it, while the Messenger of Allah ﷺ watched.\""], "source": "Sahih al-Bukhari · Sahih Muslim 1946a", "url": "https://qaf.ai/passages/3f9b95b2-5374-5a99-b33c-3c269a388fdf"},
  {"kind": "companions", "title": "\"Afraid he'd put me last\"", "body": ["Amr ibn al-As (RA) asked the Prophet ﷺ who he loved most. He said: \"Aisha.\" Amr asked: \"And among men?\" He said: \"Her father.\" \"Then who?\" \"Umar.\" Then he named more men.", "Amr said: \"So I kept quiet, afraid he would put me last.\""], "source": "Sahih al-Bukhari 3662, 4358 · Sahih Muslim 2384", "url": "https://qaf.ai/passages/da18760d-30c1-5bde-ad99-a5260b3383b7"},
  {"kind": "companions", "title": "He couldn't describe the Prophet's ﷺ face", "body": ["On his deathbed, Amr ibn al-As (RA) said no one was more beloved to him than the Messenger of Allah ﷺ, or greater in his eyes.", "Out of respect, he could never bring himself to look at him fully. \"If I were asked to describe him, I could not, because I never filled my eyes with him.\""], "source": "Sahih Muslim 121", "url": "https://qaf.ai/passages/478c08b4-25ec-5cea-90fe-c61c8317fe5b"},
  {"kind": "companions", "title": "\"Show me the market\"", "body": ["When Abdur-Rahman ibn Awf (RA) arrived in Madinah, his new brother Saʿd ibn al-Rabīʿ offered him half his wealth. He said: \"May Allah bless you in your family and your wealth. Show me the market.\"", "He came back that same day with a small profit."], "source": "Sahih al-Bukhari 2049, 3780", "url": "https://qaf.ai/passages/8a3767cd-0c4a-5074-8750-d19767856386"},
  {"kind": "companions", "title": "The Prophet ﷺ prayed behind him", "body": ["On the journey to Tabuk, the Prophet ﷺ was delayed, so the people put Abdur-Rahman ibn Awf (RA) forward to lead the dawn prayer on time.", "The Prophet ﷺ arrived, joined behind him for one rakʿah and completed the other himself. Then he told them: \"You did well.\""], "source": "Sahih Muslim 274", "url": "https://qaf.ai/passages/a1ffd926-90f1-5b2f-bef5-017e22379f76"},
  {"kind": "companions", "title": "Footsteps in Jannah", "body": ["The Prophet ﷺ said to Bilal (RA): \"Tell me the deed you hope most from, because I heard your footsteps ahead of me in Jannah.\"", "Bilal said: whenever he made wuḍūʾ, at any hour of the night or day, he prayed with it whatever Allah allowed him to pray."], "source": "Sahih al-Bukhari 1149 · Sahih Muslim 2458", "url": "https://qaf.ai/passages/7b68343e-ae2f-52f8-a327-d412806abc3a"},
  {"kind": "companions", "title": "Umar called him \"our master\"", "body": ["Umar ibn al-Khattab (RA) used to say: \"Abu Bakr is our master, and he freed our master\", meaning Bilal (RA)."], "source": "Sahih al-Bukhari 3754", "url": "https://qaf.ai/passages/cdd02919-16ce-5312-b162-ed77f4c0abb4"},
  {"kind": "prophets", "title": "The stone that ran off with his clothes", "body": ["Musa (AS) was very modest and always bathed alone, so some of the Children of Israel claimed he must be hiding a defect.", "One day he put his clothes on a stone while he bathed, and the stone ran off with them! Musa chased it, calling \"My clothes, O stone!\", until he reached a group of them. They saw nothing was wrong with him, and Allah cleared him of what they said."], "source": "Sahih al-Bukhari 278, 3404 · Sahih Muslim 339", "url": "https://qaf.ai/passages/167fc251-02e7-5d84-a8ed-c187d782663c"},
  {"kind": "prophets", "title": "Showered with golden locusts", "body": ["While Ayyub (AS) was bathing, locusts of gold fell on him, and he began gathering them into his garment.", "His Lord called to him: \"Did I not make you rich enough not to need what you see?\" He said: \"Yes, by Your might! But I can never do without Your blessing.\""], "source": "Sahih al-Bukhari 3391", "url": "https://qaf.ai/passages/1046fe65-12bb-5abd-ad84-8b5b256ee7d7"},
  {"kind": "prophets", "title": "Musa and the Angel of Death", "body": ["The Angel of Death was sent to Musa (AS), and Musa struck him. Scholars explain that he came in human form and Musa did not recognise him.", "Allah sent him back with an offer: Musa could put his hand on the back of an ox and live a year for every hair under it. Musa asked: \"Then what?\" \"Then death.\" He said: \"Then let it be now,\" and asked to be brought close to the Holy Land."], "source": "Sahih al-Bukhari 1339, 3407 · Sahih Muslim 2372", "url": "https://qaf.ai/passages/0d105746-3109-5b22-8a3c-71c9510eb1b4"},
  {"kind": "prophets", "title": "A king who worked with his hands, and a carpenter prophet", "body": ["The Prophet ﷺ said: \"No one has ever eaten better food than what he earns with his own hands. The Prophet of Allah Dawud used to eat from the work of his hands.\"", "He ﷺ also said: \"Zakariyya was a carpenter.\""], "source": "Sahih al-Bukhari (Dawud) · Sahih Muslim 2379 (Zakariyya)", "url": "https://qaf.ai/passages/30dfe79c-4d3a-5fde-ae1c-d1585f229647"},
  {"kind": "mothers", "title": "The race and the rematch", "body": ["On a journey, Aisha (RA) raced the Prophet ﷺ and won.", "Years later, after she had put on some weight, they raced again and this time he won. He said: \"This one makes up for that one.\""], "source": "Sunan Abi Dawud 2578 · Graded Sahih by al-Albani", "url": "https://qaf.ai/passages/7f0f3c3c-cd69-547e-8528-6275cd60b098"},
  {"kind": "mothers", "title": "Allah sent her His salām", "body": ["Jibril came to the Prophet ﷺ and said: \"Here is Khadijah coming to you with a dish of food. When she reaches you, give her salām from her Lord and from me, and give her the good news of a house in Jannah made of hollowed pearl, with no noise and no tiredness.\""], "source": "Sahih al-Bukhari 3820 · Sahih Muslim 2432", "url": "https://qaf.ai/passages/dea53bc3-a63e-576e-87db-e285461cc62b"},
  {"kind": "mothers", "title": "Whose hand is longest?", "body": ["The Prophet ﷺ told his wives: \"The first of you to join me will be the one with the longest hand.\" So they used to compare whose hand was longest.", "It turned out to be Zaynab bint Jahsh (RA). She worked with her own hands and gave in charity. In one narration, the wives measured their hands against the wall, and only later understood he meant generosity."], "source": "Sahih Muslim 2452 · Sahih al-Bukhari 1420 · al-Hakim (the wall detail)", "url": "https://qaf.ai/passages/4ea13cc6-3682-50f1-96f7-06c0764d10c9"},
  {"kind": "mothers", "title": "The same spot on the cup", "body": ["Aisha (RA) said that when she drank and passed the cup to the Prophet ﷺ, he would put his mouth on the very spot where hers had been, and drink."], "source": "Sahih Muslim 300", "url": "https://qaf.ai/passages/78d8b669-f135-528e-8569-d1782214deff"},
  {"kind": "women", "title": "A woman of Paradise, walking on earth", "body": ["Ibn Abbas (RA) pointed out a Black woman and said: \"Shall I show you a woman of the people of Paradise?\"", "She had seizures and asked the Prophet ﷺ to pray for her. He said: \"If you wish, be patient and you will have Paradise, or if you wish, I will ask Allah to cure you.\" She chose patience, and asked him only to pray that she would not become uncovered, so he did. Her name was Umm Zufar."], "source": "Sahih al-Bukhari 5652 · Sahih Muslim 2576", "url": "https://qaf.ai/passages/5081a868-9ed7-5db4-81fe-bfee1361b3a5"},
  {"kind": "women", "title": "Part of a prophecy that came true", "body": ["The Prophet ﷺ woke up smiling in the home of Umm Haram (RA). He had been shown people of his ummah sailing the sea in the path of Allah, like kings on thrones.", "She asked him to pray that she would be among them, and he said: \"You are among the first of them.\" Years later, in the time of Muʿawiya, she sailed with them."], "source": "Sahih al-Bukhari 2788, 2789 · Sahih Muslim 1912", "url": "https://qaf.ai/passages/0ee32c4a-9717-50c7-b788-e6be3daafa95"}
];

const PER_DAY = 5;
const KIND_LABEL = { hadith: "Hadith", story: "From the Seerah", fact: "Did you know?", sunnah: "Sunnah", companions: "Companions", prophets: "Prophets", mothers: "Mothers of the Believers", women: "Women in Islam" };
/* each kind has its own tile colours: ground and line */
const KIND_TILE = {
  hadith: ['#12464a', '#9be0d3'], story: ['#3a1f45', '#e7abc8'], fact: ['#1d2a55', '#e6c47a'], sunnah: ['#173f30', '#a6dcae'],
  companions: ['#4a1d2a', '#f2b99c'], prophets: ['#0f3446', '#a3cfea'], mothers: ['#2e1c4a', '#cbb4f2'], women: ['#4a3216', '#f2d08c']
};

let uid = 0;
function motif(type, s, line) {
  const h = s / 2, q = s * .2, st = `fill="none" stroke="${line}" stroke-width="1.2"`;
  if (type === 0) return `<g ${st}><rect x="${q}" y="${q}" width="${s - 2 * q}" height="${s - 2 * q}"/><rect x="${q}" y="${q}" width="${s - 2 * q}" height="${s - 2 * q}" transform="rotate(45 ${h} ${h})"/><path d="M0 0L${q} ${q}M${s} 0L${s - q} ${q}M0 ${s}L${q} ${s - q}M${s} ${s}L${s - q} ${s - q}"/><circle cx="${h}" cy="${h}" r="${s * .09}"/></g>`;
  if (type === 1) { let g = ''; for (let k = 0; k < 4; k++) g += `<rect x="${s * .22}" y="${s * .22}" width="${s * .56}" height="${s * .56}" transform="rotate(${k * 22.5} ${h} ${h})"/>`; return `<g ${st}>${g}<circle cx="${h}" cy="${h}" r="${s * .13}"/><path d="M${h} 0V${s * .1}M${h} ${s}V${s * .9}M0 ${h}H${s * .1}M${s} ${h}H${s * .9}"/></g>`; }
  if (type === 2) return `<g ${st}><path d="M0 ${h}L${h} 0L${s} ${h}L${h} ${s}Z"/><path d="M${h} ${s * .18}L${s * .82} ${h}L${h} ${s * .82}L${s * .18} ${h}Z"/><circle cx="0" cy="0" r="${s * .14}"/><circle cx="${s}" cy="0" r="${s * .14}"/><circle cx="0" cy="${s}" r="${s * .14}"/><circle cx="${s}" cy="${s}" r="${s * .14}"/><circle cx="${h}" cy="${h}" r="${s * .06}"/></g>`;
  const r = s * .3, pts = k => Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 3 * i + k; return `${(h + r * Math.cos(a)).toFixed(1)},${(h + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
  return `<g ${st}><polygon points="${pts(0)}"/><polygon points="${pts(Math.PI / 6)}"/><circle cx="${h}" cy="${h}" r="${s * .44}"/><path d="M0 0L${s} ${s}M${s} 0L0 ${s}" opacity=".45"/></g>`;
}
const dayNum = Math.floor(Date.now() / 86400000);
const todays = (() => {
  let seed = dayNum;
  const rand = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pool = NUGGETS.map(v => [rand(), v]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
  const out = [];
  while (out.length < Math.min(PER_DAY, NUGGETS.length) && pool.length) {
    const last = out[out.length - 1];
    let i = pool.findIndex(n => !last || n.kind !== last.kind);
    if (i < 0) i = 0;
    out.push(pool.splice(i, 1)[0]);
  }
  return out;
})();
