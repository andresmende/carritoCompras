// Usamos require dinámico dentro del test para evitar problemas de estado
describe('Pruebas del Carrito de Compras', () => {
    let app;

    beforeEach(() => {
        // 1. Limpiamos la caché de Jest para recargar scripts.js cada vez
        jest.resetModules();
        
        // 2. Preparamos el HTML
        document.body.innerHTML = `
            <span id="cart-count">0</span>
            <div id="subtotal">Subtotal: $0</div>
            <div id="iva">Iva: $0</div>
            <div id="total">Total: $0</div>
            <ul id="cart-items"></ul>
            <button id="close-boton"></button>
            <button id="checkout"></button>
            <div id="purchase-modal" style="display:none"></div>
            <div id="cart-modal" style="display:none"></div>
        `;
        
        localStorage.clear();
        // 3. Importamos el script después de definir el HTML
        app = require('./scripts');
        app.setCart([]); 
    });

    test('updateTotal y updateCartCount funcionan correctamente', () => {
        app.setCart([{ id: "1", name: "PC", precio: 1000, cantidad: 2 }]);
        app.updateTotal();
        app.updateCartCount();
        
        const subtotalHTML = document.getElementById("subtotal").textContent;
        expect(subtotalHTML).toMatch(/2.000|2,000/);
        expect(document.getElementById("cart-count").textContent).toBe("2");
    });

    test('eliminarDelCarrito debe filtrar y actualizar todo', () => {
        app.setCart([
            { id: "1", name: "PC", precio: 100, cantidad: 1 },
            { id: "2", name: "Mouse", precio: 50, cantidad: 1 }
        ]);

        window.eliminarDelCarrito("1");
        app.updateTotal();

        const subtotal = document.getElementById("subtotal").textContent;
        expect(subtotal).toContain("50");
    });

    test('Simular finalizar compra vacía el carrito y muestra modal', () => {
        app.setCart([{ id: "1", name: "PC", precio: 100, cantidad: 1 }]);
        
        const checkoutBtn = document.getElementById("checkout");
        // Disparamos el clic
        checkoutBtn.click();

        // Verificamos que el carrito se vació internamente
        app.updateCartCount();
        expect(document.getElementById("cart-count").textContent).toBe("0");
        
        // Verificamos que el modal cambió a flex
        const purchaseModal = document.getElementById("purchase-modal");
        expect(purchaseModal.style.display).toBe("flex");
    });
});