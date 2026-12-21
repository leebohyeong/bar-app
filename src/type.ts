export type Category = "위스키" | "맥주" | "칵테일" | "하이볼";

export type Tab = "전체" | Category;

export type Menu = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  emoji: string;
  color: string;
  desc: string;
};

export type CartItem = Menu & { count: number };

export type OrderInfo = { count: number; total: number };
