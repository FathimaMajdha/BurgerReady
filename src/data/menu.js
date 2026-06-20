import classic from "../assets/burger-classic.jpg";
import spicy from "../assets/burger-spicy.jpg";
import bbq from "../assets/burger-bbq.jpg";
import veggie from "../assets/burger-veggie.jpg";
import fries from "../assets/fries.jpg";
import shake from "../assets/shake.jpg";

export const MENU = [
  { id: "classic", name: "Classic Cheese", description: "Double beef patty, aged cheddar, lettuce, tomato, secret sauce.", price: 8.99, image: classic, category: "burger", tag: "Best Seller" },
  { id: "spicy", name: "Jalapeño Inferno", description: "Pepper jack, fresh jalapeños, chipotle mayo. Bring the heat.", price: 9.99, image: spicy, category: "burger", tag: "Spicy" },
  { id: "bbq", name: "Smokehouse BBQ", description: "Crispy bacon, onion rings, smoky BBQ glaze on brioche.", price: 10.99, image: bbq, category: "burger", tag: "Hot" },
  { id: "veggie", name: "Garden Portobello", description: "Grilled portobello, avocado, heirloom tomato, whole grain bun.", price: 9.49, image: veggie, category: "burger", tag: "Veggie" },
  { id: "fries", name: "Golden Fries", description: "Hand-cut fries, sea salt, crispy outside, fluffy inside.", price: 3.99, image: fries, category: "side" },
  { id: "shake", name: "Choco Storm Shake", description: "Thick chocolate shake, whipped cream, cherry on top.", price: 4.99, image: shake, category: "drink" },
];