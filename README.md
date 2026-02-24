# 🛒 Carrito de Compras Tecnológicas

Este proyecto es una simulación de un carrito de compras desarrollado con **JavaScript Vanilla**,
aplicando principios de **Programación Funcional** y validado mediante **pruebas unitarias con Jest**.
Es una aplicación práctica de lógica web para gestionar productos y totales de forma dinámica.

---

## 🚀 Guía de Uso Rápido

### **Ejecución del Proyecto**
1. Abre el archivo `index.html` utilizando la extensión **Live Server** en Visual Studio Code para visualizar los cambios en tiempo real.

### **Ejecución de Pruebas**
Para asegurar que el sistema funciona correctamente sin errores lógicos:
1. **Instalar dependencias:** `npm install`
2. **Correr los tests:** `npm test`

### **Reporte de Cobertura**
1. **Generar reporte:** `npm test -- --coverage`
2. **Ver visualmente:** Abre el archivo `coverage/lcov-report/index.html` en tu navegador para ver el detalle de las líneas probadas.

---

## 🧪 Pruebas y Cobertura (Testing)

Este proyecto utiliza **Jest** como framework de pruebas y **jsdom** para la simulación del entorno del navegador.

### **¿Qué es JSDOM?**
Es una biblioteca que implementa los estándares de la web (HTML, DOM, etc.) en Node.js.
Permite ejecutar pruebas que interactúan con elementos como botones o textos sin necesidad de abrir un navegador real.

**Prueba de ejemplo:**
```javascript
/** @jest-environment jsdom */
test('Debe actualizar el texto del total en el DOM', () => {
    document.body.innerHTML = '<div id="total-precio">0</div>';
    const el = document.getElementById('total-precio');
    el.textContent = '1500';
    expect(el.textContent).toBe('1500');
});

Métrica,Porcentaje,Estado
Statements (Sentencias),69.23%,⚠️ En progreso
Branches (Ramas),47.36%,⚠️ Por mejorar
Functions (Funciones),65.00%,⚠️ En progreso
Lines (Líneas),69.62%,⚠️ En progreso

📝 Reflexión

Aprendí que incluso en un proyecto que parece sencillo, existen caminos "ocultos"
que pueden fallar si no se validan correctamente con pruebas automáticas.

Esta experiencia me enseñó que el testing no es solo un paso extra,
sino la mejor forma de garantizar que mi código sea de calidad y esté libre de errores antes de entregarlo.
