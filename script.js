/* BLACK BIANCA COLLECTION — SITE INTERACTIONS
   Edit the products below: name, price, category, image and description.
   Add your own image files inside the images folder.
*/

const WHATSAPP_NUMBER = "2349036502993"; // International format, no + sign.

const categories = {
  combos: { title: "Watch & Jewellery Combos", description: "Beautiful watch and jewellery sets for gifting and everyday style." },
  luxury: { title: "Luxury Watches", description: "Explore our luxury watch collection." },
  semi: { title: "Semi-Luxury Watches", description: "Everyday timepieces with a polished finish." },
  lifestyle: { title: "Perfumes & Others", description: "Fragrances, bags, beauty items and lifestyle accessories." }
};

// Replace the sample details and image filenames with your own.
const products = [
  {id:"combo-1",name:"Classic Watch & Bracelet Set",price:45000,category:"combos",image:"images/combo1.jpg",description:"A coordinated watch and bracelet set. Edit this description to include the actual product details."},
  {id:"combo-2",name:"Couples Watch Set",price:65000,category:"combos",image:"images/combo2.jpg",description:"A matching watch set for couples. Confirm colours and availability before ordering."},
  {id:"combo-3",name:"Gold Watch & Jewellery Set",price:50000,category:"combos",image:"images/combo3.jpg",description:"A stylish coordinated watch and jewellery set."},
  {id:"combo-4",name:"Silver Watch & Bracelet Set",price:40000,category:"combos",image:"images/combo4.jpg",description:"A classic silver-toned set for a clean, elegant look."},
  {id:"combo-5",name:"Premium Couple Collection",price:75000,category:"combos",image:"images/combo5.jpg",description:"A premium matching collection. Edit the description as needed."},

  {id:"luxury-1",name:"Luxury Classic Watch",price:150000,category:"luxury",image:"images/luxury1.jpg",description:"A refined classic timepiece. Add the brand, model and specifications here."},
  {id:"luxury-2",name:"Premium Gold Watch",price:180000,category:"luxury",image:"images/luxury2.jpg",description:"A gold-tone timepiece. Add accurate product details here."},
  {id:"luxury-3",name:"Signature Luxury Watch",price:200000,category:"luxury",image:"images/luxury3.jpg",description:"A statement watch for a polished look."},
  {id:"luxury-4",name:"Classic Silver Timepiece",price:170000,category:"luxury",image:"images/luxury4.jpg",description:"A timeless silver-tone design."},
  {id:"luxury-5",name:"Premium Executive Watch",price:220000,category:"luxury",image:"images/luxury5.jpg",description:"An elegant executive-style watch."},

  {id:"semi-1",name:"Elegant Everyday Watch",price:35000,category:"semi",image:"images/semi1.jpg",description:"A versatile everyday watch."},
  {id:"semi-2",name:"Classic Silver Watch",price:40000,category:"semi",image:"images/semi2.jpg",description:"A classic silver-tone everyday watch."},
  {id:"semi-3",name:"Minimalist Gold Watch",price:30000,category:"semi",image:"images/semi3.jpg",description:"A simple gold-tone design."},
  {id:"semi-4",name:"Modern Ladies Watch",price:38000,category:"semi",image:"images/semi4.jpg",description:"A modern watch style. Add the actual specifications."},
  {id:"semi-5",name:"Classic Men's Watch",price:42000,category:"semi",image:"images/semi5.jpg",description:"A classic men's watch style."},

  {id:"life-1",name:"Signature Perfume",price:15000,category:"lifestyle",image:"images/perfume1.jpg",description:"Add the fragrance name, size and scent notes here."},
  {id:"life-2",name:"Luxury Fragrance",price:20000,category:"lifestyle",image:"images/perfume2.jpg",description:"Add the fragrance details and bottle size here."},
  {id:"life-3",name:"Classic Fashion Bag",price:25000,category:"lifestyle",image:"images/bag1.jpg",description:"Add the bag material, size and colour details here."},
  {id:"life-4",name:"Beauty Lip Gloss",price:5000,category:"lifestyle",image:"images/lipgloss1.jpg",description:"Add the shade and product details here."},
  {id:"life-5",name:"Fashion Accessories Set",price:12000,category:"lifestyle",image:"images/accessory1.jpg",description:"Add the included accessories and details here."}
];

const money = value => "₦" + Number(value).toLocaleString("en-NG");
const getCart = () => {
  try { return JSON.parse(localStorage.getItem("bbc-cart") || "[]"); }
  catch { return []; }
};
const saveCart = cart => {
  localStorage.setItem("bbc-cart", JSON.stringify(cart));
  updateCartCount();
};
const getProduct = id => products.find(product => product.id === id);
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
}[char]));

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll(".cart-count").forEach(element => element.textContent = count);
}

function productCard(product) {
  return `
    <article class="product-card">
      <a href="product.html?id=${encodeURIComponent(product.id)}" aria-label="View ${escapeHTML(product.name)}">
        <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy">
      </a>
      <div class="product-info">
        <h3><a href="product.html?id=${encodeURIComponent(product.id)}" style="text-decoration:none">${escapeHTML(product.name)}</a></h3>
        <p class="product-price">${money(product.price)}</p>
        <div class="product-actions">
          <a class="button button-dark" href="product.html?id=${encodeURIComponent(product.id)}">View details</a>
          <button class="button button-gold add-direct" data-id="${escapeHTML(product.id)}">Add to cart</button>
        </div>
      </div>
    </article>`;
}

function addToCart(id, quantity = 1) {
  const product = getProduct(id);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += quantity;
  else cart.push({ id, quantity });
  saveCart(cart);
  alert(`${product.name} added to your cart.`);
}

function initMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "✕" : "☰";
  });
}

function initHome() {
  const container = document.getElementById("featured-products");
  if (container) {
    container.innerHTML = products.slice(0, 4).map(productCard).join("");
  }
}

function initCategoryPage() {
  const container = document.getElementById("category-products");
  if (!container) return;

  const params = new URLSearchParams(location.search);
  const category = params.get("category") || "all";
  const config = categories[category];
  const title = document.getElementById("category-title");
  const description = document.getElementById("category-description");
  const breadcrumb = document.getElementById("breadcrumb-category");

  title.textContent = config ? config.title : "Shop all products";
  description.textContent = config ? config.description : "Browse all products from Black Bianca Collection.";
  breadcrumb.textContent = title.textContent;

  const search = document.getElementById("product-search");
  const sort = document.getElementById("product-sort");
  const noResults = document.getElementById("no-results");

  function render() {
    let list = products.filter(product => category === "all" || product.category === category);
    const term = search.value.trim().toLowerCase();
    list = list.filter(product => product.name.toLowerCase().includes(term));

    if (sort.value === "low") list.sort((a,b) => a.price - b.price);
    if (sort.value === "high") list.sort((a,b) => b.price - a.price);
    if (sort.value === "name") list.sort((a,b) => a.name.localeCompare(b.name));

    container.innerHTML = list.map(productCard).join("");
    noResults.hidden = list.length > 0;
  }

  search.addEventListener("input", render);
  sort.addEventListener("change", render);
  render();
}

function initProductPage() {
  const detail = document.getElementById("product-detail");
  if (!detail) return;

  const id = new URLSearchParams(location.search).get("id");
  const product = getProduct(id);

  if (!product) {
    detail.innerHTML = `<div class="empty-cart" style="grid-column:1/-1"><h2>Product not found</h2><p>Please return to the shop and choose a product.</p><a class="button button-dark" href="category.html?category=all">Browse products</a></div>`;
    return;
  }

  document.title = `${product.name} | Black Bianca Collection`;
  document.getElementById("detail-image").src = product.image;
  document.getElementById("detail-image").alt = product.name;
  document.getElementById("detail-category").textContent = categories[product.category].title;
  document.getElementById("detail-name").textContent = product.name;
  document.getElementById("detail-price").textContent = money(product.price);
  document.getElementById("detail-description").textContent = product.description;
  document.getElementById("product-breadcrumb").textContent = product.name;
  const categoryLink = document.getElementById("product-category-link");
  categoryLink.href = `category.html?category=${product.category}`;
  categoryLink.textContent = categories[product.category].title;

  document.getElementById("detail-add").addEventListener("click", () => {
    const quantity = Math.floor(Number(document.getElementById("detail-quantity").value));
    if (!Number.isFinite(quantity) || quantity < 1 || quantity > 99) {
      alert("Please enter a quantity between 1 and 99.");
      return;
    }
    addToCart(product.id, quantity);
  });
}

function initCartPage() {
  const container = document.getElementById("cart-content");
  if (!container) return;

  function render() {
    const cart = getCart().filter(item => getProduct(item.id));
    saveCart(cart);

    if (!cart.length) {
      container.innerHTML = `<div class="empty-cart"><h2>Your shopping cart is empty</h2><p>Browse our collection and add something you love.</p><a class="button button-dark" href="category.html?category=all">Continue shopping</a></div>`;
      return;
    }

    const rows = cart.map(item => {
      const product = getProduct(item.id);
      return `<tr>
        <td><div class="cart-product"><img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}"><strong>${escapeHTML(product.name)}</strong></div></td>
        <td>${money(product.price)}</td>
        <td><div class="cart-quantity"><button type="button" data-action="minus" data-id="${item.id}" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button type="button" data-action="plus" data-id="${item.id}" aria-label="Increase quantity">+</button></div></td>
        <td><strong>${money(product.price * item.quantity)}</strong></td>
        <td><button class="remove-item" type="button" data-action="remove" data-id="${item.id}">Remove</button></td>
      </tr>`;
    }).join("");

    const total = cart.reduce((sum,item) => sum + getProduct(item.id).price * item.quantity, 0);
    container.innerHTML = `
      <div class="cart-table-wrap"><table class="cart-table">
        <thead><tr><th>Product</th><th>Price</th><th>Quantity</th><th>Subtotal</th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
      <div class="cart-bottom">
        <a class="text-link" href="category.html?category=all">← Continue shopping</a>
        <div><p class="cart-total">Total: ${money(total)}</p><button class="button button-gold" id="whatsapp-checkout">Checkout via WhatsApp</button></div>
      </div>`;

    container.querySelectorAll("[data-action]").forEach(button => {
      button.addEventListener("click", () => {
        const id = button.dataset.id;
        const action = button.dataset.action;
        const updated = getCart();
        const item = updated.find(entry => entry.id === id);
        if (!item) return;
        if (action === "plus") item.quantity = Math.min(99, item.quantity + 1);
        if (action === "minus") item.quantity -= 1;
        if (action === "remove" || item.quantity <= 0) {
          saveCart(updated.filter(entry => entry.id !== id));
        } else {
          saveCart(updated);
        }
        render();
      });
    });

    document.getElementById("whatsapp-checkout").addEventListener("click", checkout);
  }

  function checkout() {
    const cart = getCart();
    if (!cart.length) return;
    let total = 0;
    let message = "Hello Black Bianca Collection! I would like to place an order:%0A%0A";
    cart.forEach(item => {
      const product = getProduct(item.id);
      const subtotal = product.price * item.quantity;
      total += subtotal;
      message += `${encodeURIComponent(product.name)} x ${item.quantity} — ${encodeURIComponent(money(subtotal))}%0A`;
    });
    message += `%0ATotal: ${encodeURIComponent(money(total))}%0A%0APlease confirm availability and delivery details. Thank you.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank", "noopener");
  }

  render();
}

document.addEventListener("DOMContentLoaded", () => {
  initMenu();
  updateCartCount();
  initHome();
  initCategoryPage();
  initProductPage();
  initCartPage();
  document.querySelectorAll(".year").forEach(element => element.textContent = new Date().getFullYear());

  document.addEventListener("click", event => {
    const button = event.target.closest(".add-direct");
    if (button) addToCart(button.dataset.id);
  });
});
