const products = [
  { id: 1, name: "Áo Linen Mây", gender: "Nữ", category: "Áo", price: 590000, oldPrice: 690000, badge: "Bán chạy", image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=720&q=82", colors: ["#d9d2c3", "#9d8873", "#50564b"], sizes: ["S", "M", "L"], rating: 4.9, reviews: 28, description: "Linen tự nhiên" },
  { id: 2, name: "Váy Hoa Nắng", gender: "Nữ", category: "Váy", price: 890000, badge: "Mới", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=720&q=82", colors: ["#e6d5c8", "#9a5c50"], sizes: ["S", "M", "L"], rating: 4.8, reviews: 16, description: "Cotton mềm mại" },
  { id: 3, name: "Quần Ống Rộng An", gender: "Nữ", category: "Quần", price: 750000, badge: "", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=720&q=82", colors: ["#d8d0c0", "#41463e", "#8d7566"], sizes: ["S", "M", "L", "XL"], rating: 4.7, reviews: 21, description: "Tencel thoáng mát" },
  { id: 4, name: "Áo Khoác Chớm Thu", gender: "Nữ", category: "Áo", price: 1290000, badge: "Bộ sưu tập mới", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=720&q=82", colors: ["#b2a693", "#55574e"], sizes: ["S", "M", "L"], rating: 4.9, reviews: 12, description: "Cotton twill" },
  { id: 5, name: "Váy Dài Thềm Nắng", gender: "Nữ", category: "Váy", price: 990000, oldPrice: 1150000, badge: "Ưu đãi", image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=720&q=82", colors: ["#e2d8ca", "#77745d"], sizes: ["S", "M", "L"], rating: 4.8, reviews: 19, description: "Cotton hữu cơ" },
  { id: 6, name: "Sơ Mi Ngày Thảnh Thơi", gender: "Nữ", category: "Áo", price: 680000, badge: "", image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=720&q=82", colors: ["#e8e5db", "#a9b5ad", "#bd957f"], sizes: ["S", "M", "L"], rating: 4.7, reviews: 14, description: "Linen pha" },
  { id: 7, name: "Quần Linen Dịu Dàng", gender: "Nữ", category: "Quần", price: 790000, badge: "Bán chạy", image: "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&w=720&q=82", colors: ["#ddd5c5", "#737669"], sizes: ["S", "M", "L"], rating: 4.9, reviews: 33, description: "Linen tự nhiên" },
  { id: 8, name: "Váy Suông Mộc", gender: "Nữ", category: "Váy", price: 850000, badge: "", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=720&q=82", colors: ["#d2c5b5", "#41493d"], sizes: ["S", "M", "L"], rating: 4.6, reviews: 11, description: "Rayon thân thiện" },
  { id: 9, name: "Áo Thun Cotton Nam", gender: "Nam", category: "Áo", price: 390000, badge: "Mới", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=720&q=82", colors: ["#e8e5db", "#343832", "#969a8d"], sizes: ["M", "L", "XL", "XXL"], rating: 4.8, reviews: 24, description: "Cotton hữu cơ" },
  { id: 10, name: "Sơ Mi Linen Nam", gender: "Nam", category: "Áo", price: 690000, badge: "Bán chạy", image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=720&q=82", colors: ["#e4dfd2", "#718074"], sizes: ["M", "L", "XL"], rating: 4.9, reviews: 31, description: "Linen thoáng mát" },
  { id: 11, name: "Quần Chino Mộc", gender: "Nam", category: "Quần", price: 790000, badge: "", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=720&q=82", colors: ["#b7a88f", "#40443c"], sizes: ["29", "30", "31", "32"], rating: 4.7, reviews: 18, description: "Cotton twill" },
  { id: 12, name: "Áo Khoác Nam Đường Phố", gender: "Nam", category: "Áo", price: 1190000, badge: "Bộ sưu tập mới", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=720&q=82", colors: ["#75766b", "#d0c7b5"], sizes: ["M", "L", "XL"], rating: 4.8, reviews: 9, description: "Vải dệt bền nhẹ" },
  { id: 13, name: "Áo Polo Nắng Sớm", gender: "Nữ", category: "Áo", price: 620000, badge: "Mới", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=720&q=82", colors: ["#e3dfd2", "#859080", "#363a34"], sizes: ["S", "M", "L"], rating: 4.8, reviews: 7, description: "Cotton pique mềm" },
  { id: 14, name: "Áo Cardigan Sương Mai", gender: "Nữ", category: "Áo", price: 920000, badge: "", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=720&q=82", colors: ["#d6c9b8", "#a1a99a"], sizes: ["S", "M", "L"], rating: 4.7, reviews: 13, description: "Len cotton nhẹ" },
  { id: 15, name: "Quần Jeans Dáng Thẳng", gender: "Nữ", category: "Quần", price: 850000, oldPrice: 990000, badge: "Ưu đãi", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=720&q=82", colors: ["#66778a", "#303943"], sizes: ["S", "M", "L", "XL"], rating: 4.8, reviews: 22, description: "Denim mềm co giãn" },
  { id: 16, name: "Quần Short Thư Thái", gender: "Nữ", category: "Quần", price: 490000, badge: "", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=720&q=82", colors: ["#d4c8b7", "#68715f"], sizes: ["S", "M", "L"], rating: 4.6, reviews: 8, description: "Cotton linen" },
  { id: 17, name: "Áo Tập Thoáng Khí", gender: "Nữ", category: "Thể thao", price: 450000, badge: "Mới", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=720&q=82", colors: ["#d4d7cf", "#a57868", "#434940"], sizes: ["S", "M", "L"], rating: 4.9, reviews: 17, description: "Vải co giãn 4 chiều" },
  { id: 18, name: "Quần Legging Cân Bằng", gender: "Nữ", category: "Thể thao", price: 590000, badge: "Bán chạy", image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=720&q=82", colors: ["#363a35", "#777b6e"], sizes: ["S", "M", "L"], rating: 4.9, reviews: 29, description: "Vải quick-dry" },
  { id: 19, name: "Áo Polo Nam Cổ Điển", gender: "Nam", category: "Áo", price: 590000, badge: "Bán chạy", image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=720&q=82", colors: ["#e6e1d6", "#374338", "#566980"], sizes: ["M", "L", "XL", "XXL"], rating: 4.8, reviews: 26, description: "Cotton pique đứng phom" },
  { id: 20, name: "Áo Chạy Bộ Flex", gender: "Nam", category: "Thể thao", price: 420000, badge: "Mới", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=720&q=82", colors: ["#dedfd8", "#323832", "#819087"], sizes: ["M", "L", "XL"], rating: 4.7, reviews: 12, description: "Vải nhẹ thoát ẩm" },
  { id: 21, name: "Quần Jogger Chuyển Động", gender: "Nam", category: "Thể thao", price: 690000, badge: "", image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=720&q=82", colors: ["#363a35", "#8b8b7e"], sizes: ["M", "L", "XL"], rating: 4.8, reviews: 15, description: "Vải co giãn nhẹ" },
  { id: 22, name: "Quần Short Cuối Tuần", gender: "Nam", category: "Quần", price: 520000, badge: "", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=720&q=82", colors: ["#aeb29f", "#42483f"], sizes: ["M", "L", "XL"], rating: 4.6, reviews: 10, description: "Cotton thoáng mát" },
  { id: 23, name: "Nón Bucket Dạo Phố", gender: "Nam", category: "Phụ kiện", price: 320000, badge: "Mới", image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=720&q=82", colors: ["#d2c8b8", "#41443d"], sizes: ["Freesize"], rating: 4.7, reviews: 8, description: "Cotton canvas" },
  { id: 24, name: "Túi Tote Vải Mộc", gender: "Nữ", category: "Phụ kiện", price: 290000, badge: "", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=720&q=82", colors: ["#d2c8b8", "#7d806e"], sizes: ["Freesize"], rating: 4.8, reviews: 14, description: "Canvas tái sử dụng" },
  { id: 25, name: "Áo Thun In Lá Nhỏ", gender: "Nữ", category: "Áo", price: 420000, badge: "Bán chạy", image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=720&q=82", colors: ["#e7e2d6", "#788270"], sizes: ["S", "M", "L"], rating: 4.9, reviews: 25, description: "Cotton hữu cơ" },
  { id: 26, name: "Giày Sneaker Bước Nhẹ", gender: "Nam", category: "Giày dép", price: 990000, badge: "Bán chạy", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=720&q=82", colors: ["#b44b40", "#f0eee8", "#353a35"], sizes: ["39", "40", "41", "42"], rating: 4.9, reviews: 32, description: "Đế cao su êm nhẹ" },
  { id: 27, name: "Giày Bệt Mũi Tròn", gender: "Nữ", category: "Giày dép", price: 790000, badge: "Mới", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=720&q=82", colors: ["#d0b59b", "#36342f"], sizes: ["36", "37", "38", "39"], rating: 4.7, reviews: 11, description: "Lót mềm thoáng khí" },
  { id: 28, name: "Sandal Quai Mảnh", gender: "Nữ", category: "Giày dép", price: 650000, badge: "", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=720&q=82", colors: ["#d1b99d", "#8b6656"], sizes: ["36", "37", "38", "39"], rating: 4.8, reviews: 15, description: "Đế nhẹ chống trượt" },
  { id: 29, name: "Giày Canvas Cổ Thấp", gender: "Nam", category: "Giày dép", price: 720000, badge: "", image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=720&q=82", colors: ["#e5e1d8", "#363a36"], sizes: ["39", "40", "41", "42"], rating: 4.6, reviews: 9, description: "Vải canvas bền chắc" },
  { id: 30, name: "Túi Đeo Chéo Gọn Nhẹ", gender: "Nam", category: "Túi xách", price: 690000, badge: "Mới", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=720&q=82", colors: ["#343a34", "#aaa18d"], sizes: ["Freesize"], rating: 4.8, reviews: 13, description: "Vải nylon chống bám nước" },
  { id: 31, name: "Túi Mini Đi Chơi", gender: "Nữ", category: "Túi xách", price: 850000, badge: "Bán chạy", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=720&q=82", colors: ["#c9aa8e", "#35332f"], sizes: ["Freesize"], rating: 4.9, reviews: 27, description: "Da tổng hợp mềm" },
  { id: 32, name: "Balo Canvas Hằng Ngày", gender: "Nam", category: "Túi xách", price: 920000, badge: "", image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=720&q=82", colors: ["#727b6b", "#d0c6b5"], sizes: ["Freesize"], rating: 4.7, reviews: 16, description: "Canvas dày dễ vệ sinh" },
  { id: 33, name: "Túi Đeo Vai An Nhiên", gender: "Nữ", category: "Túi xách", price: 890000, badge: "", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=720&q=82", colors: ["#b29074", "#393733"], sizes: ["Freesize"], rating: 4.8, reviews: 18, description: "Phom gọn, ngăn tiện dụng" },
  { id: 34, name: "Thắt Lưng Da Tối Giản", gender: "Nam", category: "Phụ kiện", price: 390000, badge: "", image: "./belt.jpg", colors: ["#40352d", "#8b644a"], sizes: ["100cm", "110cm", "120cm"], rating: 4.7, reviews: 12, description: "Da tổng hợp bền màu" },
  { id: 35, name: "Ví Gập Nhỏ Gọn", gender: "Nam", category: "Phụ kiện", price: 450000, badge: "Mới", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=720&q=82", colors: ["#39342e", "#87664e"], sizes: ["Freesize"], rating: 4.8, reviews: 10, description: "Da mềm nhiều ngăn" },
  { id: 36, name: "Khăn Choàng Mềm Dịu", gender: "Nữ", category: "Phụ kiện", price: 420000, badge: "", image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=720&q=82", colors: ["#d3c4b1", "#777969"], sizes: ["Freesize"], rating: 4.8, reviews: 14, description: "Cotton pha modal" },
  { id: 37, name: "Kính Mát Gọng Mảnh", gender: "Nữ", category: "Phụ kiện", price: 520000, badge: "Mới", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=720&q=82", colors: ["#393a37", "#a68a62"], sizes: ["Freesize"], rating: 4.7, reviews: 8, description: "Tròng chống tia UV" },
  { id: 38, name: "Vớ Cotton Êm Chân · 3 đôi", gender: "Nam", category: "Phụ kiện", price: 250000, badge: "Giá tốt", image: "./socks.jpg", colors: ["#e5e2d9", "#51574d"], sizes: ["39–42"], rating: 4.6, reviews: 19, description: "Cotton co giãn mềm" }
];

const productGrid = document.querySelector("#product-grid");
const cartToggle = document.querySelector(".cart-toggle");
const cartDrawer = document.querySelector(".cart-drawer");
const overlay = document.querySelector(".overlay");
const cartItems = document.querySelector(".cart-items");
const cartEmpty = document.querySelector(".cart-empty");
const cartFooter = document.querySelector(".cart-footer");
const searchInput = document.querySelector("#search-input");
const emptyState = document.querySelector(".empty-state");
const resultsMessage = document.querySelector(".results-message");
const toast = document.querySelector(".toast");

let activeCategory = "Tất cả";
let activeGender = "Tất cả";
let activeSort = "featured";
let searchTerm = "";
let wishlistOnly = false;
let cart = [];
const favorites = new Set();
const selectedColors = new Map();
const selectedSizes = new Map();
let toastTimer;

function formatPrice(price) {
  return `${new Intl.NumberFormat("vi-VN").format(price)}đ`;
}

function renderProducts() {
  const filtered = products.filter((product) => {
    const matchesCategory = activeCategory === "Tất cả" || product.category === activeCategory;
    const matchesGender = activeGender === "Tất cả" || product.gender === activeGender;
    const matchesSearch = `${product.name} ${product.gender} ${product.category} ${product.description}`.toLocaleLowerCase("vi").includes(searchTerm.toLocaleLowerCase("vi"));
    const matchesWishlist = !wishlistOnly || favorites.has(product.id);
    return matchesCategory && matchesGender && matchesSearch && matchesWishlist;
  });

  if (activeSort === "newest") filtered.sort((a, b) => b.id - a.id);
  if (activeSort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (activeSort === "price-desc") filtered.sort((a, b) => b.price - a.price);

  productGrid.innerHTML = filtered.map((product) => {
    const badge = product.badge ? `<span class="product-badge">${product.badge}</span>` : "";
    const oldPrice = product.oldPrice ? `<del>${formatPrice(product.oldPrice)}</del>` : "";
    const selectedColor = selectedColors.get(product.id) || product.colors[0];
    const selectedSize = selectedSizes.get(product.id) || product.sizes[0];
    const swatches = product.colors.map((color, index) => `
      <button class="swatch" type="button" style="--swatch-color:${color}" data-color="${color}" data-product-id="${product.id}" aria-label="Chọn màu ${index + 1} (${color}) cho ${product.name}" aria-pressed="${color === selectedColor}"></button>
    `).join("");
    const sizes = product.sizes.map((size) => `<button class="size-option" type="button" data-size="${size}" data-product-id="${product.id}" aria-label="Chọn cỡ ${size} cho ${product.name}" aria-pressed="${size === selectedSize}">${size}</button>`).join("");
    return `
      <article class="product-card">
        <div class="product-image-wrap">
          <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy">
          ${badge}
          <button class="favorite-button${favorites.has(product.id) ? " is-favorite" : ""}" type="button" data-favorite-id="${product.id}" aria-label="Thêm ${product.name} vào yêu thích" aria-pressed="${favorites.has(product.id)}">
            <svg class="icon"><use href="#icon-heart"></use></svg>
          </button>
          <button class="quick-add" type="button" data-add-id="${product.id}">
            <svg class="icon"><use href="#icon-plus"></use></svg> Thêm vào giỏ
          </button>
        </div>
        <div class="product-info">
          <div class="product-meta"><h3 class="product-name">${product.name}</h3><p class="product-price">${formatPrice(product.price)} ${oldPrice}</p></div>
          <p class="product-category">${product.gender} · ${product.description}</p>
          <div class="product-rating" aria-label="Đánh giá ${product.rating} trên 5"><span class="rating-stars" aria-hidden="true">★★★★★</span><span>${product.rating} · ${product.reviews} đánh giá</span></div>
          <div class="product-options"><div class="swatches" role="group" aria-label="Chọn màu cho ${product.name}">${swatches}</div><div class="size-list" role="group" aria-label="Chọn cỡ cho ${product.name}">${sizes}</div></div>
        </div>
      </article>`;
  }).join("");

  emptyState.hidden = filtered.length !== 0;
  const resultLabel = wishlistOnly
    ? `Sản phẩm yêu thích: ${filtered.length}`
    : searchTerm
      ? `Tìm thấy ${filtered.length} sản phẩm cho “${searchTerm}”`
      : activeGender !== "Tất cả"
        ? `Bộ sưu tập ${activeGender}: ${filtered.length} sản phẩm`
        : `Hiển thị ${filtered.length} sản phẩm`;
  resultsMessage.textContent = resultLabel;
}

function updateCategoryCounts() {
  document.querySelectorAll("[data-category-count]").forEach((label) => {
    const count = products.filter((product) => product.category === label.dataset.categoryCount).length;
    label.textContent = `${String(count).padStart(2, "0")} thiết kế`;
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function updateCart() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  document.querySelector(".cart-count").textContent = count;
  document.querySelector(".drawer-count").textContent = `(${count})`;
  cartItems.innerHTML = cart.map((item) => `
    <div class="cart-line">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-line-info">
        <strong>${item.name}</strong>
        <span>${item.description}</span>
        <span class="cart-selected-color" aria-label="Màu đã chọn ${item.selectedColor}"><span class="cart-color-dot" style="--swatch-color:${item.selectedColor}" aria-hidden="true"></span>Màu đã chọn</span>
        <span>Cỡ ${item.selectedSize}</span>
        <div class="quantity-control">
          <button type="button" data-quantity-id="${item.id}" data-quantity-color="${item.selectedColor}" data-quantity-size="${item.selectedSize}" data-change="-1" aria-label="Giảm số lượng"><svg class="icon"><use href="#icon-minus"></use></svg></button>
          <span>${item.quantity}</span>
          <button type="button" data-quantity-id="${item.id}" data-quantity-color="${item.selectedColor}" data-quantity-size="${item.selectedSize}" data-change="1" aria-label="Tăng số lượng"><svg class="icon"><use href="#icon-plus"></use></svg></button>
        </div>
      </div>
      <div class="cart-line-end"><strong>${formatPrice(item.price * item.quantity)}</strong><button class="remove-item" type="button" data-remove-id="${item.id}" data-remove-color="${item.selectedColor}" data-remove-size="${item.selectedSize}" aria-label="Xóa ${item.name} màu ${item.selectedColor}, cỡ ${item.selectedSize}">Xóa</button></div>
    </div>`).join("");
  document.querySelector(".cart-subtotal strong").textContent = formatPrice(cart.reduce((total, item) => total + item.price * item.quantity, 0));
  const isEmpty = cart.length === 0;
  cartEmpty.classList.toggle("is-visible", isEmpty);
  cartFooter.classList.toggle("is-hidden", isEmpty);
}

function addToCart(id, selectedColor, selectedSize) {
  const product = products.find((item) => item.id === Number(id));
  if (!product) return;
  const color = selectedColor || product.colors[0];
  const size = selectedSize || product.sizes[0];
  const existing = cart.find((item) => item.id === product.id && item.selectedColor === color && item.selectedSize === size);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, selectedColor: color, selectedSize: size, quantity: 1 });
  updateCart();
  showToast(`${product.name} đã được thêm vào giỏ hàng`);
}

function setCartOpen(isOpen) {
  cartDrawer.classList.toggle("is-open", isOpen);
  cartDrawer.setAttribute("aria-hidden", String(!isOpen));
  document.body.classList.toggle("drawer-open", isOpen);
  if (isOpen) {
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add("is-visible"));
    document.querySelector(".close-cart").focus();
  } else {
    overlay.classList.remove("is-visible");
    window.setTimeout(() => { overlay.hidden = true; }, 250);
    cartToggle.focus();
  }
}

productGrid.addEventListener("click", (event) => {
  const swatchButton = event.target.closest(".swatch");
  const sizeButton = event.target.closest(".size-option");
  const addButton = event.target.closest("[data-add-id]");
  const favoriteButton = event.target.closest("[data-favorite-id]");
  if (sizeButton) {
    const productCard = sizeButton.closest(".product-card");
    productCard.querySelectorAll(".size-option").forEach((size) => {
      size.setAttribute("aria-pressed", String(size === sizeButton));
    });
    selectedSizes.set(Number(sizeButton.dataset.productId), sizeButton.dataset.size);
    return;
  }
  if (swatchButton) {
    const productCard = swatchButton.closest(".product-card");
    productCard.querySelectorAll(".swatch").forEach((swatch) => {
      swatch.setAttribute("aria-pressed", String(swatch === swatchButton));
    });
    selectedColors.set(Number(swatchButton.dataset.productId), swatchButton.dataset.color);
    return;
  }
  if (addButton) {
    const productId = Number(addButton.dataset.addId);
    addToCart(addButton.dataset.addId, selectedColors.get(productId), selectedSizes.get(productId));
  }
  if (favoriteButton) {
    const id = Number(favoriteButton.dataset.favoriteId);
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    const isFavorite = favorites.has(id);
    if (wishlistOnly) renderProducts();
    else {
      favoriteButton.classList.toggle("is-favorite", isFavorite);
      favoriteButton.setAttribute("aria-pressed", String(isFavorite));
    }
    showToast(isFavorite ? "Đã thêm vào danh sách yêu thích" : "Đã bỏ khỏi danh sách yêu thích");
  }
});

cartItems.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity-id]");
  const removeButton = event.target.closest("[data-remove-id]");
  if (quantityButton) {
    const item = cart.find((entry) => entry.id === Number(quantityButton.dataset.quantityId) && entry.selectedColor === quantityButton.dataset.quantityColor && entry.selectedSize === quantityButton.dataset.quantitySize);
    if (!item) return;
    item.quantity += Number(quantityButton.dataset.change);
    if (item.quantity <= 0) cart = cart.filter((entry) => entry.id !== item.id || entry.selectedColor !== item.selectedColor || entry.selectedSize !== item.selectedSize);
    updateCart();
  }
  if (removeButton) {
    cart = cart.filter((entry) => entry.id !== Number(removeButton.dataset.removeId) || entry.selectedColor !== removeButton.dataset.removeColor || entry.selectedSize !== removeButton.dataset.removeSize);
    updateCart();
  }
});

document.querySelectorAll(".filter-chip").forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;
    wishlistOnly = false;
    document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("is-active", chip === button));
    renderProducts();
  });
});

document.querySelector("#sort-products").addEventListener("change", (event) => {
  activeSort = event.currentTarget.value;
  renderProducts();
});

document.querySelectorAll(".gender-filter-chip").forEach((button) => {
  button.addEventListener("click", () => {
    activeGender = button.dataset.genderFilter;
    wishlistOnly = false;
    document.querySelectorAll(".gender-filter-chip").forEach((chip) => chip.classList.toggle("is-active", chip === button));
    renderProducts();
  });
});

document.querySelectorAll(".category-card").forEach((button) => {
  button.addEventListener("click", () => {
    activeGender = button.dataset.gender || "Tất cả";
    activeCategory = button.dataset.category || "Tất cả";
    wishlistOnly = false;
    searchTerm = "";
    searchInput.value = "";
    document.querySelectorAll(".gender-filter-chip").forEach((chip) => chip.classList.toggle("is-active", chip.dataset.genderFilter === activeGender));
    document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("is-active", chip.dataset.filter === activeCategory));
    renderProducts();
    document.querySelector("#san-pham").scrollIntoView({ behavior: "smooth" });
  });
});

searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value.trim();
  wishlistOnly = false;
  renderProducts();
});

document.querySelector(".search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#san-pham").scrollIntoView({ behavior: "smooth" });
});

document.querySelector(".clear-search").addEventListener("click", () => {
  searchTerm = "";
  activeCategory = "Tất cả";
  activeGender = "Tất cả";
  wishlistOnly = false;
  searchInput.value = "";
  document.querySelectorAll(".gender-filter-chip").forEach((chip) => chip.classList.toggle("is-active", chip.dataset.genderFilter === "Tất cả"));
  document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("is-active", chip.dataset.filter === "Tất cả"));
  renderProducts();
});

document.querySelector(".wishlist-shortcut").addEventListener("click", () => {
  wishlistOnly = true;
  activeCategory = "Tất cả";
  activeGender = "Tất cả";
  document.querySelectorAll(".gender-filter-chip").forEach((chip) => chip.classList.toggle("is-active", chip.dataset.genderFilter === "Tất cả"));
  document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("is-active", chip.dataset.filter === "Tất cả"));
  renderProducts();
  document.querySelector("#san-pham").scrollIntoView({ behavior: "smooth" });
});

cartToggle.addEventListener("click", () => setCartOpen(true));
document.querySelector(".close-cart").addEventListener("click", () => setCartOpen(false));
document.querySelector(".continue-shopping").addEventListener("click", () => setCartOpen(false));
overlay.addEventListener("click", () => setCartOpen(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer.classList.contains("is-open")) setCartOpen(false);
  if (event.key === "Escape" && document.querySelector(".main-nav").classList.contains("is-open")) {
    document.querySelector(".main-nav").classList.remove("is-open");
    document.querySelector(".mobile-menu-button").setAttribute("aria-expanded", "false");
  }
});

document.querySelector(".mobile-menu-button").addEventListener("click", (event) => {
  const menu = document.querySelector(".main-nav");
  const isOpen = menu.classList.toggle("is-open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".main-nav a").forEach((link) => link.addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("is-open");
  document.querySelector(".mobile-menu-button").setAttribute("aria-expanded", "false");
}));

document.querySelectorAll(".footer-support a[href^='#']").forEach((link) => {
  link.addEventListener("click", () => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target instanceof HTMLDetailsElement) target.open = true;
  });
});

document.querySelector(".newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const emailInput = document.querySelector("#newsletter-email");
  if (!emailInput.checkValidity()) {
    emailInput.reportValidity();
    return;
  }
  showToast("Cảm ơn bạn đã đăng ký nhận thư từ Lá!");
  event.currentTarget.reset();
});

document.querySelector(".checkout-button").addEventListener("click", () => {
  showToast("Cảm ơn bạn! Tính năng thanh toán sẽ sớm được cập nhật.");
});

renderProducts();
updateCategoryCounts();
updateCart();
