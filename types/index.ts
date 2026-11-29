export type Product = {
  id: number;
  name: string;
  category: "Sofas" | "Tables" | "Seating";
  price: number;
  image: string;
  description: string;
  tag?: string;
};

export type Post = {
  slug: string;
  title: string;
  date: string;
  image: string;
  excerpt: string;
  body: string[];
};
