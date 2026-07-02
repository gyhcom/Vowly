export type RsvpStatus = "attending" | "declined" | "unsure" | "pending";

export type Guest = {
  id: number;
  name: string;
  status: RsvpStatus;
  plusOnes: number;
  meal: "Garden herb chicken" | "Miso glazed salmon" | "Wild mushroom risotto" | "Pending";
  message: string;
};

export const weddingEvent = {
  couple: "Mina & Joon",
  date: "Saturday, September 19, 2026",
  time: "4:30 PM",
  venue: "The Glasshouse Garden",
  location: "Seoul Forest, Seoul",
  totalInvited: 84,
  publicLink: "vowly.app/rsvp/demo",
  mealOptions: ["Garden herb chicken", "Miso glazed salmon", "Wild mushroom risotto"],
};

export const guests: Guest[] = [
  {
    id: 1,
    name: "Hana Lee",
    status: "attending",
    plusOnes: 1,
    meal: "Miso glazed salmon",
    message: "We cannot wait to celebrate with you both.",
  },
  {
    id: 2,
    name: "Daniel Kim",
    status: "attending",
    plusOnes: 0,
    meal: "Garden herb chicken",
    message: "So happy for you. See you in September.",
  },
  {
    id: 3,
    name: "Sora Park",
    status: "unsure",
    plusOnes: 0,
    meal: "Pending",
    message: "Checking flights this week and will confirm soon.",
  },
  {
    id: 4,
    name: "Minho Choi",
    status: "declined",
    plusOnes: 0,
    meal: "Pending",
    message: "Sending love from Busan. Congratulations.",
  },
  {
    id: 5,
    name: "Yuri Jung",
    status: "attending",
    plusOnes: 2,
    meal: "Wild mushroom risotto",
    message: "The invitation is beautiful. Thank you for including us.",
  },
  {
    id: 6,
    name: "Alex Morgan",
    status: "pending",
    plusOnes: 0,
    meal: "Pending",
    message: "",
  },
  {
    id: 7,
    name: "Grace Lim",
    status: "pending",
    plusOnes: 0,
    meal: "Pending",
    message: "",
  },
];

export const dashboardStats = {
  attending: 54,
  declined: 8,
  unsure: 6,
  pending: 16,
  plusOnes: 12,
  meals: [
    { meal: "Garden herb chicken", count: 21 },
    { meal: "Miso glazed salmon", count: 18 },
    { meal: "Wild mushroom risotto", count: 15 },
  ],
};
