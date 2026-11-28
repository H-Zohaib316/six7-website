import type { MenuItem } from "@/types/menu";

// Namnen kommer från arbetsmanualen och ska kontrolleras mot Six7:s aktuella Foodora-meny.
// Inga priser visas. Lägg in bild med image: "/images/<filnamn>.webp" när den är godkänd.
export const menu: MenuItem[] = [
  {
    id: "sujuk", name: "Six7 sujuk", price: "98 kr",
    description: "Hemgjord sujuk, tomat, saltgurka, jalapeño och valfri sås.",
    image: "/images/six7sujuk.png", imageAlt: "Six7 sujuk-sandwich",
  },
  {
    id: "labneh-makdous", name: "Labneh och makdous", price: "83 kr",
    description: "Labneh, makdous och grönsaker.",
    image: "/images/l&m.png", imageAlt: "Sandwich med labneh och makdous",
  },
  {
    id: "labneh-zaatar", name: "Labneh och za’atar", price: "61 kr",
    description: "Labneh, za’atar, tomat, gurka, olivolja och mynta.",
    image: "/images/l&z.png", imageAlt: "Sandwich med labneh och za’atar",
  },
  {
    id: "ost-mortadella", name: "Ost och mortadella", price: "83 kr",
    description: "Ost, mortadella, tomat, gurka och sås.",
    image: "/images/o&m.png", imageAlt: "Sandwich med ost och mortadella",
  },
  {
    id: "mozzarella-pesto", name: "Mozzarella och pesto", price: "83 kr",
    description: "Mozzarella och pesto.",
    image: "/images/m&p.png", imageAlt: "Sandwich med mozzarella och pesto",
  },
];

export const links = {
  foodora: "https://www.foodora.se/restaurant/t2n2/six7-t2n2",
  instagram: "https://www.instagram.com/six7hbg/",
  maps: "https://www.google.com/maps/search/?api=1&query=Six7+Carl+Krooks+gata+33+Helsingborg",
};
