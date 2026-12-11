import type { Plan } from "../types";

export const plans: Plan[] = [
  {
    id: 1,
    name: "Starter",
    price: 499,
    period: "month",
    features: ["Gym access", "Basic equipment", "Locker access", "Fitness assessment"],
  },
  {
    id: 2,
    name: "Professional",
    price: 899,
    period: "month",
    featured: true,
    features: [
      "Everything in Starter",
      "Unlimited group classes",
      "Personal training session",
      "Nutrition consultation",
      "Priority support",
    ],
  },
  {
    id: 3,
    name: "Elite",
    price: 1299,
    period: "month",
    features: [
      "Everything in Professional",
      "Unlimited personal training",
      "Custom nutrition plan",
      "VIP locker access",
      "Progress tracking",
    ],
  },
];
