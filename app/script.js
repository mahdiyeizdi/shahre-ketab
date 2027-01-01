

const overlayEl = document.querySelector(".overlay");
const btnCloseMenuEl = document.querySelector(".close-btn-circle");
const btnOpenMenuEl = document.querySelector(".bar-icon-mobile");
const justMenu = document.querySelector(".mobile-menu");

const showMenu = function () {
  overlayEl.classList.add("open");
};
const closeMenu = function () {
  overlayEl.classList.remove("open");
};
btnOpenMenuEl.addEventListener("click", showMenu);
overlayEl.addEventListener("click", closeMenu);
btnCloseMenuEl.addEventListener("click", closeMenu);

justMenu.addEventListener("click", function (event) {
  event.stopPropagation();
});

// ---------------------- سبد خرید (باز و بسته شدن) ----------------------
const cartOverlayEl = document.querySelector(".cart-overlay");
const cartPanelEl = document.querySelector(".cart-panel");
const btnCloseCartEl = document.querySelector(".cart-close-btn-circle");
const btnOpenCartEls = document.querySelectorAll(".shopping-container");

const showCart = function () {
  cartOverlayEl.classList.add("open");
};
const closeCart = function () {
  cartOverlayEl.classList.remove("open");
};

btnOpenCartEls.forEach(function (btn) {
  btn.addEventListener("click", showCart);
});
cartOverlayEl.addEventListener("click", closeCart);
btnCloseCartEl.addEventListener("click", closeCart);
cartPanelEl.addEventListener("click", function (event) {
  event.stopPropagation();
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") closeCart();
});

// --------------------------------------------------------
// creating json product array

let products = [
  {
    "productId": 1,
    "productName": "خانه قاضی",
    "productImagUrl": "./imgs/products/ghazi.webp",
    "descriptions": "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است",
    "authorName": "نام نویسنده",
    "price": 438000,
    "rating": 5
  }, {
    "productId": 2,
    "productName": "گم خانه",
    "productImagUrl": "./imgs/products/gom.webp",
    "descriptions": "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است",
    "authorName": "نام نویسنده",
    "price": 405000,
    "rating": 4
  }, {
    "productId": 3,
    "productName": "کالیگولا",
    "productImagUrl": "./imgs/products/kaligola.webp",
    "descriptions": "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است",
    "authorName": "نام نویسنده",
    "price": 270000,
    "rating": 4
  }, {
    "productId": 4,
    "productName": "خشم و ناتوانی",
    "productImagUrl": "./imgs/products/khashm.webp",
    "descriptions": "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است",
    "authorName": "نام نویسنده",
    "price": 432000,
    "rating": 3
  }, {
    "productId": 5,
    "productName": "1913",
    "productImagUrl": "./imgs/products/1913.webp",
    "descriptions": "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است",
    "authorName": "نام نویسنده",
    "price": 670000,
    "rating": 4
  }, {
    "productId": 6,
    "productName": "پنج نشانه آشفتگی",
    "productImagUrl": "./imgs/products/panj.webp",
    "descriptions": "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است",
    "authorName": "نام نویسنده",
    "price": 720000,
    "rating": 5
  }, {
    "productId": 7,
    "productName": "داستان ملال انگیز",
    "productImagUrl": "./imgs/products/malal.webp",
    "descriptions": "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است",
    "authorName": "نام نویسنده",
    "price": 380000,
    "rating": 5
  }, {
    "productId": 8,
    "productName": "روباه و شکارچی",
    "productImagUrl": "./imgs/products/robah.webp",
    "descriptions": "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است",
    "authorName": "نام نویسنده",
    "price": 540000,
    "rating": 4
  }, {
    "productId": 9,
    "productName": "نفس تنگی",
    "productImagUrl": "./imgs/products/nafas.webp",
    "descriptions": "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است",
    "authorName": "نام نویسنده",
    "price": 510000,
    "rating": 4
  }, {
    "productId": 10,
    "productName": "کلاه به سر",
    "productImagUrl": "./imgs/products/kolah.webp",
    "descriptions": "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است",
    "authorName": "نام نویسنده",
    "price": 340000,
    "rating": 2
  }, {
    "productId": 11,
    "productName": "هم نوایی در پاییز",
    "productImagUrl": "./imgs/products/ham-navaei.webp",
    "descriptions": "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است",
    "authorName": "نام نویسنده",
    "price": 364000,
    "rating": 5
  }, {
    "productId": 12,
    "productName": "ماچا در دوشنبه",
    "productImagUrl": "./imgs/products/macha.png",
    "descriptions": "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است",
    "authorName": "نام نویسنده",
    "price": 240000,
    "rating": 2
  }, {
    "productId": 13,
    "productName": "آخر دنیا",
    "productImagUrl": "./imgs/products/akhar-donya.webp",
    "descriptions": "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است",
    "authorName": "نام نویسنده",
    "price": 630000,
    "rating": 5
  }, {
    "productId": 14,
    "productName": "شب ها در ویلا",
    "productImagUrl": "./imgs/products/shab.webp",
    "descriptions": "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است",
    "authorName": "نام نویسنده",
    "price": 537000,
    "rating": 5
  }, {
    "productId": 15,
    "productName": "اتوبیوگرافی سرخ",
    "productImagUrl": "./imgs/products/sorkh.webp",
    "descriptions": "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است",
    "authorName": "نام نویسنده",
    "price": 470000,
    "rating": 4
  }, {
    "productId": 16,
    "productName": "زندگی در پیش رو",
    "productImagUrl": "./imgs/products/144343bf5c4a.webp",
    "descriptions": "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است",
    "authorName": "نام نویسنده",
    "price": 250000,
    "rating": 3
  },

];
// --------------------------------------------------------------------------



const CART_KEY = "shoppingCart";

// دریافت اطلاعات سبد خرید
function getCart() {
  const cart = localStorage.getItem(CART_KEY);

  return cart ? JSON.parse(cart) : [];
}

// ذخیره اطلاعات سبد خرید
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}



// --------------------------------------------------------------------------


let bestSelectionProducts = products.slice(0, 8);
let newProducts = products.slice(8, 16);
// -------------------------------------------------------------------
// reading products from json

const renderStars = function (rating, max = 5) {
  let stars = "";
  for (let i = 1; i <= max; i++) {
    stars += `<i class="fa fa-star ${i <= rating ? "checked" : ""}"></i>`;
  }
  return stars;
};
let str1 = "";
for (let i = 0; i < newProducts.length; i++) {
  str1 += `<li class="card-item swiper-slide">
                  <div class="card-main-image-container">
                    <img
                      class="card-image"
                      src=${newProducts[i].productImagUrl}
                      alt="کتاب"
                    />
                  </div>

                  <div class="transparence-layer">
                    <img
                      src="./imgs/transparent-rectangle.png"
                      alt=""
                      class="trancparent-image"
                    />
                  </div>

                  <div class="lower-part">
                    <p class="title">${newProducts[i].productName}</p>
                    <div class="descriptions hidden-xxl hidden-xs">
                    
                     ${newProducts[i].descriptions}       
                    </div>
                    <p class="author-name">${newProducts[i].authorName}</p>

                    <div class="lower">
                      <div class="up">
                        <div class="right">
                          <div class="price">قیمت: ${newProducts[i].price.toLocaleString("en-US")}</div>
                        </div>
                        <div class="left">
                          <div class="stars">
                            ${renderStars(newProducts[i].rating)}
                          </div>
                        </div>
                      </div>

                      <div class="add-to-basket" data-id="${newProducts[i].productId}">افزودن به سبد خرید</div>
                    </div>
                  </div>
                </li>`;


};
document.querySelector('#cardList2').innerHTML = str1;
let str = "";
for (let i = 0; i < bestSelectionProducts.length; i++) {
  str += `<li class="card-item swiper-slide">
                  <div class="card-main-image-container">
                    <img
                      class="card-image"
                      src=${bestSelectionProducts[i].productImagUrl}
                      alt="کتاب"
                    />
                  </div>

                  <div class="transparence-layer">
                    <img
                      src="./imgs/transparent-rectangle.png"
                      alt=""
                      class="trancparent-image"
                    />
                  </div>

                  <div class="lower-part">
                    <p class="title">${bestSelectionProducts[i].productName}</p>
                    <div class="descriptions hidden-xxl hidden-xs">
                    
                     ${bestSelectionProducts[i].descriptions}       
                    </div>
                    <p class="author-name">${bestSelectionProducts[i].authorName}</p>

                    <div class="lower">
                      <div class="up">
                        <div class="right">
                          <div class="price">قیمت: ${bestSelectionProducts[i].price.toLocaleString("en-US")}</div>
                        </div>
                        <div class="left">
                          <div class="stars">
                            ${renderStars(bestSelectionProducts[i].rating)}
                          </div>
                        </div>
                      </div>

                      <div class="add-to-basket" data-id="${bestSelectionProducts[i].productId}">افزودن به سبد خرید</div>
                    </div>
                  </div>
                </li>`;


};
document.querySelector('#cardList1').innerHTML = str;
document.querySelectorAll(".card-wrapper").forEach((wrapper) => {
  new Swiper(wrapper.querySelector(".card-slider"), {
    slidesPerView: 4,
    spaceBetween: 15,
    loop: false,
    centerInsufficientSlides: true,

    pagination: {
      el: wrapper.querySelector(".swiper-pagination"),
      clickable: true,
      dynamicBullets: true,
    },
    navigation: {
      nextEl: wrapper.querySelector(".swiper-button-next"),
      prevEl: wrapper.querySelector(".swiper-button-prev"),
    },
    breakpoints: {
      0: { slidesPerView: 2.1 },
      576: { slidesPerView: 2.1 },
      768: { slidesPerView: 2.8 },
      992: { slidesPerView: 3.1 },
      1000: { slidesPerView: 3.5 },
      1200: { slidesPerView: 4.1 },
    },
  });
});
// ------------------------------------------------------
const TAX = 20000;

const cartListEl = document.querySelector(".basket-product-card-ul");
const cartEmptyEl = document.querySelector(".basket-empty-state");
const cartFooterEl = document.querySelector(".basket-footer");
const cartCountEl = document.querySelector(".total-amount");
const cartTotalPriceEl = document.querySelector(".total-product-prices .price");
const cartTaxEl = document.querySelector(".tax .price");
const cartPayableEl = document.querySelector(".have-to-pay .price");

function formatPrice(amount) {
  return `${amount.toLocaleString("en-US")} تومان`;
}

function createAddToBasketButton(productId) {
  const button = document.createElement("div");
  button.classList.add("add-to-basket");
  button.dataset.id = productId;
  button.textContent = "افزودن به سبد خرید";
  return button;
}

function createCardQtyControl(productId, quantity) {
  const actions = document.createElement("div");
  actions.classList.add("card-basket-actions", "swiper-no-swiping");
  actions.dataset.id = productId;

  const stepper = document.createElement("div");
  stepper.classList.add("card-qty-stepper");

  const decrease = document.createElement("button");
  decrease.type = "button";
  decrease.classList.add("card-qty-btn", "card-qty-decrease");
  decrease.dataset.id = productId;
  decrease.setAttribute("aria-label", "کم کردن تعداد");
  const minus = document.createElement("img");
  minus.src = "./imgs/minus.svg";
  minus.alt = "";
  decrease.appendChild(minus);

  const amount = document.createElement("span");
  amount.classList.add("card-qty-amount");
  amount.textContent = quantity;

  const increase = document.createElement("button");
  increase.type = "button";
  increase.classList.add("card-qty-btn", "card-qty-increase");
  increase.dataset.id = productId;
  increase.setAttribute("aria-label", "زیاد کردن تعداد");
  const plus = document.createElement("img");
  plus.src = "./imgs/plus.svg";
  plus.alt = "";
  increase.appendChild(plus);

  stepper.appendChild(decrease);
  stepper.appendChild(amount);
  stepper.appendChild(increase);

  const openCart = document.createElement("button");
  openCart.type = "button";
  openCart.classList.add("card-open-cart");
  openCart.setAttribute("aria-label", "سبد خرید");
  const basketIcon = document.createElement("i");
  basketIcon.classList.add("fa", "fa-shopping-basket");
  basketIcon.setAttribute("aria-hidden", "true");
  openCart.appendChild(basketIcon);

  actions.appendChild(stepper);
  actions.appendChild(openCart);
  return actions;
}

function syncProductCards() {
  const quantities = new Map();
  getCart().forEach(function (item) {
    quantities.set(item.productId, item.quantity);
  });

  document.querySelectorAll(".add-to-basket").forEach(function (button) {
    const productId = Number(button.dataset.id);
    const quantity = quantities.get(productId);
    if (!quantity) return;
    button.replaceWith(createCardQtyControl(productId, quantity));
  });

  document.querySelectorAll(".card-basket-actions").forEach(function (actions) {
    const productId = Number(actions.dataset.id);
    const quantity = quantities.get(productId);
    if (!quantity) {
      actions.replaceWith(createAddToBasketButton(productId));
      return;
    }
    actions.querySelector(".card-qty-amount").textContent = quantity;
  });
}

function addToBasket(productId) {
  const cart = getCart();
  const item = cart.find(function (entry) {
    return entry.productId === productId;
  });

  if (item) {
    item.quantity += 1;
  } else {
    cart.push({ productId: productId, quantity: 1 });
  }

  saveCart(cart);
  renderCart();
}

function changeQuantity(productId, amount) {
  let cart = getCart();
  const item = cart.find(function (entry) {
    return entry.productId === productId;
  });
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(function (entry) {
      return entry.productId !== productId;
    });
  }

  saveCart(cart);
  renderCart();
}

function createCartItem(product, quantity) {
  const li = document.createElement("li");
  li.classList.add("basket-product-card-item");

  const right = document.createElement("div");
  right.classList.add("basket-product-card-item-right");

  const image = document.createElement("img");
  image.classList.add("basket-product-image");
  image.src = product.productImagUrl;
  image.alt = product.productName;
  right.appendChild(image);

  const left = document.createElement("div");
  left.classList.add("basket-product-card-item-left");

  const titleAndAuthor = document.createElement("div");
  titleAndAuthor.classList.add("title-and-author");

  const title = document.createElement("p");
  title.classList.add("basket-product-title");
  title.textContent = product.productName;

  const author = document.createElement("p");
  author.classList.add("basket-product-author");
  author.textContent = product.authorName;

  titleAndAuthor.appendChild(title);
  titleAndAuthor.appendChild(author);

  const priceAndQuantity = document.createElement("div");
  priceAndQuantity.classList.add("price-and-quantity");

  const price = document.createElement("p");
  price.classList.add("basket-product-price");
  price.textContent = formatPrice(product.price * quantity);

  const controler = document.createElement("div");
  controler.classList.add("product-quantity-controler");

  const increase = document.createElement("div");
  increase.classList.add("increase");
  increase.dataset.id = product.productId;
  const plus = document.createElement("img");
  plus.classList.add("plus");
  plus.src = "./imgs/plus.svg";
  plus.alt = "+";
  increase.appendChild(plus);

  const amount = document.createElement("div");
  amount.classList.add("amount");
  amount.textContent = quantity;

  const decrease = document.createElement("div");
  decrease.classList.add("decrease");
  decrease.dataset.id = product.productId;
  const minus = document.createElement("img");
  minus.classList.add("minus");
  minus.src = "./imgs/minus.svg";
  minus.alt = "-";
  decrease.appendChild(minus);

  controler.appendChild(increase);
  controler.appendChild(amount);
  controler.appendChild(decrease);

  priceAndQuantity.appendChild(price);
  priceAndQuantity.appendChild(controler);
  left.appendChild(titleAndAuthor);
  left.appendChild(priceAndQuantity);

  li.appendChild(right);
  li.appendChild(left);

  return li;
}

function renderCart() {
  const cart = getCart();
  cartListEl.replaceChildren();

  let totalCount = 0;
  let totalPrice = 0;

  cart.forEach(function (item) {
    const product = products.find(function (entry) {
      return entry.productId === item.productId;
    });
    if (!product) return;

    totalCount += item.quantity;
    totalPrice += product.price * item.quantity;
    cartListEl.appendChild(createCartItem(product, item.quantity));
  });

  const isEmpty = totalCount === 0;
  cartEmptyEl.classList.toggle("hidden-display", !isEmpty);
  cartListEl.classList.toggle("hidden-display", isEmpty);
  cartFooterEl.classList.toggle("hidden-display", isEmpty);

  cartCountEl.textContent = `${totalCount} کالا`;

  if (!isEmpty) {
    cartTaxEl.textContent = formatPrice(TAX);
    cartTotalPriceEl.textContent = formatPrice(totalPrice);
    cartPayableEl.textContent = formatPrice(totalPrice + TAX);
  }

  syncProductCards();
}


document.addEventListener("click", function (event) {
  const addBtn = event.target.closest(".add-to-basket");
  const increaseBtn = event.target.closest(".increase");
  const decreaseBtn = event.target.closest(".decrease");
  const cardIncreaseBtn = event.target.closest(".card-qty-increase");
  const cardDecreaseBtn = event.target.closest(".card-qty-decrease");
  const openCartBtn = event.target.closest(".card-open-cart");

  if (addBtn) addToBasket(Number(addBtn.dataset.id));
  if (increaseBtn) changeQuantity(Number(increaseBtn.dataset.id), 1);
  if (decreaseBtn) changeQuantity(Number(decreaseBtn.dataset.id), -1);
  if (cardIncreaseBtn) changeQuantity(Number(cardIncreaseBtn.dataset.id), 1);
  if (cardDecreaseBtn) changeQuantity(Number(cardDecreaseBtn.dataset.id), -1);
  if (openCartBtn) showCart();
}, true);

renderCart();

