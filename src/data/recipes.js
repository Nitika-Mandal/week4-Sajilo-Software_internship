import pasta from "../assets/pasta.webp";
import pizza from "../assets/pizza.webp";
import burger from "../assets/burger.webp";
import salad from "../assets/salad.webp";
import cake from "../assets/cake.webp";

const recipes = [
  {
    image: pasta,
    name: "Creamy Alfredo Pasta",
    time: "30 mins",
    difficulty: "Easy",
    ingredients: [
      "Pasta",
      "Cream",
      "Garlic",
      "Butter",
      "Parmesan Cheese"
    ]
  },

  {
    image: pizza,
    name: "Veggie Pizza",
    time: "45 mins",
    difficulty: "Medium",
    ingredients: [
      "Pizza Dough",
      "Cheese",
      "Tomato Sauce",
      "Capsicum",
      "Olives"
    ]
  },

  {
    image: burger,
    name: "Chicken Burger",
    time: "25 mins",
    difficulty: "Easy",
    ingredients: [
      "Burger Bun",
      "Chicken Patty",
      "Lettuce",
      "Tomato",
      "Cheese"
    ]
  },

  {
    image: salad,
    name: "Greek Salad",
    time: "15 mins",
    difficulty: "Easy",
    ingredients: [
      "Lettuce",
      "Cucumber",
      "Tomato",
      "Olives",
      "Feta Cheese"
    ]
  },

  {
    image: cake,
    name: "Chocolate Cake",
    time: "60 mins",
    difficulty: "Hard",
    ingredients: [
      "Flour",
      "Cocoa Powder",
      "Sugar",
      "Eggs",
      "Butter"
    ]
  }
];

export default recipes;