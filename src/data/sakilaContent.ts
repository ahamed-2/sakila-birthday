const imageBase = `${import.meta.env.BASE_URL}images/sakila/`;

export interface SakilaPhoto {
  id: string;
  number: string;
  image: string;
  smallImage: string;
  original: string;
  alt: string;
  title: string;
  caption: string;
  note: string;
  focal: string;
  width: number;
  height: number;
  smallWidth: number;
  largeWidth: number;
}

export interface TimelineEntry {
  id: string;
  number: string;
  chapter: string;
  title: string;
  text: string;
  handwritten: string;
  photoId: string;
}

export interface BookPageContent {
  photoId: string;
  label: string;
  caption: string;
  handwritten: string;
}

export interface BookSpread {
  id: string;
  chapter: string;
  title: string;
  left: BookPageContent;
  right: BookPageContent;
  note: string;
  quote: string;
  pageNumbers: [string, string];
}

export interface OpenWhenLetter {
  id: string;
  trigger: string;
  stamp: string;
  preview: string;
  tone: 'blush' | 'lavender' | 'cream' | 'sage' | 'rose';
  paragraphs: string[];
  signature: string;
}

export interface FriendshipNote {
  id: string;
  label: string;
  text: string;
  tone: 'blush' | 'lavender' | 'cream' | 'sage' | 'rose';
  rotation: number;
}

export const photos: SakilaPhoto[] = [
  {
    id: 'sakila-01',
    number: '01',
    image: `${imageBase}sakila-01.webp`,
    smallImage: `${imageBase}sakila-01-sm.webp`,
    original: `${imageBase}sakila-01.jpg`,
    alt: 'Sakila in a green patterned saree, looking away beneath warm festival lights',
    title: 'The girl who makes everything feel like a celebration',
    caption: 'Festival lights, a green saree, and you looking like a painting.',
    note: 'Some moments are so beautiful they feel borrowed from a film. This is one of them.',
    focal: '50% 30%',
    width: 720,
    height: 1216,
    smallWidth: 414,
    largeWidth: 720,
  },
  {
    id: 'sakila-02',
    number: '02',
    image: `${imageBase}sakila-02.webp`,
    smallImage: `${imageBase}sakila-02-sm.webp`,
    original: `${imageBase}sakila-02.jpg`,
    alt: 'Sakila standing in a green field wearing a pink saree',
    title: 'Soft skies, your kind of magic',
    caption: 'The world went quiet, and you were still the prettiest thing in it.',
    note: 'You have a way of making ordinary places feel like somewhere worth remembering.',
    focal: '50% 35%',
    width: 960,
    height: 1280,
    smallWidth: 525,
    largeWidth: 960,
  },
  {
    id: 'sakila-03',
    number: '03',
    image: `${imageBase}sakila-03.webp`,
    smallImage: `${imageBase}sakila-03-sm.webp`,
    original: `${imageBase}sakila-03.jpg`,
    alt: 'Sakila in a black hijab and abaya standing in a sunlit field',
    title: 'A quiet kind of beautiful',
    caption: 'No filter needed. Just you, the field, and that calm.',
    note: 'There is a softness in you that makes people feel safe. I hope you know that.',
    focal: '50% 25%',
    width: 720,
    height: 1280,
    smallWidth: 394,
    largeWidth: 720,
  },
  {
    id: 'sakila-04',
    number: '04',
    image: `${imageBase}sakila-04.webp`,
    smallImage: `${imageBase}sakila-04-sm.webp`,
    original: `${imageBase}sakila-04.jpg`,
    alt: 'Sakila and her best friend standing together in white and purple outfits',
    title: 'Us — exactly as we are',
    caption: 'Two girls, one silly little promise: always.',
    note: 'If friendship had a photograph, I think it would look a lot like this.',
    focal: '50% 30%',
    width: 788,
    height: 1400,
    smallWidth: 394,
    largeWidth: 788,
  },
  {
    id: 'sakila-05',
    number: '05',
    image: `${imageBase}sakila-05.webp`,
    smallImage: `${imageBase}sakila-05-sm.webp`,
    original: `${imageBase}sakila-05.jpg`,
    alt: 'Sakila in a blue saree standing by a house with steps',
    title: 'Blue skies and better company',
    caption: "A blue saree, a familiar doorstep, and a day I'd happily live again.",
    note: "Home isn't always a place. Sometimes it's a person who makes you feel like you belong.",
    focal: '50% 30%',
    width: 1050,
    height: 1400,
    smallWidth: 525,
    largeWidth: 1050,
  },
  {
    id: 'sakila-06',
    number: '06',
    image: `${imageBase}sakila-06.webp`,
    smallImage: `${imageBase}sakila-06-sm.webp`,
    original: `${imageBase}sakila-06.jpg`,
    alt: 'Sakila in a black abaya standing by a bridge at sunset',
    title: 'Wherever the road goes',
    caption: 'The world is wide, but somehow every road leads back to our conversations.',
    note: 'I hope life takes you to beautiful places. I hope you always come back with stories.',
    focal: '50% 55%',
    width: 1050,
    height: 1400,
    smallWidth: 525,
    largeWidth: 1050,
  },
  {
    id: 'sakila-07',
    number: '07',
    image: `${imageBase}sakila-07.webp`,
    smallImage: `${imageBase}sakila-07-sm.webp`,
    original: `${imageBase}sakila-07.jpg`,
    alt: 'Sakila sitting on a garden swing in a white hijab and outfit',
    title: 'Slow afternoons, endless talks',
    caption: 'The kind of afternoon where time forgets to hurry.',
    note: "Those are my favourite days — no plans, no rush, just us talking about everything and nothing.",
    focal: '50% 45%',
    width: 1050,
    height: 1400,
    smallWidth: 525,
    largeWidth: 1050,
  },
  {
    id: 'sakila-08',
    number: '08',
    image: `${imageBase}sakila-08.webp`,
    smallImage: `${imageBase}sakila-08-sm.webp`,
    original: `${imageBase}sakila-08.jpg`,
    alt: 'Sakila smiling in a pink embroidered saree',
    title: 'That smile — keep it forever',
    caption: 'If I could bottle a feeling, it would be this one.',
    note: 'You deserve a life that gives you a thousand reasons to smile exactly like this.',
    focal: '50% 28%',
    width: 720,
    height: 1280,
    smallWidth: 394,
    largeWidth: 720,
  },
];

export function getPhoto(id: string): SakilaPhoto {
  const photo = photos.find((item) => item.id === id);
  if (!photo) {
    throw new Error(`Unknown Sakila photo: ${id}`);
  }
  return photo;
}

export const site = {
  recipient: 'Sakila',
  birthdayDate: '01 December 2026',
  birthdayShort: '01 · 12 · 2026',
  birthdayNumeric: '01.12.26',
  tagline: 'a soft little celebration for a very special friend',
  signature: 'your best friend, always',
};

export const welcome = {
  eyebrow: 'A birthday keepsake, made by hand and heart',
  title: 'For Sakila,',
  script: 'a little world made of memories.',
  body: 'Some people come into your life and quietly make everything softer. You are one of them. So this year, instead of a card that gets lost in a drawer, I made you a place to keep us — our photographs, our silly little moments, and all the things I hope you never forget about yourself.',
  button: 'Open your keepsake',
  note: 'Best viewed slowly, with a cup of tea and no rush.',
  sealed: 'sealed with a hundred little memories',
  bottom: 'eight photographs • one very loved girl',
  envelopeTo: 'to my favourite friend',
  envelopeName: 'Sakila',
  envelopeNote: 'open on 01.12.26',
};

export const hero = {
  eyebrow: 'Happy Birthday',
  dateNote: 'the day the world got a little brighter',
  body: 'To my favourite friend — the one who makes ordinary days feel like plans worth keeping. I hope this year is gentle with you, loud with laughter, and full of everything you have been quietly hoping for.',
  primaryCta: 'Walk through our memories',
  secondaryCta: 'Read my letter',
  photoCaption: 'my favourite hello',
  photoNote: 'the loveliest constant',
  countdownLabel: 'Counting down to your day',
  quote: 'May your smile never fade, your dreams never shrink, and your heart never forget how loved it is.',
};

export const spiral = {
  label: 'A little orbit of you',
  title: 'Eight moments I keep close',
  subtitle:
    'A few of my favourite versions of you, spinning quietly in this little corner of the internet.',
  centerTop: 'the loveliest',
  centerName: 'constant',
  hint: 'tap a memory',
  footnote: 'Some people are a whole gallery of good memories.',
};

export const gallery = {
  label: 'The photo wall',
  title: 'Little pieces of us',
  subtitle:
    'If I could frame every ordinary afternoon with you, my walls would never be empty.',
  quote: 'Friendship is the quiet art of being someone’s safe place.',
  quoteNote: 'and you have always been mine.',
};

export const timeline: TimelineEntry[] = [
  {
    id: 'timeline-01',
    number: '01',
    chapter: 'the beginning',
    title: 'We met without knowing we needed each other',
    text: 'We met like most good things begin — without a plan. Just two people, a conversation, and the quiet feeling that this one might stay.',
    handwritten: 'some people just feel like home.',
    photoId: 'sakila-02',
  },
  {
    id: 'timeline-02',
    number: '02',
    chapter: 'the everyday',
    title: 'You became my first message of the day',
    text: "Somewhere between 'how was your day?' and 'can I tell you something?' you became the first person I wanted to tell everything to. The big things, the tiny things, the things that made no sense at all.",
    handwritten: 'ordinary days, extraordinary company.',
    photoId: 'sakila-07',
  },
  {
    id: 'timeline-03',
    number: '03',
    chapter: 'the silly season',
    title: 'We turned nothing into a story',
    text: 'We laughed at things nobody else understood, took too many photographs, and turned the most ordinary afternoons into stories worth retelling. You make joy feel easy.',
    handwritten: 'we were never bored, only ridiculous.',
    photoId: 'sakila-04',
  },
  {
    id: 'timeline-04',
    number: '04',
    chapter: 'the heavy days',
    title: 'You stayed without being asked',
    text: 'You never asked me to be okay. You just stayed. You listened without trying to fix it, and somehow, that made the world feel lighter. I hope you know I will always do the same for you.',
    handwritten: 'thank you for staying.',
    photoId: 'sakila-06',
  },
  {
    id: 'timeline-05',
    number: '05',
    chapter: 'every day after',
    title: 'This is not the end of the story',
    text: "This is just another page — and I'm so glad I get to keep writing it with you. Whatever changes, wherever life takes us, I hope we always find our way back to this.",
    handwritten: 'to be continued, always.',
    photoId: 'sakila-05',
  },
];

export const scrapbook = {
  label: 'Our scrapbook',
  title: 'A little book of us',
  subtitle: 'Turn the pages slowly. Some memories deserve to be read twice.',
  spreads: [
    {
      id: 'spread-01',
      chapter: 'Chapter One',
      title: 'The day the universe introduced us',
      left: {
        photoId: 'sakila-02',
        label: 'the beginning',
        caption: 'Where it all started.',
        handwritten: "I didn't know I was meeting a forever friend.",
      },
      right: {
        photoId: 'sakila-03',
        label: 'first impressions',
        caption: 'Quiet, kind, and somehow already familiar.',
        handwritten: 'You were quieter than I expected. Then you laughed, and I understood.',
      },
      note: 'You were quieter than I expected. Then you laughed, and I understood why people gravitate toward you. It was never about being the loudest person in the room. It was about the way you made everyone feel welcome.',
      quote: 'Some people feel like home before you even unpack.',
      pageNumbers: ['01', '02'],
    },
    {
      id: 'spread-02',
      chapter: 'Chapter Two',
      title: 'The days we looked like art',
      left: {
        photoId: 'sakila-01',
        label: 'the golden days',
        caption: 'You, under the festival lights.',
        handwritten: 'A whole painting, and not even trying.',
      },
      right: {
        photoId: 'sakila-05',
        label: 'the blue-saree day',
        caption: 'A doorstep, a blue saree, and a memory I kept.',
        handwritten: 'We make the simplest days feel like scenes from a film.',
      },
      note: 'We have a way of making the simplest days feel like scenes from a film. A random afternoon, a borrowed outfit, a photograph someone almost didn’t take — and somehow it becomes a memory we never stop talking about.',
      quote: 'With you, even a Tuesday can feel like a special occasion.',
      pageNumbers: ['03', '04'],
    },
    {
      id: 'spread-03',
      chapter: 'Chapter Three',
      title: 'The conversations that held me together',
      left: {
        photoId: 'sakila-07',
        label: 'slow afternoons',
        caption: 'No plans. No rush. Just us.',
        handwritten: 'The kind of talks that fix something inside you.',
      },
      right: {
        photoId: 'sakila-06',
        label: 'the long way home',
        caption: "Wherever the road goes, I'm glad it's you.",
        handwritten: 'You stayed for the best and the impossible days.',
      },
      note: 'You have seen me on my best days and my most impossible ones. You stayed for both. You never made me feel like too much or not enough. That means more than I know how to put into a paragraph.',
      quote: 'A real friend is someone who reads the sentence behind your silence.',
      pageNumbers: ['05', '06'],
    },
    {
      id: 'spread-04',
      chapter: 'Chapter Four',
      title: 'Us, and all the pages ahead',
      left: {
        photoId: 'sakila-04',
        label: 'us',
        caption: 'Two girls, one silly little promise: always.',
        handwritten: 'Whatever changes, let this stay.',
      },
      right: {
        photoId: 'sakila-08',
        label: 'the smile',
        caption: 'Keep this one. Keep it forever.',
        handwritten: 'A thousand reasons to smile, and a few hundred I get to witness.',
      },
      note: 'I hope life gives you a thousand reasons to smile like this. And I hope I get to be there for a few hundred of them. Here’s to every page we haven’t written yet — the trips, the tiny victories, the ridiculous stories, all of it.',
      quote: "Here's to every page we haven't written yet.",
      pageNumbers: ['07', '08'],
    },
  ] satisfies BookSpread[],
};

export const letter = {
  label: 'A letter for you',
  title: 'For the girl who feels like home',
  subtitle: 'I wrote this on a quiet afternoon, thinking of you.',
  date: '01 December 2026',
  salutation: 'My dearest Sakila,',
  paragraphs: [
    "I don't think you realise how much softer my life became the day you walked into it. You have this way of making people feel seen — not in a loud, obvious way, but in the small things. The way you listen. The way you remember. The way you show up, even when you're tired.",
    "I hope you know that I don't need you to be always happy or always strong. I'm here for the real you — the tired version, the overthinking version, the version that needs to be taken care of for a change. You never have to perform for me.",
    "This year, I hope you let yourself be cared for. I hope you say yes to the things that make your eyes light up and no to the things that make you small. I hope your dreams stop feeling far away. And I hope you never doubt how much you are worth.",
    "Thank you for being part of my life. For the laughter that arrives at exactly the right moment. For the memories I didn't know I was making until they became my favourites. For being the kind of friend people write letters about.",
    "You deserve happiness that feels easy, success that feels earned, and memories that make you smile years from now. More than anything, you deserve to be loved exactly as you are. I hope I can be half the friend to you that you have been to me.",
    'So happy birthday, my favourite friend. May this year be full of soft mornings, loud laughter, brave choices, and every little thing you have been quietly hoping for.',
  ],
  closing: 'With all my friendship, always,',
  signature: 'Your best friend',
  ps: 'If you ever forget how wonderful you are, come back to this page. I’ll be here, reminding you.',
  photoId: 'sakila-01',
};

export const openWhenLetters: OpenWhenLetter[] = [
  {
    id: 'open-smile',
    trigger: 'you need a smile',
    stamp: 'SMILE',
    preview: 'For the days when your laugh needs a little help.',
    tone: 'blush',
    paragraphs: [
      "Okay, first: imagine me doing that ridiculous dance you always laugh at. Yes, that one. You're smiling already, aren't you?",
      "Think of the last time we laughed until our stomachs hurt. That version of us still exists. She's just waiting for the next silly thing to happen. Text me. I'll bring the nonsense.",
      'You are allowed to be silly. You are allowed to take up space. You are allowed to feel joy without bracing for the next bad thing. Let yourself have the good moment. You deserve it.',
    ],
    signature: 'Always up for nonsense, your best friend',
  },
  {
    id: 'open-heavy',
    trigger: 'your heart feels heavy',
    stamp: 'STAY',
    preview: "You don't have to carry it alone.",
    tone: 'lavender',
    paragraphs: [
      "If today is heavy, you don't have to be okay. You don't have to explain, fix, or make it make sense. Just breathe. Put your hand on your heart and let yourself be exactly where you are.",
      "I'm one message away. Even if all you send is a dot, I'll understand. You are not a burden. You are my friend, and I would rather sit in the dark with you than watch you find your way alone.",
      'This feeling is not the whole story. It is a page. And pages turn. I will be here until this one does.',
    ],
    signature: 'Here, always, your best friend',
  },
  {
    id: 'open-doubt',
    trigger: 'you doubt yourself',
    stamp: 'BRAVE',
    preview: 'A reminder of what I see when I look at you.',
    tone: 'cream',
    paragraphs: [
      "I wish you could see yourself the way I do. Not the version that wakes up at 2am listing everything she did wrong. The real one. The one who is kind even when she's exhausted. The one who keeps going even when it's hard.",
      'You are capable. You are thoughtful. You are so much more than the mean voice in your head. You do not have to have it all figured out. Nobody does. You are allowed to be a work in progress and a masterpiece at the same time.',
      "And on the days you can't believe in yourself, borrow my belief for a while. I have more than enough for both of us.",
    ],
    signature: 'Believing in you, your best friend',
  },
  {
    id: 'open-miss',
    trigger: 'you miss our talks',
    stamp: 'HELLO',
    preview: "I'm still here, on the other side of the phone.",
    tone: 'sage',
    paragraphs: [
      "Life gets loud. We get busy. Days turn into weeks and suddenly it's been a while since we sent each other something ridiculous at midnight. But distance is just a detail. Our friendship doesn't need perfect timing.",
      "Send the voice note. Tell me the boring thing. I want to know what you ate, what made you laugh, what song you've had on repeat. I want the small stuff. That's the stuff that makes up a life.",
      "We pick up exactly where we left off. We always do. And I'm not going anywhere.",
    ],
    signature: 'Still your friend, always',
  },
  {
    id: 'open-celebrate',
    trigger: 'you want to celebrate',
    stamp: 'CHEERS',
    preview: 'For every good thing, big or small.',
    tone: 'rose',
    paragraphs: [
      "I'm proud of you. For the thing you just did, and for all the quiet things nobody saw. For getting through the days that felt impossible. For choosing to keep going.",
      "You did that. You. So let yourself be proud out loud. Tell me the news, the photo, the 3am thought. I'll be the friend in the front row, cheering the loudest, embarrassing you in the best way.",
      "Here's to more good news, more reasons to celebrate, and more memories that make us say, 'Can you believe we did that?' I can't wait.",
    ],
    signature: 'Always cheering for you, your best friend',
  },
];

export const friendshipNotes: FriendshipNote[] = [
  {
    id: 'note-01',
    label: 'a little reminder',
    text: 'You make ordinary days feel like something worth remembering.',
    tone: 'blush',
    rotation: -2.4,
  },
  {
    id: 'note-02',
    label: "read this when you're overthinking",
    text: "You don't have to have it all figured out to be doing beautifully.",
    tone: 'cream',
    rotation: 1.8,
  },
  {
    id: 'note-03',
    label: 'something I noticed',
    text: "You listen with your whole heart. That's rarer than you think.",
    tone: 'lavender',
    rotation: 2.2,
  },
  {
    id: 'note-04',
    label: 'for your mirror',
    text: 'You are allowed to be proud of yourself out loud.',
    tone: 'rose',
    rotation: -1.5,
  },
  {
    id: 'note-05',
    label: 'a small truth',
    text: "The world is softer because you're in it.",
    tone: 'sage',
    rotation: 1.2,
  },
  {
    id: 'note-06',
    label: 'keep this one',
    text: 'I hope your smile never fades. Not for anyone else — for you.',
    tone: 'blush',
    rotation: -2,
  },
  {
    id: 'note-07',
    label: 'on the days you feel invisible',
    text: "You are someone's favourite person. Mine.",
    tone: 'lavender',
    rotation: 2.6,
  },
  {
    id: 'note-08',
    label: 'a wish for you',
    text: 'May your dreams come true — slowly, and then all at once.',
    tone: 'cream',
    rotation: -1.2,
  },
];

export const finalSurprise = {
  eyebrow: 'One last thing',
  closedTitle: 'There’s one more surprise…',
  closedBody: 'You didn’t think I’d let you leave without one last little moment, did you?',
  openLabel: 'Tap to open',
  revealedEyebrow: 'Happy Birthday, Sakila',
  revealedTitle: 'You are so deeply loved.',
  revealedBody:
    'If I could give you one thing, it would be the ability to see yourself through my eyes. Then you’d know: you are kind, you are strong, you are deeply worthy, and you are so, so loved. Here’s to another year of laughing too loudly, taking too many photos, and being there for each other. Happy birthday, my favourite friend. The world is better with you in it.',
  signature: 'With all my friendship, always — your best friend',
  wishLabel: 'Make a wish',
  wishMessage: 'Your wish is safe with me. Now go be wonderfully you.',
  replay: 'Relive the beginning',
};
