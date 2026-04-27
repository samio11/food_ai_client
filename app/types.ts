export interface FoodItem {
  id: number;
  name: string;
  category: string;
  cuisine: string;
  description: string;
  price: string;
  discount_percent: number;
  discounted_price: string;
  calories: number;
  prep_time_minutes: number;
  spice_level: string;
  dietary_tag: string;
  rating: string;
  review_count: number;
  is_available: string;
  is_featured: string;
  is_new: string;
  image_url: string;
  created_at: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  sql: string;
  count: number;
  data: FoodItem[];
  answer: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  foodData?: FoodItem[];
  timestamp: Date;
  sql?: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: Date;
}
