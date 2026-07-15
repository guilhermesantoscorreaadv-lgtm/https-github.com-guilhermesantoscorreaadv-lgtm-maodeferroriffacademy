export interface Lesson {
  id: string;
  number: number;
  title: string;
  duration: string;
  description: string;
  benefit: string;
  skills: string[];
}

export interface Bonus {
  id: string;
  title: string;
  value: string;
  description: string;
  badge?: string;
  image?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  text: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
