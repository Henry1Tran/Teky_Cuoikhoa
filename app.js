// ===== PRODUCTS =====
const products = [
  { id: 1, name: "Laptop Gaming", price: 20000000, image: "https://www.tncstore.vn/media/product/250-8011-rix-g15-g513rm-hq055w-r7-6800h_080ec72734354979939d6d686704b6a7_master_e71b36a5698447f98ff737a2cc12f.jpg" },
  { id: 2, name: "Gaming Mouse", price: 700000, image: "https://m.media-amazon.com/images/I/61QY3V6A-NL._AC_UF894,1000_QL80_.jpg" },
  { id: 3, name: "Keyboard", price: 1500000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIYSdK_K-Zf089m7vajGywv6PR7CerTC4O3A&s" },
  { id: 4, name: "Headphones", price: 1200000, image: "https://store.sony.com.au/dw/image/v2/ABBC_PRD/on/demandware.static/-/Sites-sony-master-catalog/default/dw7dd27688/images/WH1000XM4B/WH1000XM4B_1.png" }
];

// ===== DEALS =====
const sales = [
  { id: 101, name: "Laptop + Mouse", items: [1,2], price: 20350000, image: "https://images-na.ssl-images-amazon.com/images/I/71zlskW7-qS.jpg" },
  { id: 102, name: "Laptop + Mouse + Keyboard", items: [1,2,3], price: 21600000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdd_HBICUobpc9COYXv7PjwJMmPM91xtV4Qw&s" },
  { id: 103, name: "Full Gaming Set", items: [1,2,3,4], price: 22000000, image: "https://i5.walmartimages.com/asr/7f231c08-c260-4e1b-b08f-ed63730ad639.96039671bff441177e8ea41c5285b712.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF" }
];

let cart = [];
let user = null;

// ===== RENDER PRODUCTS =====
const productList = document.getElementById("productList");
const salesList = document.getElementById("SalesList");

products.forEach(p => {
  productList.innerHTML += `
    <div class="col-md-3 mb-4">
      <div class="card">
        <img src="${p.image}" class="card-img-top">
        <div class="card-body">
          <h5>${p.name}</h5>
          <p>${formatPrice(p.price)}</p>
          <button class="btn btn-primary w-100" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `;
});

// ===== RENDER SALES =====
sales.forEach(s => {
  salesList.innerHTML += `
    <div class="col-md-4 mb-4">
      <div class="card border-primary">
        <img src="${s.image}" class="card-img-top">
        <div class="card-body">
          <h5>${s.name}</h5>
          <p class="fw-bold text-danger">${formatPrice(s.price)}</p>
          <button class="btn btn-primary w-100" onclick="addDealToCart(${s.id})">
            Add Deal
          </button>
        </div>
      </div>
    </div>
  `;
});


function addToCart(id) {
  const item = cart.find(x => x.id === id);
  if (item) item.qty++;
  else {
    const product = products.find(x => x.id === id);
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
}

function addDealToCart(dealId) {
  const deal = sales.find(d => d.id === dealId);
  const item = cart.find(x => x.id === deal.id);

  if (item) item.qty++;
  else {
    cart.push({
      id: deal.id,
      name: deal.name,
      price: deal.price,
      qty: 1,
      isDeal: true
    });
  }
  updateCart();
}

function updateCart() {
  const cartBody = document.getElementById("cartBody");
  cartBody.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach(item => {
    total += item.price * item.qty;
    count += item.qty;

    cartBody.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>${formatPrice(item.price)}</td>
        <td>
          <button class="btn btn-sm btn-secondary" onclick="changeQty(${item.id}, -1)">-</button>
          ${item.qty}
          <button class="btn btn-sm btn-secondary" onclick="changeQty(${item.id}, 1)">+</button>
        </td>
        <td>${formatPrice(item.price * item.qty)}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="removeItem(${item.id})">Remove</button>
        </td>
      </tr>
    `;
  });

  document.getElementById("totalPrice").innerText = formatPrice(total);
  document.getElementById("cartCount").innerText = count;
}

function changeQty(id, delta) {
  const item = cart.find(x => x.id === id);
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
  updateCart();
}

function removeItem(id) {
  cart = cart.filter(x => x.id !== id);
  updateCart();
}


function register() {
  user = {
    email: email.value,
    password: password.value
  };
  authMsg.innerText = "Sign up success";
}

function login() {
  if (!user) return authMsg.innerText = "Please sign up first";
  if (email.value === user.email && password.value === user.password) {
    document.getElementById("authBtn").innerText = "Hi";
    authMsg.innerText = "Login success";
  } else authMsg.innerText = "Invalid info";
}


function formatPrice(price) {
  return price.toLocaleString("vi-VN") + "đ";
}
