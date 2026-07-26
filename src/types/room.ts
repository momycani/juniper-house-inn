export type RoomImage = {
  label: string;
  src: string;
  alt: string;
};

export type Room = {
  id: number;
  name: string;
  description: string;
  image: string;
  price: number;
  sleeps: number;
  bed: string;
  features: string[];
  gallery: RoomImage[];
};