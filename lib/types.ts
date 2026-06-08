export type Place = {
  id: string;
  name: string;
  description: string | null;
  lat: number;
  lng: number;
  departamento: string;
  is_paid: boolean;
  price: string | null;
  amenities: string[];
  created_at: string;
};

export type PlaceWithRating = Place & {
  avg_rating: number | null;
  review_count: number;
};

export type Photo = {
  id: string;
  place_id: string;
  url: string;
  created_at: string;
};

export type Review = {
  id: string;
  place_id: string;
  rating: number;
  comment: string | null;
  author_name: string | null;
  created_at: string;
};

export type PlaceDetail = PlaceWithRating & {
  photos: Photo[];
  reviews: Review[];
};
