// ============================================================================
// ✏️  EDIT THIS FILE — everything about "Our Little Universe" lives here.
// No need to touch any component. Just change the text/paths below.
// ============================================================================

export const herName = "Ammu";
export const yourName = "Me"; // shown as the letter's signature

// Accepted answers for the secret gift lock (all lowercase, trimmed).
// Add every format she might type: "18 may", "may 18", "18/05/2026", etc.
export const giftPasswordHints = [
  "18/05/2026",
  "18-05-2026",
  "18/05",
  "18-05",
  "18 may",
  "may 18",
  "18 may 2026",
  "may 18 2026",
];

export const landing = {
  greeting: `Hi ${herName}... ✨`,
  subtitle: "There's a small universe I built... because my whole universe is you.",
  buttonLabel: "Open My Heart",
};

// The handwritten letter. Use \n\n for paragraph breaks — it will "write
// itself" on screen at a natural pace.
export const letter = `My dearest ${herName},

I don't know how to put a whole universe into words, but I wanted to try.

From the very first time you smiled at me, something in my life quietly rearranged itself around you. You became the calm in my chaos, the softness in my ordinary days, the person I want to tell every small, silly, wonderful thing to.

This little website is my handwritten letter turned into light and code — because some feelings deserve more than just words on paper. They deserve stars.

Thank you for being exactly who you are. Thank you for choosing me, again and again, on the ordinary days too.

Scroll down... I have more to tell u. ❤️

Always yours,
${yourName}`;

// Path to "our song" — drop an mp3 into /public/media/ and update this.
export const songSrc = "/media/tharame.mp3";
export const songLabel = "Song";

// Looping rain ambience, played while the rain toggle is on.
// Drop an mp3 into /public/media/ and update this.
export const rainSoundSrc = "/media/rain_sound.mp3";

// ---------------------------------------------------------------------------
// Memory Timeline
// ---------------------------------------------------------------------------
export type Memory = {
  emoji: string;
  title: string;
  date: string;
  text: string;
  image?: string; // drop a photo in /public/media/ and reference it here
};

// Recomputed every time the page loads, so the "Today" card always shows
// the real current date instead of a date frozen into the source code.
const todayLabel = new Date().toLocaleDateString("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export const memories: Memory[] = [
  {
    emoji: "🌸",
    title: "The Day We Met",
    date: "At the office",
    text: "I don't remember the exact date anymore, but I remember exactly where — right there at the office. A completely ordinary day that quietly became the most important one.",
  },
  {
    emoji: "📷",
    title: "Our First Photo",
    date: "18 Nov",
    text: "Our first selfie together — taken the day before my birthday. Right at midnight, you were the first one to wish me. I still look at that photo more than I probably should.",
    image: "/media/first-photo.jpg",
  },
  {
    emoji: "🙈",
    title: "The First Time U Called Me 'Ettayi'",
    date: "At the office",
    text: "I don't remember the first time I smiled because of you — there were too many times to count. But I remember blushing the first time you called me 'Ettayi'. We were at the office, and I didn't know where to look.",
  },
  {
    emoji: "🥺",
    title: "The First Time U Cried For Me",
    date: "14 Jun 2026",
    text: "I never wanted to be the reason behind your tears, but it showed me exactly how deeply you feel for me, for us. I promised myself right then that I'd spend my days making up for it.",
  },
  {
    emoji: "💌",
    title: "The Day U Sent Me The Letter",
    date: "23 Jun 2026",
    text: "You didn't hand me paper and ink — you wrote it and sent it to me like a message. My heart started racing the second it arrived. I was outside, in the middle of something, and suddenly in such a hurry to read it. I held on until I got home, and when I finally opened it, I felt something I still don't have the right words for.",
  },
  {
    emoji: "❤️",
    title: "Today",
    date: todayLabel,
    text: "Still here. Still choosing you. Still building little universes just to see you smile.",
  },
];

// ---------------------------------------------------------------------------
// Reasons I Love You
// ---------------------------------------------------------------------------
export const reasonsHeading = "Reasons I Love You";
export const reasonsSubtitle = "tap the heart, one at a time ❤️";
export const reasons: string[] = [
  "Because just texting you makes my heart race like an idiot.",
  "Because you know exactly how to make me feel loved.",
  "Because every time you call me 'Ettayi', my heart skips a beat.",
  "Because I found out you reread our old messages too, and it made me feel even more loved.",
  "Because you make 'good morning' sound like a love song.",
  "Because even when I pulled away, you never once let go of us.",
  "Because you always find a new way to show me you love me — even a letter with its own secret password.",
  "Because your voice does something to me I can't explain.",
  "Because I can't stop smiling like a fool when your name pops up.",
  "Because you make me feel like a teenager with a crush all over again.",
];

// ---------------------------------------------------------------------------
// Floating Hearts — hidden message revealed after enough clicks
// ---------------------------------------------------------------------------
export const heartsThreshold = 30;
export const heartsHiddenMessage =
  "No matter how many hearts appear on this screen... none of them are as full as mine when I'm with u. ❤️";

// ---------------------------------------------------------------------------
// Secret Gift
// ---------------------------------------------------------------------------
export const giftPasswordHint = "When was our official dating?";
// Drop photos into /public/media/ and list them here — she can swipe
// left/right through them once the gift is unlocked.
export const giftPhotos: string[] = [
  "/media/1.jpg",
  "/media/2.jpg",
  "/media/3.jpg",
  "/media/4.jpg",
  "/media/5.jpg",
];

// ---------------------------------------------------------------------------
// Future Dreams — Our Bucket List
// ---------------------------------------------------------------------------
export const bucketList: string[] = [
  "Hug you for the very first time 🫂",
  "Watch a sunset together 🌇",
  "Cook a full meal together, disasters included 🍜",
  "Take a trip with no real plan, just each other 🗺️",
];

// ---------------------------------------------------------------------------
// "Read when u miss me" — little notes she can open any time
// ---------------------------------------------------------------------------
export const missMeNotes: string[] = [
  "Hey. Wherever you are right now — I hope you know you're loved. Deeply, quietly, always.",
  "If today is heavy, breathe. I'm carrying a little bit of it with you, even from far away.",
  "You're allowed to have a bad day. I'll still be here on the other side of it.",
  "Close your eyes for a second. Imagine my arms around you. That's real, even from here.",
  "You are, and have always been, worth every bit of this love.",
  "Whatever you're doing right now — I'm proud of you.",
  "This isn't goodbye energy. This is just a little reminder that I'm never far.",
  "You make distance feel smaller just by existing.",
];

// ---------------------------------------------------------------------------
// Final Surprise
// ---------------------------------------------------------------------------
export const finalHeadline = `I LOVE YOU ${herName.toUpperCase()}`;
export const finalMessage = `Thank u for walking into my life. Every day with u is my favorite day. If I could choose a thousand times, I'd still choose u. Yesterday, today, tomorrow... always u. ❤️🫂`;
