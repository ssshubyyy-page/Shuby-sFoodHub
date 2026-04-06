// ===================== MENU DATA =====================
// 💡 TO ADD YOUR OWN IMAGES:
// Replace the "img" value with your filename, e.g. "cheeseburger1.jpg"
// Make sure your image files are in the SAME FOLDER as index.html
const menuData = {
burgers: {
title: "🍔 Cheeseburgers",
subtitle: "Pick your perfect burger",
accent: "#f1c40f",
items: [
{
name: "Classic Cheeseburger",
desc: "Beef patty, cheddar, lettuce, tomato & special sauce",
price: 99,
sizes: ["Single", "Double"],
img: "cheeseburger.jpg" // 👈 Replace with your image
},
{
name: "Crispy Chicken Burger",
desc: "Crispy fried chicken, tomato, pickles & cabbage slaw",
price: 119,
sizes: ["Regular", "Large"],
img: "chicken.jpg" // 👈 Replace with your image
},
{
name: "Bacon Cheese Burger",
desc: "Beef patty, smoky bacon, BBQ sauce & onion rings",
price: 139,
sizes: ["Single", "Double"],
img: "baconcheese.jpg" // 👈 Replace with your image
},
{
name: "Spicy Beef Burger",
desc: "Beef patty, spicy mayo, Swiss cheese & garlic aioli",
price: 129,
sizes: ["Single", "Double"],
img: "spicy.jpg" // 👈 Replace with your image
}
]
},
fries: {
title: "🍟 Crispy Fries",
subtitle: "Choose your flavor",
accent: "#3498db",
items: [
{
name: "Original Salted",
desc: "Classic golden fries with a perfect sea salt finish",
price: 49,
sizes: ["Small", "Medium", "Large"],
img: "original.jpg" // 👈 Replace with your image
},
{
name: "Cheese Overload",
desc: "Crispy fries drenched in warm nacho cheese sauce",
price: 69,
sizes: ["Medium", "Large"],
img: "cheese.jpg" // 👈 Replace with your image
},
{
name: "BBQ Smoky Fries",
desc: "Seasoned with smoky BBQ dust and a hint of paprika",
price: 65,
sizes: ["Small", "Medium", "Large"],
img: "bbq.jpg" // 👈 Replace with your image
},
{
name: "Sour Cream",
desc: "Tossed in garlic butter and topped with parmesan shavings",
price: 75,
sizes: ["Medium", "Large"],
img: "sourcream.jpg" // 👈 Replace with your image
}
]
},
coke: {
title: "🥤 Ice Cold Drinks",
subtitle: "Refresh yourself",
accent: "#e91e63",
items: [
{
name: "Coca-Cola Classic",
desc: "The original ice-cold classic Coke you know and love",
price: 39,
sizes: ["Small", "Medium", "Large"],
img: "coke.jpg" // 👈 Replace with your image
},
{
name: "Coke Zero",
desc: "Same great Coke taste with zero sugar — guilt free!",
price: 39,
sizes: ["Small", "Medium", "Large"],
img: "cokezero.jpg" // 👈 Replace with your image
},
{
name: "Sprite Lemon-Lime",
desc: "Crisp, bubbly lemon-lime refreshment in every sip",
price: 39,
sizes: ["Small", "Medium", "Large"],
img: "sprite.jpg" // 👈 Replace with your image
},
{
name: "Iced Tea",
desc: "Chilled peach-flavored iced tea, perfectly sweetened",
price: 45,
sizes: ["Medium", "Large"],
img: "Icetea.jpg" // 👈 Replace with your image
}
]
},
sides: {
title: "🍗 Sides & More",
subtitle: "Complete your meal",
accent: "#2ecc71",
items: [
{
name: "Chicken McNuggets",
desc: "Golden, crispy nuggets with your choice of dipping sauce",
price: 89,
sizes: ["6 pcs", "9 pcs", "12 pcs"],
img: "nuggets.jpg" // 👈 Replace with your image
},
{
name: "Apple Pie",
desc: "Warm, flaky pastry filled with cinnamon apple goodness",
price: 45,
sizes: ["1 pc", "2 pcs"],
img: "applepie.jpg" // 👈 Replace with your image
},
{
name: "Creamy Coleslaw",
desc: "Freshly shredded cabbage in a creamy tangy dressing",
price: 35,
sizes: ["Regular", "Large"],
img: "CC.jpg" // 👈 Replace with your image
},
{
name: "Onion Rings",
desc: "Crispy beer-battered onion rings — perfectly seasoned",
price: 59,
sizes: ["Regular", "Large"],
img: "onionring.jpg" // 👈 Replace with your image
}
]
}
};
// ===================== STATE =====================
let cart = [];
let currentCategory = null;
let selectedSizes = {};
// ===================== MODAL =====================
function openModal(category) {
currentCategory = category;
selectedSizes = {};
const data = menuData[category];
document.getElementById('modalTitle').textContent = data.title;
document.getElementById('modalSubtitle').textContent = data.subtitle;
const grid = document.getElementById('modalGrid');
grid.innerHTML = '';
data.items.forEach((item, index) => {
const defaultSize = item.sizes[0];
selectedSizes[index] = defaultSize;
const sizeButtons = item.sizes.map(size => `
<button class="size-btn ${size === defaultSize ? 'selected' : ''}"
onclick="selectSize(${index}, '${size}', this)">
${size}
</button>
`).join('');
const card = document.createElement('div');
card.className = 'item-card';
card.innerHTML = `
<img src="${item.img}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/120x110/f0f0f0/888?text=🍴'">
<div class="item-name">${item.name}</div>
<div class="item-desc">${item.desc}</div>
<div class="item-price">₱${item.price}.00</div>
<div class="item-size">${sizeButtons}</div>
<button class="add-btn" onclick="addToCart(${index})">+ Add to Order</button>
`;
grid.appendChild(card);
});
document.getElementById('modalOverlay').classList.add('active');
document.body.style.overflow = 'hidden';
}
function closeModal() {
document.getElementById('modalOverlay').classList.remove('active');
document.body.style.overflow = '';
}
function closeModalOutside(e) {
if (e.target === document.getElementById('modalOverlay')) closeModal();
}
function selectSize(itemIndex, size, btn) {
selectedSizes[itemIndex] = size;
const card = btn.closest('.item-card');
card.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
btn.classList.add('selected');
}
// ===================== CART =====================
function addToCart(itemIndex) {
const data = menuData[currentCategory];
const item = data.items[itemIndex];
const size = selectedSizes[itemIndex];
cart.push({
name: item.name,
size: size,
price: item.price,
img: item.img,
id: Date.now()
});
updateCartUI();
showToast();
}
function removeFromCart(id) {
cart = cart.filter(item => item.id !== id);
updateCartUI();
}
function updateCartUI() {
const count = cart.length;
document.getElementById('cart-count').textContent = count;
const cartItemsEl = document.getElementById('cartItems');
if (cart.length === 0) {
cartItemsEl.innerHTML = '<p class="empty-cart">Your order is empty.<br>Start picking your favorites!</p>';
document.getElementById('cartTotal').textContent = '₱0.00';
return;
}
cartItemsEl.innerHTML = cart.map(item => `
<div class="cart-item">
<img src="${item.img}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/52x48/f0f0f0/888?text=🍴'">
<div class="cart-item-info">
<div class="cart-item-name">${item.name}</div>
<div class="cart-item-size">${item.size}</div>
<div class="cart-item-price">₱${item.price}.00</div>
</div>
<button class="cart-item-remove" onclick="removeFromCart(${item.id})">🗑️</button>
</div>
`).join('');
const total = cart.reduce((sum, i) => sum + i.price, 0);
document.getElementById('cartTotal').textContent = `₱${total}.00`;
}
function toggleCart() {
document.getElementById('cartOverlay').classList.toggle('active');
document.body.style.overflow = document.getElementById('cartOverlay').classList.contains('active') ? 'hidden' : '';
}
function closeCartOutside(e) {
if (e.target === document.getElementById('cartOverlay')) toggleCart();
}
// ===================== TOAST =====================
function showToast() {
const toast = document.getElementById('toast');
toast.classList.add('show');
setTimeout(() => toast.classList.remove('show'), 2200);
}
// ===================== ORDER SUCCESS =====================
function placeOrder() {
if (cart.length === 0) {
alert('Please add items to your order first!');
return;
}
toggleCart();
document.getElementById('orderSuccess').classList.add('active');
}
function closeSuccess() {
cart = [];
updateCartUI();
document.getElementById('orderSuccess').classList.remove('active');
}