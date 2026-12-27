export type CategoryIconName =
  | "Home"
  | "Gamepad2"
  | "Smartphone"
  | "Wrench"
  | "Sparkles"
  | "Heart";

export interface Category {
  id: string;
  name: string;
  description: string;
  iconName: CategoryIconName;
  whatsappMessage: string;
  badge?: string;
  highlights?: string[];
}

export interface Promo {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  category: string;
  whatsappMessage: string;
  validUntil?: string;
}
