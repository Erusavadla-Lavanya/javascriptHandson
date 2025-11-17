const store = [
    {
        id: 101, name: "T-shirt", stock: 150, price: 20.00, category: "Apparel"
    },
   { id: 102, name: "Notebook", stock: 25, price: 5.50, category: "Supplies" },
    { id: 103, name: "Headphones", stock: 10, price: 75.00, category: "Electronics" },
    { id: 104, name: "book Set", stock: 80, price: 10.00, category: "Supplies" },
    { id: 105, name: "phone", stock: 40, price: 15.00, category: "Electronics" },
 { id: 104, name: "Pen Set", stock: 80, price: 10.00, category: "Supplies" },
    { id: 105, name: "Keyboard", stock: 40, price: 15.00, category: "Electronics" },

];

const productsContainer = document.getElementById('products-container');

function products(productsArray) {
    if (productsArray.length === 0) {
        productsContainer.innerHTML = "<p> No products</p>";
    }
    productsArray.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        const stockStatus = product.stock < 50 ? 'Low Stock' : 'In Stock';

        card.innerHTML = `
            < h3 >$ { product.name }(ID: ${ product.id })</h3 >
            <p><strong>Category:</strong> ${product.category}</p>
         <p><strong>price:</strong> ${product.price.toFixed(2)}</p>
         <p><strong>Stock:</strong> ${product.stock} - ${stockStatus}</p>

        `
        productsContainer.appendChild(card);
    });
}
products(store);