

const products = [
  { id: 1, name: "Wireless Headphones", price: 1999, category: "Electronics", image:"image/Headphone.jpg.jpg"},
  { id: 2, name: "Smart Watch", price: 2999, category: "Electronics", image:"image/Watch.jpg.jpg"},
  { id: 3, name: "Running Shoes", price: 2499, category: "Fashion", image:"image/Shoes.jpg.jpg"},
  { id: 4, name: "Backpack", price: 1299, category: "Fashion", image:"image/backpack.jpg.jpg"}
];
// LocalStorage se purana cart data nikalna (agar hai to)
let cart = JSON.parse(localStorage.getItem('cart')) || []

const productList = document.getElementById('product-list');
const cartSidebar = document.getElementById('cart-sidebar');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
function displayProducts(items) {
  productList.innerHTML = items.map(product => `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
    </div>
  `).join('');
}

// 2. Cart mein item add karna
function addToCart(id) {
  const existingItem = cart.find(item => item.id === id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, quantity: 1 });
  }
  
  updateCart();
}

// 3. Quantity badhana ya ghatana
function changeQuantity(id, change) {
  const item = cart.find(item => item.id === id);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  
  updateCart();
}

// 4. Cart UI aur LocalStorage update karna
function updateCart() {
  localStorage.setItem('cart', JSON.stringify(cart));

  // Navbar badge count update
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cartItemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <h4>${item.name}</h4>
          <p>₹${item.price} x ${item.quantity}</p>
        </div>
        <div class="qty-controls">
          <button onclick="changeQuantity(${item.id}, -1)">-</button>
          <span>${item.quantity}</span>
          <button onclick="changeQuantity(${item.id}, 1)">+</button>
        </div>
        </div>
    `).join('');
  }

  // Total price calculate karna
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cartTotal.textContent = totalPrice;
}

// Cart kholna aur band karna
document.getElementById('cart-icon').addEventListener('click', () => {
  cartSidebar.classList.add('active');
});

document.getElementById('close-cart').addEventListener('click', () => {
  cartSidebar.classList.remove('active');
  });

function checkout() {
  if (cart.length === 0) return alert("Cart is empty!");
  alert("Order placed successfully! Thank you for shopping.");
  cart = [];
  updateCart();
  cartSidebar.classList.remove('active');
}

// Initial load
displayProducts(products);
updateCart();
document.getElementById('search-input').addEventListener('input', (e) => {
  const searchText = e.target.value.toLowerCase();
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchText)
  );
  displayProducts(filteredProducts);
});
function filterProducts(category, clickedButton) {
  // Saare buttons se 'active' class hatakar clicked button par lagayein
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  clickedButton.classList.add('active');

  // Category ke hisaab se products filter karein
  if (category === 'All') {
    displayProducts(products);
  } else {
    const filtered = products.filter(product => product.category === category);
    displayProducts(filtered);
  }
}