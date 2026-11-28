import type { FoodoraCategory } from "@/types/menu";

// Hämtat från Six7:s Foodora-sida 2026-11-28. Priser är "från"-priser och kan ändras där.
export const foodoraMenu: FoodoraCategory[] = [
  {
    id: "ost", label: "Ost",
    items: [
      { name: "Ost", description: "Endast ost.", price: "48 kr" },
      { name: "Ost och mortadella", description: "Ost, mortadella, tomat, gurka och sås.", price: "83 kr" },
      { name: "Ost och kalkon", description: "Ost, kalkon, sallad och grönsaker.", price: "83 kr" },
      { name: "Ost och salami", description: "Ost, salami, tomat, saltgurka, gurka, mynta och sås.", price: "83 kr" },
      { name: "Ost och sucuk", description: "Ost, sucuk, tomat, saltgurka, gurka, mynta och sås.", price: "83 kr" },
    ],
  },
  {
    id: "labneh", label: "Labneh",
    items: [
      { name: "Labneh", description: "Labneh, tomat, gurka, olivolja och mynta.", price: "51 kr" },
      { name: "Labneh och grönsaker", description: "Labneh och färska grönsaker.", price: "56 kr" },
      { name: "Labneh och za’atar", description: "Labneh, za’atar, tomat, gurka, olivolja och mynta.", price: "61 kr" },
      { name: "Labneh och mortadella", description: "Labneh, mortadella och grönsaker.", price: "83 kr" },
      { name: "Labneh och makdous", description: "Labneh, makdous och grönsaker.", price: "83 kr" },
    ],
  },
  {
    id: "special", label: "Special",
    items: [
      { name: "Qarisha", description: "Qarisha, tomat, gurka, olivolja och mynta.", price: "83 kr" },
      { name: "Mozzarella och pesto", description: "Mozzarella och pesto.", price: "83 kr" },
      { name: "Six7 sujuk", description: "Hemgjord sujuk, tomat, saltgurka, jalapeño och valfri sås.", price: "98 kr" },
    ],
  },
  {
    id: "drycker", label: "Drycker",
    items: [
      { name: "Pepsi Max", price: "20 kr" },
      { name: "Pepsi Cola", price: "20 kr" },
      { name: "Palestina Cola", price: "20 kr" },
      { name: "Coca-Cola Original Taste", price: "20 kr" },
      { name: "Coca-Cola Zero", price: "20 kr" },
      { name: "Fanta Orange", price: "20 kr" },
      { name: "Fanta Exotic", price: "20 kr" },
      { name: "Ramlösa Citrus", price: "20 kr" },
      { name: "Red Bull", price: "30 kr" },
      { name: "Red Bull sockerfri", price: "30 kr" },
      { name: "Kokos- och blåbärsmak", price: "30 kr" },
    ],
  },
];
