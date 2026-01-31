document.addEventListener('DOMContentLoaded', function () {
    const productsContainer = document.getElementById('new'); // Default to new tab content
    // Actually we have tabs: #new, #refurbished, #rental
    // Each has a .row inside.

    // Function to fetch products
    function fetchProducts(category) {
        console.log(`Fetching ${category} products...`);
        const tabPane = document.getElementById(category);
        if (!tabPane) return;

        const row = tabPane.querySelector('.row');
        if (!row) return;

        // Show loading state
        row.innerHTML = '<div class="col-12 text-center"><p>Loading products...</p></div>';

        fetch(`http://localhost:5001/api/products?category=${category}`)
            .then(response => response.json())
            .then(data => {
                renderProducts(data, row);
            })
            .catch(error => {
                console.error('Error fetching products:', error);
                row.innerHTML = '<div class="col-12 text-center"><p class="text-danger">Error loading products. Please try again later.</p></div>';
            });
    }

    // Function to render products
    function renderProducts(products, container) {
        container.innerHTML = '';

        if (products.length === 0) {
            container.innerHTML = '<div class="col-12 text-center"><p>No products found in this category.</p></div>';
            return;
        }

        products.forEach((product, index) => {
            const col = document.createElement('div');
            col.className = 'col-md-4 mb-4';

            // Calculate discount if applicable
            let discountBadge = '';
            let priceDisplay = `₹${product.price}`;

            // Use image from product or placeholder
            const imageUrl = product.image || 'https://via.placeholder.com/300x200?text=No+Image';

            col.innerHTML = `
                <div class="card product-card h-100">
                    <div class="product-img-container">
                        <img src="${imageUrl}" alt="${product.name}">
                    </div>
                    <div class="card-body d-flex flex-column">
                        <h5 class="product-title">${product.name}</h5>
                        <div class="d-flex align-items-center mb-2">
                            <span class="product-rating me-2">${product.rating || 0} ★</span>
                            <span class="text-muted">(${product.numReviews || 0})</span>
                        </div>
                        <div class="mb-2">
                            <span class="product-price me-2">${priceDisplay}</span>
                        </div>
                        <div class="mt-auto d-grid gap-2">
                            <button class="btn btn-warning btn-cart">Add to Cart</button>
                            <button class="btn btn-danger btn-buy" onclick="window.location.href='product-details?id=${product._id}'">Buy Now</button>
                        </div>
                    </div>
                </div>
            `;
            container.appendChild(col);
        });

        // Add event listeners to new buttons
        const cartButtons = container.querySelectorAll('.btn-cart');
        cartButtons.forEach(btn => {
            btn.addEventListener('click', function () {
                alert('Product added to cart!');
            });
        });
    }

    // Initial fetch for the active tab (New Devices)
    fetchProducts('new');

    // Fetch products when tab changes
    const tabs = document.querySelectorAll('button[data-bs-toggle="tab"]');
    tabs.forEach(tab => {
        tab.addEventListener('shown.bs.tab', function (event) {
            const category = event.target.id.split('-')[0]; // new-tab -> new
            fetchProducts(category);
        });
    });
});