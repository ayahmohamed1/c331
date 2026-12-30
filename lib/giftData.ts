export interface GiftData {
  senderName: string;
  receiverName: string;
  envelopeImage: string;
  cardMessage: string;
  birthdayImage: string;
  birthdayTitle: string;
  birthdayText: string;
  balloonImage: string;
  birthdayWishesTitle: string;
  birthdayWishesMessage: string;
  thingsWeWannaDo: string[];
  loveLetterTitle?: string;
  loveLetterSubtitle?: string;
  loveLetterParagraphs?: string[];
  musicCoverImage: string;
  musicUrl: string;
  songTitle: string;
}

const defaultThings: string[] = [
  " Watch movies while cuddling.",
  "Cook together.",
  "Travel the world hand in hand.",
  "Take late-night walks together.",
  "Surprise you with flowers.",
  "Take cute pictures together.",
  "Go on romantic dates.",
  "Watch sunsets holding hands.",
  "Sit by the sea and hold you close.",
  "Celebrate every special moment together.",
];

export const defaultLoveLetterParagraphs: string[] = [
  "I don’t think you realize how beautiful you are to me. Your eyes, your dimples, and that little beauty mark under your eye are some of my favorite things in the world. I adore your kindness, your softness, your manners, and the sweetest way you talk.",
  "I could sit with you for hours, listening to you talk, looking at you, and still never get bored. Even the smallest moments with you mean so much to me.",
  "It’s not just your beauty, it’s your heart, your soul, and every little thing that makes you who you are. You’re my favorite person, my sweetest thought, and one of the most beautiful things life has given me.",
  "I hope you never forget how special you are to me. ❣️",
 
];

const ahmedGift: GiftData = {
  senderName: "Omar",
  receiverName: "shosho",
  envelopeImage: "/images/envelope-placeholder.png",
  cardMessage: "Check out these awesome surprises made just for you, Shosho! ✨",
  birthdayImage: "/images/kid-placeholder.jpg",
  birthdayTitle: "To my love,",
  birthdayText:
    "The beginning of forever with you… Every moment by your side feels like a beautiful dream, and I can’t wait to spend the rest of my life loving you. ❣️",
  balloonImage: "/images/cat.png",
  birthdayWishesTitle: "Happy 20th Birthday, my beautiful Shosho! 🎂❣️",
  birthdayWishesMessage:
    `
I hope you know how much you mean to me. Having you in my life is one of the sweetest things ever. You make my days brighter, and your happiness means the world to me. I wish I could give you all the happiness you deserve. May your life always be filled with smiles, beautiful moments, and endless joy. I’m so lucky to have you. You will always be so special to me. I love you more than words can say. ❣️`,
  thingsWeWannaDo: defaultThings,
  loveLetterTitle: "Everything about you is special to me ",
  loveLetterSubtitle: "To my Shosho, ❣️",
  loveLetterParagraphs: defaultLoveLetterParagraphs,
  musicCoverImage: "/images/song-cover.jpg",
  musicUrl: "/music/our-song.mp3",
  songTitle: "Our Special Track",
};

const giftData: Record<string, GiftData> = {
  ahmed: ahmedGift,
  amir: ahmedGift,
  aya: {
    ...ahmedGift,
    senderName: "Aya",
    cardMessage: "Check out these awesome surprises for YOU!",
  },
};

export default giftData;