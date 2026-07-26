export type AttractionSeason = "warm" | "winter" | "year-round";

export type Attraction = {
  id: number;
  title: string;
  category: string;
  description: string;
  distance: string;
  image: string;
  season: AttractionSeason;
};