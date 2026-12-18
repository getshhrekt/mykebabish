// Menu & prices, shared by the home page and /menu/. Edit prices here.
const P = n => "£" + n.toFixed(2);
const MENU = [
  { id:"starters", name:"Starters", note:"Served with salad & sauce", items:[
    ["Mix Grill",23.99,"Mix tikka, lamb chops, chicken wings, seekh kebab & 3pcs fish",1],
    ["Seekh Kebab",6.00,"4 pieces"],["Chicken Tikka",5.49],["Lamb Tikka",7.00],
    ["Tandoori Lamb Chops",7.99,"4 pieces"],["Fried Fish",6.50,"5 pieces"],["Full Roast Chicken",7.50],
    ["Chicken Wings",5.50],["Samosa, Meat or Veg",2.49,"2 pieces"],
    ["Chicken Pakora",4.50],["Papadums",3.50,"4 pieces with mango chutney & red onion"],["Onion Bhaji",3.00]]},
  { id:"kebabs", name:"Kebabs & Rolls", note:"Served with salad & sauce", items:[
    ["Donner Kebab",4.50],["Donner Chips",4.50],["Chicken Tikka Roll",6.99],["Lamb Tikka Roll",7.99],
    ["Mix Tikka Roll",7.99,"Chicken & lamb"],["Seekh Roll",4.99],
    ["Special Mix Roll",9.99,"Chicken tikka, lamb tikka, seekh kebab & donner"]]},
  { id:"specialities", name:"Specialities", note:"Sold by the kilo, made to share", items:[
    ["Lamb Karahi (with bone)",25.99,"1kg",1],["Lamb Karahi (boneless)",27.99,"1kg",1],
    ["Chicken Karahi (with bone)",20.00,"1kg"],["Chicken Karahi (boneless)",21.99,"1kg"],
    ["Full Lamb Leg Roast",90.00,"With rice & veg"]]},
  { id:"karahi", name:"Apna Karahi", note:"Apna style · Medium / Large", sized:true, items:[
    ["Punjabi Gosht",8.00,11.50],["Punjabi Chicken",6.50,9.50],["Karahi Gosht Boneless",8.00,11.50],
    ["Chicken Karahi Boneless",6.50,9.50],["Seekh Kebab Karahi",8.00,11.00],["Keema Karahi",6.50,9.00],
    ["Kofta Anda",6.50,9.50],["King Prawn Karahi",9.99,13.50],["Fish Curry Masala",7.49,10.50],
    ["Haleem",7.00,10.00],["Nihari",8.00,11.00,"Weekends only"],["Peshawari Chicken",7.00,10.00],["Lahori Chana",6.00,9.00],
    ["Special Daal",5.50,7.50],["Aloo Palak",5.50,7.50,"Spinach & potatoes"],["Bhindi",6.99,9.99,"Okra"],
    ["Aloo Gobi",5.99,8.00],["Karela",7.00,9.00]]},
  { id:"traditional", name:"Traditional Curries", note:"Choose your dish, then your filling" },
  { id:"masala", name:"Masala Dishes", items:[
    ["Chicken Tikka Masala",8.50],["Lamb Tikka Masala",8.99],["Chicken & Lamb Tikka Masala",8.99]]},
  { id:"rice", name:"Rice & Biryani", items:[
    ["Chicken Biryani",7.00],["Lamb Biryani",8.50],["Chicken Tikka Biryani",9.00],["Pilau Rice",3.00],
    ["Egg Fried Rice",5.00],["Chicken Masala Rice",7.00],["Chilli Chicken & Rice",7.50],["Mushroom Rice",5.00]]},
  { id:"naan", name:"Roti & Naan", items:[
    ["Roti",0.60],["Naan",1.00],["Kulcha Naan",1.50],["Garlic Naan",1.50],["Peshawari Naan",2.50]]},
  { id:"burgers", name:"Burgers & Extras", note:"Burgers served with chips", items:[
    ["Chicken Burger + Drink",5.00],["Cheese Burger + Drink",5.00],["Chicken Nuggets & Chips",4.50],
    ["Samosa Chaat",4.50],["Chips (small)",2.00],["Chips (regular)",3.00],["Chips (large)",4.00]]},
  { id:"desserts", name:"Desserts", items:[
    ["Kheer",2.99,"Rice pudding"],["Gajar Halwa",3.99],["Lahori Kulfi",1.50],["Ice Cream",2.50]]},
  { id:"drinks", name:"Drinks", items:[
    ["Any Can",1.00],["Water (50cl)",0.75],["Mango Lassi (glass)",2.50],["Mango Lassi (jug)",5.99],
    ["Doodh Patti",1.50,"Desi tea"],["English Tea",1.50],["Coffee",1.50],["1.5L Bottle",2.50]]},
];
const FILLINGS = ["Chicken","Lamb","Keema","Chicken Tikka","Lamb Tikka","Vegetable","King Prawn"];
const TRAD = [
  ["Curry","Medium. A rich sauce of medium consistency from a wide range of spices & herbs.",[6.50,7.99,6.50,8.50,8.99,5.99,9.99]],
  ["Korma","Mild. Yoghurt, coconut, cream & spices; rich and creamy.",[7.50,8.50,7.50,8.50,8.99,6.50,9.99]],
  ["Madras Karahi","Fairly hot. South Indian style with tomato, spices & herbs.",[7.50,8.50,7.50,8.50,8.99,6.50,9.99]],
  ["Rogan Josh","Medium. Pimento & garlic with a garnish of tomato.",[7.99,8.50,7.99,8.50,8.99,6.50,9.99]],
  ["Vindaloo","Very hot. Black pepper, lemon, garlic & red chilli.",[7.99,8.50,7.99,8.50,8.99,6.50,9.99]],
  ["Bhuna","Medium. Well garnished with onions, garlic & selected spices.",[7.99,8.50,7.99,8.50,8.99,6.50,9.99]],
  ["Dopiaza","Medium to hot. Plenty of onions, seasoned fresh.",[7.99,8.50,7.99,8.50,8.99,6.50,9.99]],
  ["Jalfrezi","Briskly fried with onions, green peppers, egg & green chillies.",[7.99,8.50,7.99,8.50,8.99,6.50,9.99]],
  ["Balti","Sweet & sour, with pineapple, lentils & garlic.",[7.50,8.50,7.99,8.50,8.99,6.50,9.99]],
];

