export interface Program {
  id: number;
  number: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  level: string;
}

export interface Trainer {
  id: number;
  name: string;
  role: string;
  image: string;
  specialty: string;
}

export interface Plan {
  id: number;
  name: string;
  price: number;
  period: string;
  features: string[];
  featured?: boolean;
}
