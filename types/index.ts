export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface TeamMember {
  name: string;
  title: string;
  description: string;
  image: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  whatsapp: string;
  hours: string;
  fridayClosed: boolean;
  googleMapsUrl: string;
  facebookUrl: string;
  instagramUrl: string;
}
