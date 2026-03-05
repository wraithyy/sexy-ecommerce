/* ========== State ========== */
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('luxe-cart')) || []
  } catch {
    return []
  }
}

function saveCart(cart) {
  localStorage.setItem('luxe-cart', JSON.stringify(cart))
}

let cart = loadCart()
let modalQuantity = 1

/* ========== DOM References ========== */
const $ = (sel) => document.querySelector(sel)
const $$ = (sel) => document.querySelectorAll(sel)

const els = {
  categoriesGrid: $('#categories-grid'),
  productsGrid: $('#products-grid'),
  noResults: $('#no-results'),
  filterCategory: $('#filter-category'),
  filterPrice: $('#filter-price'),
  filterSort: $('#filter-sort'),
  cartToggle: $('#cart-toggle'),
  cartSidebar: $('#cart-sidebar'),
  cartOverlay: $('#cart-overlay'),
  cartClose: $('#cart-close'),
  cartItems: $('#cart-items'),
  cartCount: $('#cart-count'),
  cartTotal: $('#cart-total-value'),
  cartFooter: $('#cart-footer'),
  checkoutBtn: $('#checkout-btn'),
  productModal: $('#product-modal'),
  modalClose: $('#modal-close'),
  modalImg: $('#modal-img'),
  modalTitle: $('#modal-title'),
  modalCategory: $('#modal-category'),
  modalPrice: $('#modal-price'),
  modalRating: $('#modal-rating'),
  modalDescription: $('#modal-description'),
  modalAddCart: $('#modal-add-cart'),
  qtyMinus: $('#qty-minus'),
  qtyPlus: $('#qty-plus'),
  qtyValue: $('#qty-value'),
  checkoutModal: $('#checkout-modal'),
  checkoutClose: $('#checkout-close'),
  checkoutForm: $('#checkout-form'),
  checkoutItems: $('#checkout-items'),
  checkoutTotal: $('#checkout-total-value'),
  checkoutSuccess: $('#checkout-success'),
  successClose: $('#success-close'),
  navbar: $('#navbar'),
}

/* ========== Helpers ========== */
function formatPrice(n) {
  return '$' + n.toFixed(2)
}

function renderStars(rating) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5 ? 1 : 0
  const empty = 5 - full - half
  return '<span class="star">' + '\u2605'.repeat(full) + '</span>' +
    (half ? '<span class="star">\u2606</span>' : '') +
    '<span style="color:var(--text-dim)">' + '\u2606'.repeat(empty) + '</span>'
}

function getCategoryName(id) {
  const cat = CATEGORIES.find((c) => c.id === id)
  return cat ? cat.name : id
}

/* ========== Render Categories ========== */
function renderCategories() {
  els.categoriesGrid.innerHTML = CATEGORIES.map((cat) => `
    <div class="category-card" data-category="${cat.id}">
      <div class="category-icon">${cat.icon}</div>
      <div class="category-name">${cat.name}</div>
    </div>
  `).join('')

  els.categoriesGrid.querySelectorAll('.category-card').forEach((card) => {
    card.addEventListener('click', () => {
      els.filterCategory.value = card.dataset.category
      els.filterCategory.dispatchEvent(new Event('change'))
      document.getElementById('products').scrollIntoView({ behavior: 'smooth' })
    })
  })
}

/* ========== Render Category Filter Options ========== */
function renderCategoryOptions() {
  const options = CATEGORIES.map((c) =>
    `<option value="${c.id}">${c.name}</option>`
  ).join('')
  els.filterCategory.innerHTML = '<option value="all">All Categories</option>' + options
}

/* ========== Get Filtered Products ========== */
function getFilteredProducts() {
  const category = els.filterCategory.value
  const price = els.filterPrice.value
  const sort = els.filterSort.value

  let filtered = [...PRODUCTS]

  if (category !== 'all') {
    filtered = filtered.filter((p) => p.category === category)
  }

  if (price !== 'all') {
    if (price === '200+') {
      filtered = filtered.filter((p) => p.price >= 200)
    } else {
      const [min, max] = price.split('-').map(Number)
      filtered = filtered.filter((p) => p.price >= min && p.price <= max)
    }
  }

  switch (sort) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price)
      break
    case 'name':
      filtered.sort((a, b) => a.name.localeCompare(b.name))
      break
  }

  return filtered
}

/* ========== Render Products ========== */
function renderProducts() {
  const products = getFilteredProducts()

  if (products.length === 0) {
    els.productsGrid.innerHTML = ''
    els.noResults.style.display = 'block'
    return
  }

  els.noResults.style.display = 'none'
  els.productsGrid.innerHTML = products.map((p) => `
    <div class="product-card" data-id="${p.id}">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      </div>
      <div class="product-info">
        <div class="product-category">${getCategoryName(p.category)}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-bottom">
          <span class="product-price">${formatPrice(p.price)}</span>
          <span class="product-rating">${renderStars(p.rating)} ${p.rating}</span>
        </div>
      </div>
    </div>
  `).join('')

  els.productsGrid.querySelectorAll('.product-card').forEach((card) => {
    card.addEventListener('click', () => {
      const product = PRODUCTS.find((p) => p.id === Number(card.dataset.id))
      if (product) openProductModal(product)
    })
  })
}

/* ========== Product Modal ========== */
let currentProduct = null

function openProductModal(product) {
  currentProduct = product
  modalQuantity = 1
  els.qtyValue.textContent = '1'
  els.modalImg.src = product.image
  els.modalImg.alt = product.name
  els.modalTitle.textContent = product.name
  els.modalCategory.textContent = getCategoryName(product.category)
  els.modalPrice.textContent = formatPrice(product.price)
  els.modalRating.innerHTML = renderStars(product.rating) +
    ` <span>${product.rating} (${product.reviews} reviews)</span>`
  els.modalDescription.textContent = product.description
  els.productModal.classList.add('active')
  document.body.style.overflow = 'hidden'
}

function closeProductModal() {
  els.productModal.classList.remove('active')
  document.body.style.overflow = ''
  currentProduct = null
}

els.modalClose.addEventListener('click', closeProductModal)
els.productModal.addEventListener('click', (e) => {
  if (e.target === els.productModal) closeProductModal()
})

els.qtyMinus.addEventListener('click', () => {
  if (modalQuantity > 1) {
    modalQuantity--
    els.qtyValue.textContent = modalQuantity
  }
})

els.qtyPlus.addEventListener('click', () => {
  if (modalQuantity < 99) {
    modalQuantity++
    els.qtyValue.textContent = modalQuantity
  }
})

els.modalAddCart.addEventListener('click', () => {
  if (!currentProduct) return
  addToCart(currentProduct.id, modalQuantity)
  closeProductModal()
  openCart()
})

/* ========== Cart ========== */
function addToCart(productId, quantity) {
  const existing = cart.find((item) => item.id === productId)
  if (existing) {
    cart = cart.map((item) =>
      item.id === productId
        ? { ...item, qty: item.qty + quantity }
        : item
    )
  } else {
    cart = [...cart, { id: productId, qty: quantity }]
  }
  saveCart(cart)
  renderCart()
}

function updateCartQty(productId, delta) {
  cart = cart.map((item) =>
    item.id === productId
      ? { ...item, qty: Math.max(0, item.qty + delta) }
      : item
  ).filter((item) => item.qty > 0)
  saveCart(cart)
  renderCart()
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId)
  saveCart(cart)
  renderCart()
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.id)
    return sum + (product ? product.price * item.qty : 0)
  }, 0)
}

function getCartItemCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0)
}

function renderCart() {
  const count = getCartItemCount()
  els.cartCount.textContent = count
  els.cartCount.style.display = count > 0 ? 'flex' : 'none'

  if (cart.length === 0) {
    els.cartItems.innerHTML = '<div class="cart-empty">Your cart is empty</div>'
    els.cartFooter.style.display = 'none'
    return
  }

  els.cartFooter.style.display = 'block'
  els.cartTotal.textContent = formatPrice(getCartTotal())

  els.cartItems.innerHTML = cart.map((item) => {
    const product = PRODUCTS.find((p) => p.id === item.id)
    if (!product) return ''
    return `
      <div class="cart-item">
        <div class="cart-item-img">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="cart-item-details">
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-price">${formatPrice(product.price * item.qty)}</div>
          <div class="cart-item-controls">
            <button data-id="${item.id}" data-action="minus">-</button>
            <span class="cart-item-qty">${item.qty}</span>
            <button data-id="${item.id}" data-action="plus">+</button>
            <button class="remove-btn" data-id="${item.id}" data-action="remove">&times;</button>
          </div>
        </div>
      </div>
    `
  }).join('')

  els.cartItems.querySelectorAll('button[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id)
      const action = btn.dataset.action
      if (action === 'minus') updateCartQty(id, -1)
      else if (action === 'plus') updateCartQty(id, 1)
      else if (action === 'remove') removeFromCart(id)
    })
  })
}

function openCart() {
  els.cartSidebar.classList.add('active')
  els.cartOverlay.classList.add('active')
  document.body.style.overflow = 'hidden'
}

function closeCart() {
  els.cartSidebar.classList.remove('active')
  els.cartOverlay.classList.remove('active')
  document.body.style.overflow = ''
}

els.cartToggle.addEventListener('click', (e) => {
  e.preventDefault()
  openCart()
})
els.cartClose.addEventListener('click', closeCart)
els.cartOverlay.addEventListener('click', closeCart)

/* ========== Checkout ========== */
els.checkoutBtn.addEventListener('click', () => {
  closeCart()
  openCheckout()
})

function openCheckout() {
  els.checkoutForm.style.display = 'block'
  els.checkoutSuccess.style.display = 'none'

  els.checkoutItems.innerHTML = cart.map((item) => {
    const product = PRODUCTS.find((p) => p.id === item.id)
    if (!product) return ''
    return `<div class="checkout-item">
      <span>${product.name} x ${item.qty}</span>
      <span>${formatPrice(product.price * item.qty)}</span>
    </div>`
  }).join('')

  els.checkoutTotal.textContent = formatPrice(getCartTotal())
  els.checkoutModal.classList.add('active')
  document.body.style.overflow = 'hidden'
}

function closeCheckout() {
  els.checkoutModal.classList.remove('active')
  document.body.style.overflow = ''
}

els.checkoutClose.addEventListener('click', closeCheckout)
els.checkoutModal.addEventListener('click', (e) => {
  if (e.target === els.checkoutModal) closeCheckout()
})

els.checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault()
  els.checkoutForm.style.display = 'none'
  els.checkoutSuccess.style.display = 'block'
  cart = []
  saveCart(cart)
  renderCart()
})

els.successClose.addEventListener('click', () => {
  closeCheckout()
})

/* ========== Filters ========== */
els.filterCategory.addEventListener('change', renderProducts)
els.filterPrice.addEventListener('change', renderProducts)
els.filterSort.addEventListener('change', renderProducts)

/* ========== Navbar Scroll ========== */
window.addEventListener('scroll', () => {
  els.navbar.classList.toggle('scrolled', window.scrollY > 50)
})

/* ========== Keyboard ========== */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProductModal()
    closeCart()
    closeCheckout()
  }
})

/* ========== Init ========== */
function init() {
  renderCategories()
  renderCategoryOptions()
  renderProducts()
  renderCart()
}

init()
