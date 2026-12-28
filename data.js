
const products = [
  {id:1,name:"Wireless Headphones",category:"Electronics",price:1499,image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"},
  {id:2,name:"Smart Watch",category:"Electronics",price:2199,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"},
  {id:3,name:"Men's Shirt",category:"Men Fashion",price:899,image:"https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600"},
  {id:4,name:"Women's Handbag",category:"Bags",price:1299,image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"},
  {id:5,name:"Running Shoes",category:"Footwear",price:1799,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"},
  {id:6,name:"Skincare Set",category:"Beauty",price:999,image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600"},
  {id:7,name:"Necklace",category:"Jewellery",price:699,image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600"},
  {id:8,name:"Coffee Mug Set",category:"Home",price:549,image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600"},
  {id:9,name:"Travel Backpack",category:"Bags",price:1199,image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"},
  {id:10,name:"Yoga Mat",category:"Sports",price:799,image:"https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=600"},
  {id:11,name:"Story Book",category:"Books",price:399,image:"https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600"},
  {id:12,name:"Building Blocks",category:"Toys",price:649,image:"https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600"},
  {id:13,name:"Women's Top",category:"Women Fashion",price:749,image:"https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=600"},
  {id:14,name:"Water Bottle",category:"Accessories",price:499,image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600"},
  {id:15,name:"Grocery Pack",category:"Grocery",price:599,image:"https://images.unsplash.com/photo-1542838132-92c53300491e?w=600"},

{
  id: 16,
  name: "Premium Laptop",
  category: "Electronics",
  price: 45999,
  image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600",
  description: "Powerful laptop for work and entertainment."
},
{
  id: 17,
  name: "Wireless Mouse",
  category: "Electronics",
  price: 599,
  image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600",
  description: "Comfortable wireless mouse."
},
{
  id: 18,
  name: "Bluetooth Speaker",
  category: "Electronics",
  price: 1499,
  image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600",
  description: "Portable speaker with powerful sound."
},
{
  id: 19,
  name: "Mechanical Keyboard",
  category: "Electronics",
  price: 2299,
  image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600",
  description: "Mechanical keyboard for everyday use."
},
{
  id: 20,
  name: "Power Bank",
  category: "Electronics",
  price: 999,
  image: "https://images.unsplash.com/photo-1609592424837-1f4f1c3c1b4b?auto=format&fit=crop&w=600",
  description: "Portable charging companion."
},
{
  id: 21,
  name: "Casual T-Shirt",
  category: "Men Fashion",
  price: 699,
  image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600",
  description: "Comfortable everyday cotton T-shirt."
},
{
  id: 22,
  name: "Denim Jeans",
  category: "Men Fashion",
  price: 1299,
  image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600",
  description: "Classic denim jeans."
},
{
  id: 23,
  name: "Men's Sneakers",
  category: "Footwear",
  price: 1799,
  image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600",
  description: "Stylish everyday sneakers."
},
{
  id: 24,
  name: "Women's Dress",
  category: "Women Fashion",
  price: 1599,
  image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=600",
  description: "Elegant dress for special occasions."
},
{
  id: 25,
  name: "Traditional Saree",
  category: "Women Fashion",
  price: 2199,
  image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600",
  description: "Beautiful traditional Indian wear."
},
{
  id: 26,
  name: "Women's Handbag",
  category: "Bags",
  price: 1399,
  image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600",
  description: "Premium everyday handbag."
},
{
  id: 27,
  name: "Sunglasses",
  category: "Accessories",
  price: 799,
  image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600",
  description: "Modern fashionable sunglasses."
},
{
  id: 28,
  name: "Wrist Watch",
  category: "Accessories",
  price: 1899,
  image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600",
  description: "Elegant wrist watch."
},
{
  id: 29,
  name: "Face Wash",
  category: "Beauty",
  price: 249,
  image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=600",
  description: "Daily facial cleansing product."
},
{
  id: 30,
  name: "Skincare Serum",
  category: "Beauty",
  price: 499,
  image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600",
  description: "Skincare serum for daily routine."
},
{
  id: 31,
  name: "Perfume",
  category: "Beauty",
  price: 899,
  image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600",
  description: "Refreshing everyday fragrance."
},
{
  id: 32,
  name: "Table Lamp",
  category: "Home",
  price: 1199,
  image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600",
  description: "Modern decorative table lamp."
},
{
  id: 33,
  name: "Bedsheet Set",
  category: "Home",
  price: 999,
  image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=600",
  description: "Comfortable bedding set."
},
{
  id: 34,
  name: "Indoor Plant",
  category: "Home",
  price: 399,
  image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=600",
  description: "Decorative indoor plant."
},
{
  id: 35,
  name: "Cricket Bat",
  category: "Sports",
  price: 1499,
  image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=600",
  description: "Cricket bat for practice."
},
{
  id: 36,
  name: "Football",
  category: "Sports",
  price: 799,
  image: "https://images.unsplash.com/photo-1614632537423-1e6c2e7e0c9c?auto=format&fit=crop&w=600",
  description: "Football for outdoor games."
},
{
  id: 37,
  name: "Yoga Mat",
  category: "Sports",
  price: 699,
  image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=600",
  description: "Comfortable exercise yoga mat."
},
{
  id: 38,
  name: "Fiction Novel",
  category: "Books",
  price: 299,
  image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600",
  description: "A great book for reading lovers."
},
{
  id: 39,
  name: "Study Notebook",
  category: "Books",
  price: 149,
  image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600",
  description: "Notebook for study and notes."
},
{
  id: 40,
  name: "Building Blocks",
  category: "Toys",
  price: 599,
  image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=600",
  description: "Creative building blocks toy."
},
{
  id: 41,
  name: "Teddy Bear",
  category: "Toys",
  price: 499,
  image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=600",
  description: "Soft teddy bear."
},
{
  id: 42,
  name: "Travel Backpack",
  category: "Bags",
  price: 1199,
  image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600",
  description: "Spacious backpack for travel."
},
{
  id: 43,
  name: "Running Shoes",
  category: "Footwear",
  price: 1999,
  image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=600",
  description: "Comfortable running shoes."
},
{
  id: 44,
  name: "Dry Fruits Gift Box",
  category: "Grocery",
  price: 699,
  image: "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?auto=format&fit=crop&w=600",
  description: "Assorted dry fruits gift box."
},
{
  id: 45,
  name: "Coffee Beans",
  category: "Grocery",
  price: 399,
  image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=600",
  description: "Aromatic coffee beans."
},


{
  id: 46,
  name: "Gaming Headset",
  category: "Electronics",
  price: 2499,
  image: "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=600",
  description: "Comfortable gaming headset with immersive sound."
},
{
  id: 47,
  name: "Digital Camera",
  category: "Electronics",
  price: 18999,
  image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600",
  description: "Digital camera for photography lovers."
},
{
  id: 48,
  name: "Tablet",
  category: "Electronics",
  price: 12999,
  image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600",
  description: "Portable tablet for entertainment and productivity."
},
{
  id: 49,
  name: "Smartphone",
  category: "Electronics",
  price: 15999,
  image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600",
  description: "Modern smartphone for everyday use."
},
{
  id: 50,
  name: "Gaming Controller",
  category: "Electronics",
  price: 1999,
  image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&w=600",
  description: "Gaming controller for an exciting experience."
},
{
  id: 51,
  name: "Men's Hoodie",
  category: "Men Fashion",
  price: 1199,
  image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600",
  description: "Comfortable hoodie for casual wear."
},
{
  id: 52,
  name: "Formal Shirt",
  category: "Men Fashion",
  price: 999,
  image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600",
  description: "Classic formal shirt for office and occasions."
},
{
  id: 53,
  name: "Men's Jacket",
  category: "Men Fashion",
  price: 2299,
  image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600",
  description: "Stylish jacket for everyday fashion."
},
{
  id: 54,
  name: "Women's Kurti",
  category: "Women Fashion",
  price: 899,
  image: "https://images.unsplash.com/photo-1583391733956-6c78276477e7?auto=format&fit=crop&w=600",
  description: "Elegant ethnic wear for women."
},
{
  id: 55,
  name: "Women's Top",
  category: "Women Fashion",
  price: 699,
  image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600",
  description: "Trendy top for casual outfits."
},
{
  id: 56,
  name: "Running Sneakers",
  category: "Footwear",
  price: 1899,
  image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=600",
  description: "Lightweight sneakers for daily running."
},
{
  id: 57,
  name: "Women's Sandals",
  category: "Footwear",
  price: 799,
  image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600",
  description: "Comfortable and fashionable sandals."
},
{
  id: 58,
  name: "Leather Wallet",
  category: "Accessories",
  price: 599,
  image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600",
  description: "Compact wallet for everyday essentials."
},
{
  id: 59,
  name: "Travel Duffel Bag",
  category: "Bags",
  price: 1499,
  image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600",
  description: "Spacious bag for travel and gym."
},
{
  id: 60,
  name: "Gold Necklace",
  category: "Jewellery",
  price: 1299,
  image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600",
  description: "Beautiful necklace for special occasions."
},
{
  id: 61,
  name: "Elegant Earrings",
  category: "Jewellery",
  price: 499,
  image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600",
  description: "Stylish earrings for everyday fashion."
},
{
  id: 62,
  name: "Makeup Kit",
  category: "Beauty",
  price: 1499,
  image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600",
  description: "Makeup essentials for your beauty routine."
},
{
  id: 63,
  name: "Sunscreen",
  category: "Beauty",
  price: 399,
  image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600",
  description: "Daily skincare sunscreen."
},
{
  id: 64,
  name: "Decorative Vase",
  category: "Home",
  price: 699,
  image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=600",
  description: "Modern decorative vase for your home."
},
{
  id: 65,
  name: "Wall Clock",
  category: "Home",
  price: 899,
  image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=600",
  description: "Beautiful wall clock for home decor."
},
{
  id: 66,
  name: "Kitchen Cookware",
  category: "Home",
  price: 1799,
  image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=600",
  description: "Useful cookware for everyday cooking."
},
{
  id: 67,
  name: "Water Bottle",
  category: "Sports",
  price: 349,
  image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600",
  description: "Reusable water bottle for workouts and travel."
},
{
  id: 68,
  name: "Dumbbells",
  category: "Sports",
  price: 1199,
  image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600",
  description: "Fitness dumbbells for home workouts."
},
{

  id: 69,
  name: "Children's Story Book",
  category: "Books",
  price: 199,
  image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600",
  description: "Fun reading book for children."
},
{
  id: 70,
  name: "Educational Puzzle",
  category: "Toys",
  price: 399,
  image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?auto=format&fit=crop&w=600",
  description: "Educational puzzle for creative learning."
},
{
  id: 71,
  name: "Wooden Toy Car",
  category: "Toys",
  price: 299,
  image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=600",
  description: "Fun toy car for children."
},
{
  id: 72,
  name: "Premium Almonds",
  category: "Grocery",
  price: 499,
  image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=600",
  description: "Premium quality almonds."
},
{
  id: 73,
  name: "Fresh Apples",
  category: "Grocery",
  price: 199,
  image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600",
  description: "Fresh apples for everyday nutrition."
},
{
  id: 74,
  name: "Premium Coffee",
  category: "Grocery",
  price: 449,
  image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=600",
  description: "Rich coffee for coffee lovers."
},
{
  id: 75,
  name: "Ceramic Coffee Mug",
  category: "Home",
  price: 299,
  image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600",
  description: "Stylish ceramic mug for everyday use."
},

// ===============================
// NEEDORA FASHION COLLECTION
// ===============================

{
  id: 76,
  name: "Premium Men's Casual Shirt",
  category: "Fashion",
  price: 899,
  originalPrice: 1499,
  rating: 4.5,
  image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600",
  description: "Premium cotton casual shirt for men."
},
{
  id: 77,
  name: "Women's Elegant Dress",
  category: "Fashion",
  price: 1299,
  originalPrice: 2199,
  rating: 4.7,
  image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600",
  description: "Elegant dress for special occasions."
},
{
  id: 78,
  name: "Men's Classic Sneakers",
  category: "Fashion",
  price: 1599,
  originalPrice: 2499,
  rating: 4.6,
  image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  description: "Comfortable everyday sneakers."
},
{
  id: 79,
  name: "Premium Women's Handbag",
  category: "Fashion",
  price: 1199,
  originalPrice: 1899,
  rating: 4.4,
  image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
  description: "Stylish handbag for everyday use."
},
{
  id: 80,
  name: "Men's Premium Watch",
  category: "Fashion",
  price: 1999,
  originalPrice: 2999,
  rating: 4.8,
  image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600",
  description: "Elegant watch with a premium look."
},
{
  id: 81,
  name: "Women's Stylish Sneakers",
  category: "Fashion",
  price: 1499,
  originalPrice: 2299,
  rating: 4.5,
  image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600",
  description: "Stylish and comfortable footwear."
},
{
  id: 82,
  name: "Men's Denim Jacket",
  category: "Fashion",
  price: 1799,
  originalPrice: 2699,
  rating: 4.6,
  image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600",
  description: "Trendy denim jacket for men."
},
{
  id: 83,
  name: "Women's Sunglasses",
  category: "Fashion",
  price: 699,
  originalPrice: 1199,
  rating: 4.3,
  image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
  description: "Fashionable sunglasses."
},
{
  id: 84,
  name: "Men's Polo T-Shirt",
  category: "Fashion",
  price: 599,
  originalPrice: 999,
  rating: 4.4,
  image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600",
  description: "Comfortable premium polo T-shirt."
},
{
  id: 85,
  name: "Women's Fashion Top",
  category: "Fashion",
  price: 799,
  originalPrice: 1299,
  rating: 4.5,
  image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=600",
  description: "Modern fashion top for women."
},
{
  id: 86,
  name: "Men's Formal Shoes",
  category: "Fashion",
  price: 1899,
  originalPrice: 2799,
  rating: 4.6,
  image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600",
  description: "Classic formal shoes."
},
{
  id: 87,
  name: "Women's Heels",
  category: "Fashion",
  price: 1299,
  originalPrice: 1999,
  rating: 4.4,
  image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600",
  description: "Elegant heels for women."
},
{
  id: 88,
  name: "Men's Hoodie",
  category: "Fashion",
  price: 999,
  originalPrice: 1599,
  rating: 4.5,
  image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600",
  description: "Comfortable casual hoodie."
},
{
  id: 89,
  name: "Women's Shoulder Bag",
  category: "Fashion",
  price: 1099,
  originalPrice: 1699,
  rating: 4.5,
  image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600",
  description: "Premium shoulder bag."
},
{
  id: 90,
  name: "Men's Sports Shoes",
  category: "Fashion",
  price: 1699,
  originalPrice: 2499,
  rating: 4.7,
  image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600",
  description: "Lightweight sports shoes."
},
{
  id: 91,
  name: "Women's Summer Dress",
  category: "Fashion",
  price: 1199,
  originalPrice: 1799,
  rating: 4.6,
  image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600",
  description: "Beautiful summer dress."
},
{
  id: 92,
  name: "Men's Leather Wallet",
  category: "Fashion",
  price: 499,
  originalPrice: 899,
  rating: 4.3,
  image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
  description: "Compact premium wallet."
},
{
  id: 93,
  name: "Women's Wrist Watch",
  category: "Fashion",
  price: 1499,
  originalPrice: 2199,
  rating: 4.6,
  image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  description: "Stylish wrist watch."
},
{
  id: 94,
  name: "Men's Sunglasses",
  category: "Fashion",
  price: 799,
  originalPrice: 1299,
  rating: 4.4,
  image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
  description: "Modern sunglasses for men."
},
{
  id: 95,
  name: "Women's Fashion Sneakers",
  category: "Fashion",
  price: 1399,
  originalPrice: 2099,
  rating: 4.5,
  image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600",
  description: "Trendy everyday sneakers."
}

];
