
export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  gradient: string;
}

export interface Step {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}
