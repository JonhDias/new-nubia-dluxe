// ===== CARRINHO DE COMPRAS =====

let cart = [];

// ===== ABRIR / FECHAR CARRINHO =====
function toggleCart() {
  const cartEl = document.getElementById('cart');

  if (!cartEl) return;

  cartEl.classList.toggle('active');
}

// ===== ADICIONAR ITEM =====
function addToCart(name, price) {

  price = Number(price);

  if (isNaN(price)) {
    console.error("Preço inválido:", name, price);
    return;
  }

  cart.push({ name, price });

  saveCart();
  renderCart();

  const cartEl = document.getElementById('cart');

  if (cartEl) {
    cartEl.classList.add('active');
  }

  showToast("✅ Item adicionado ao carrinho");
}
// ===== LIMPAR CARRINHO ===== //
function clearCart() {

  cart = [];

  saveCart();
  renderCart();

  const cartEl = document.getElementById('cart');

  if (cartEl) {
    cartEl.classList.remove('active');
  }
}

// ===== RENDERIZAR ITENS =====
function renderCart() {

  const items = document.getElementById('cart-items');
  const totalEl = document.getElementById('total');

  if (!items || !totalEl) return;

  items.innerHTML = '';

  let total = 0;

  cart.forEach(item => {

    const price = Number(item.price);

    // ignora itens inválidos
    if (isNaN(price)) return;

    total += price;

    items.innerHTML += `
      <p>${item.name} - R$ ${price.toFixed(2)}</p>
    `;
  });

  totalEl.innerText = total.toFixed(2);
}

// ===== SALVAR CARRINHO =====
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// ===== CARREGAR CARRINHO =====
function loadCart() {

  const savedCart = localStorage.getItem('cart');

  if (savedCart) {
    cart = JSON.parse(savedCart);
  }

  renderCart();
}

// ===== FINALIZAR COMPRA =====
function finalizarCompra() {
  window.location.href = 'checkout.html';
}

// ===== TOAST =====
function showToast(message) {

  let toast = document.getElementById("toast");

  if (!toast) {

    toast = document.createElement("div");

    toast.id = "toast";

    document.body.appendChild(toast);
  }

  toast.innerText = message;

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

// ===== FECHAR CARRINHO AO CLICAR FORA =====
document.addEventListener("click", e => {

  const cartEl = document.getElementById("cart");
  const cartBtn = document.querySelector(".cart-btn");

  if (!cartEl || !cartBtn) return;

  if (!cartEl.classList.contains("active")) return;

  if (
    !cartEl.contains(e.target) &&
    !cartBtn.contains(e.target)
  ) {
    cartEl.classList.remove("active");
  }
});

// ===== SLIDE =====
document.addEventListener("DOMContentLoaded", function () {

  let currentSlide = 0;

  const slides = document.querySelectorAll(".slide");

  const banner = document.querySelector(".banner");

  function showSlide(index) {

    slides.forEach(slide => {
      slide.classList.remove("active");
    });

    const activeSlide = slides[index];

    if (!activeSlide) return;

    activeSlide.classList.add("active");

    const imgSrc = activeSlide.getAttribute("src");

    if (banner) {
      banner.style.backgroundImage = `url('${imgSrc}')`;
    }
  }

  // ===== PRÓXIMO SLIDE =====
  window.nextSlide = function () {

    currentSlide++;

    if (currentSlide >= slides.length) {
      currentSlide = 0;
    }

    showSlide(currentSlide);
  };

  // ===== SLIDE ANTERIOR =====
  window.prevSlide = function () {

    currentSlide--;

    if (currentSlide < 0) {
      currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);
  };

  // ===== BOTÃO COMPRAR DO BANNER =====
  window.addBannerItem = function () {

    const activeSlide = document.querySelector(".slide.active");

    if (!activeSlide) return;

    const name = activeSlide.getAttribute("data-name");

    const price = parseFloat(
      activeSlide.getAttribute("data-price")
    );

    addToCart(name, price);
  };

  showSlide(currentSlide);
});

// ===== DEIXAR FUNÇÕES GLOBAIS =====
window.addToCart = addToCart;
window.toggleCart = toggleCart;
window.clearCart = clearCart;
window.finalizarCompra = finalizarCompra;

// ===== INICIAR =====
loadCart();