// Paste your Razorpay Payment Page link between the quotes
const PAY_LINK = "https://pages.razorpay.com/pl_UGeq64r3zCNW2n/view:";
const EMAIL = "coderedofficialstorehq@gmail.com";

// Photos: name them like lemon1.jpg, lemon2.jpg (up to 4 per tee)
const pic = n => [1,2,3,4].map(i => n + i + ".jpg");
const PRODUCTS = [
  { name:"Lemon Hydration", type:"Food", price:799, colors:["Grey"], images:pic("lemon") },
  { name:"Coffee Lover", type:"Food", price:799, colors:["Red"], images:pic("coffee") },
  { name:"Orange Lover", type:"Food", price:799, colors:["Royal Blue"], images:pic("orange") },
  { name:"Egg", type:"Food", price:799, colors:["White"], images:pic("egg") },
  { name:"NASA Nerd", type:"Fun", price:799, colors:["Black", "Red", "White"], images:pic("nerd") },
  { name:"Chrome Dino", type:"Fun", price:799, colors:["Black", "Red", "White"], images:pic("dino") },
  { name:"I Am Okay", type:"Fun", price:799, colors:["Black", "Red", "White"], images:pic("okay") },
  { name:"Banaras", type:"Art", price:799, colors:["Black", "Red", "White"], images:pic("banaras") },
  { name:"Food Lover", type:"Food", price:799, colors:["Black", "Red", "White"], images:pic("food") },
  { name:"Cat Lover", type:"Cats", price:799, colors:["Black", "Red", "White"], images:pic("cat") },
  { name:"Grumpy Cat", type:"Cats", price:799, colors:["Black", "Red", "White"], images:pic("grumpy") },
  { name:"Sree Ram", type:"Art", price:799, colors:["Black", "Red", "White"], images:pic("ram") },
];
