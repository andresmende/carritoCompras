let cart = (typeof global !== 'undefined' && global.cart) ? global.cart : [];

function setCart(newCart) {
    cart = newCart;
}

function actualizarTodo() {
    updateCartCount();
    saveCart();
    updateTotal();
    displayCart();
}

function updateCartCount() {
    const countEl = document.getElementById("cart-count");
    if (countEl) {
        countEl.textContent = cart.reduce((acc, item) => acc + item.cantidad, 0);
    }
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function displayCart() {
    const itemsEl = document.getElementById("cart-items");
    if (!itemsEl) return;
    itemsEl.innerHTML = "";
    cart.forEach((item) => {
        const li = document.createElement("li");
        li.className = "cart-item";
        li.innerHTML = `
            <span>${item.name} (x${item.cantidad})</span>
            <span>$${(item.precio * item.cantidad).toLocaleString()}</span>
            <button onclick="eliminarDelCarrito('${item.id}')" class="btn-remove">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;
        itemsEl.appendChild(li);
    });
}

function updateTotal() {
    const subEl = document.getElementById("subtotal");
    const ivaEl = document.getElementById("iva");
    const totalEl = document.getElementById("total");

    const subtotal = cart.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    const iva = subtotal * 0.15;
    const total = subtotal + iva;

    if (subEl) subEl.textContent = `Subtotal: $${subtotal.toLocaleString()}`;
    if (ivaEl) ivaEl.textContent = `Iva (15%): $${iva.toLocaleString()}`;
    if (totalEl) totalEl.textContent = `Total: $${total.toLocaleString()}`;
}

// --- BLOQUE DE EVENTOS PARA EL NAVEGADOR ---
if (typeof document !== 'undefined') {
    
    // 1. Agregar al carrito
    document.querySelectorAll(".add-to-cart").forEach((button) => {
        button.addEventListener("click", function (event) {
            event.preventDefault();
            const productCard = button.closest(".card-product");
            const productId = button.getAttribute("data-id");
            const productName = productCard.querySelector("h3").textContent;
            const productPrecio = parseFloat(productCard.querySelector(".precio").textContent.replace(/[$.COP ]/g, ""));

            const existe = cart.find(item => item.id === productId);
            if (existe) { existe.cantidad++; } 
            else { cart.push({ id: productId, name: productName, precio: productPrecio, cantidad: 1 }); }
            actualizarTodo();
        });
    });

    // 2. Abrir Modal del Carrito
    const iconCart = document.getElementById("cart-icon");
    if (iconCart) {
        iconCart.addEventListener("click", () => {
            const modal = document.getElementById("cart-modal");
            if (modal) modal.style.display = "flex";
            displayCart();
            updateTotal();
        });
    }

    // 3. Botón Vaciar Todo (X)
    const btnVaciar = document.getElementById("close-boton");
    if (btnVaciar) {
        btnVaciar.addEventListener("click", () => {
            cart = [];
            actualizarTodo();
        });
    }

    // 4. FINALIZAR COMPRA (Abre el modal de agradecimiento)
    const checkoutBtn = document.getElementById("checkout");
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            // Mostramos el modal de compra finalizada
            const purchaseModal = document.getElementById("purchase-modal");
            if (purchaseModal) purchaseModal.style.display = "flex";
            
            // Vaciamos el carrito después de la compra
            cart = [];
            actualizarTodo();

            // Cerramos el modal del carrito
            const cartModal = document.getElementById("cart-modal");
            if (cartModal) cartModal.style.display = "none";
        });
    }

    // 5. CERRAR MODAL DE COMPRA FINALIZADA
    const closePurchaseBtn = document.getElementById("close-purchase");
    if (closePurchaseBtn) {
        closePurchaseBtn.addEventListener("click", () => {
            document.getElementById("purchase-modal").style.display = "none";
        });
    }

    // 6. Cerrar Modal General
    const btnCerrar = document.getElementById("close-cart");
    if (btnCerrar) {
        btnCerrar.addEventListener("click", () => {
            document.getElementById("cart-modal").style.display = "none";
        });
    }
}

// Funciones globales
window.eliminarDelCarrito = (id) => {
    cart = cart.filter(item => item.id !== id);
    actualizarTodo();
};

function loadCart() {
    const saved = localStorage.getItem("cart");
    if (saved) {
        cart = JSON.parse(saved);
        updateCartCount();
        updateTotal();
    }
}
loadCart();

if (typeof module !== 'undefined') {
    module.exports = {
        updateTotal, updateCartCount, saveCart, displayCart, actualizarTodo, setCart, loadCart
    };
}