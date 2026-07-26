import type { Room } from "../types/room";

export const rooms: Room[] = [
  {
    id: 1,
    name: "The Juniper Suite",
    description:
      "Our most spacious retreat, featuring a sitting area, private balcony, and sweeping mountain views.",
    image:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1400&q=85",
    price: 249,
    sleeps: 2,
    bed: "King Bed",
    features: ["Private Balcony", "Fireplace", "Mountain View"],
    gallery: [
      {
        label: "The Juniper Suite",
        src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1800&q=85",
        alt: "Spacious Juniper Suite king bedroom",
      },
      {
        label: "Private Balcony",
        src: "https://images.unsplash.com/photo-1677160353599-5899a79ae439?auto=format&fit=crop&w=1800&q=85",
        alt: "Private balcony overlooking pine-covered mountains",
      },
      {
        label: "Fireplace",
        src: "https://images.unsplash.com/photo-1702411200201-3061d0eea802?auto=format&fit=crop&w=1800&q=85",
        alt: "Luxury bedroom with a suspended fireplace",
      },
      {
        label: "Mountain View",
        src: "https://images.unsplash.com/photo-1637200500859-297e164f9f4b?auto=format&fit=crop&w=1800&q=85",
        alt: "Balcony view of mountains and surrounding trees",
      },
    ],
  },
  {
    id: 2,
    name: "The Lakeview Room",
    description:
      "A peaceful king room with soft natural textures, morning light, and a quiet view toward the lake.",
    image:
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1400&q=85",
    price: 219,
    sleeps: 2,
    bed: "King Bed",
    features: ["Lake View", "Reading Nook", "Walk-In Shower"],
    gallery: [
      {
        label: "The Lakeview Room",
        src: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1800&q=85",
        alt: "Peaceful Lakeview Room king bedroom",
      },
      {
        label: "Lake View",
        src: "https://images.unsplash.com/photo-1756504473784-f36ce0e6778c?auto=format&fit=crop&w=1800&q=85",
        alt: "Two comfortable chairs beside a window overlooking the lake",
      },
      {
        label: "Reading Nook",
        src: "https://images.unsplash.com/photo-1752824250580-163f1532b1d0?auto=format&fit=crop&w=1800&q=85",
        alt: "Cozy vintage reading nook with comfortable chairs",
      },
      {
        label: "Walk-In Shower",
        src: "https://images.unsplash.com/photo-1656646523409-46f291d67d2a?auto=format&fit=crop&w=1800&q=85",
        alt: "Bright bathroom with a glass walk-in shower",
      },
    ],
  },
  {
    id: 3,
    name: "The Sage Room",
    description:
      "A warm and inviting queen room designed for cozy evenings and restful weekends away.",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85",
    price: 189,
    sleeps: 2,
    bed: "Queen Bed",
    features: ["Garden View", "Vintage Writing Desk", "Rain Shower"],
    gallery: [
      {
        label: "The Sage Room",
        src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1800&q=85",
        alt: "Warm and inviting Sage Room queen bedroom",
      },
      {
        label: "Garden View",
        src: "https://images.unsplash.com/photo-1759310708340-90eba93e94e4?auto=format&fit=crop&w=1800&q=85",
        alt: "Peaceful room overlooking a green garden",
      },
      {
        label: "Vintage Writing Desk",
        src: "https://images.unsplash.com/photo-1776763018821-8feeaeeee0a5?auto=format&fit=crop&w=1800&q=85",
        alt: "Elegant hotel sitting room with a vintage writing desk",
      },
      {
        label: "Rain Shower",
        src: "https://images.unsplash.com/photo-1721902022228-c7c664825322?auto=format&fit=crop&w=1800&q=85",
        alt: "Glass shower with a large rainfall showerhead",
      },
    ],
  },
];