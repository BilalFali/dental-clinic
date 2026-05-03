import type { Service, Review, TeamMember, ContactInfo } from "@/types";

export const clinicName = "Dechoucha & Amroune";
export const clinicSubtitle = "Cabinet Dentaire · M'sila";
export const clinicFullName = "Cabinet Dentaire Dechoucha & Amroune";

export const contact: ContactInfo = {
  address: "Bp 2184 rp, M'Sila 28000, Algérie",
  phone: "+213 668 86 73 04",
  whatsapp: "213668867304",
  hours: "Sam–Jeu : 8h00 – 17h00",
  fridayClosed: true,
  googleMapsUrl: "https://maps.app.goo.gl/9z74zGHqPqDzuZz66",
  facebookUrl: "https://web.facebook.com/DADentalCLINIC?_rdc=1&_rdr#",
  instagramUrl: "#",
};

export const stats = [
  { value: "4.9★", label: "Note Google" },
  { value: "59", label: "Avis patients" },
  { value: "10+", label: "Ans d'expérience" },
];

export const services: Service[] = [
  {
    id: "detartrage",
    icon: "🦷",
    title: "Détartrage & Nettoyage",
    description:
      "Un nettoyage professionnel pour éliminer le tartre et la plaque dentaire, garantissant une hygiène buccale optimale.",
  },
  {
    id: "blanchiment",
    icon: "✨",
    title: "Blanchiment Dentaire",
    description:
      "Retrouvez un sourire éclatant grâce à nos techniques de blanchiment dentaire sûres et efficaces.",
  },
  {
    id: "implants",
    icon: "🔬",
    title: "Implants Dentaires",
    description:
      "Des implants de haute qualité pour remplacer vos dents manquantes avec un résultat naturel et durable.",
  },
  {
    id: "orthodontie",
    icon: "😁",
    title: "Orthodontie",
    description:
      "Correction des malpositions dentaires grâce à des appareils modernes, fixes ou amovibles.",
  },
  {
    id: "caries",
    icon: "💊",
    title: "Soins de Caries",
    description:
      "Traitement rapide et indolore des caries pour préserver la santé de vos dents sur le long terme.",
  },
  {
    id: "pediatrique",
    icon: "👶",
    title: "Dentisterie Pédiatrique",
    description:
      "Des soins doux et adaptés aux enfants dans un environnement accueillant, pour une première expérience positive.",
  },
];

export const reviews: Review[] = [
  {
    id: "1",
    author: "Nassira B.",
    rating: 5,
    text: "C'est vraiment une expérience merveilleuse et enrichissante. Le Dr Dechoucha et son équipe sont extrêmement professionnels et attentionnés. Je recommande vivement ce cabinet à tous ceux qui cherchent des soins dentaires de qualité.",
    date: "Il y a 2 semaines",
  },
  {
    id: "2",
    author: "Ahmed M.",
    rating: 5,
    text: "Ce fut une expérience magnifique et le traitement était très bien effectué. L'équipe est accueillante, les locaux sont propres et modernes. Je suis très satisfait du résultat de mon traitement.",
    date: "Il y a 1 mois",
  },
  {
    id: "3",
    author: "Fatima Z.",
    rating: 5,
    text: "Merci pour vos soins exceptionnels et votre professionnalisme. Le cabinet est à la pointe de la technologie et le Dr Amroune prend le temps d'expliquer chaque étape du traitement. Vraiment impressionnant.",
    date: "Il y a 3 semaines",
  },
];

export const team: TeamMember[] = [
  {
    name: "Dr. Dechoucha",
    title: "Chirurgien-Dentiste",
    description:
      "Spécialiste en implantologie et chirurgie buccale avec plus de 10 ans d'expérience. Passionné par l'innovation et les nouvelles techniques pour offrir les meilleurs soins à ses patients.",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Dr. Amroune",
    title: "Chirurgien-Dentiste",
    description:
      "Experte en orthodontie et dentisterie esthétique. Son approche douce et personnalisée met à l'aise les patients les plus anxieux, notamment les enfants.",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face",
  },
];

export const clinicAdvantages = [
  "Équipements modernes de dernière génération",
  "Environnement stérile et sécurisé",
  "Consultations en français et en arabe",
  "Rendez-vous flexibles (Sam–Jeu)",
  "Équipe expérimentée et bienveillante",
  "Tarifs transparents et accessibles",
];
