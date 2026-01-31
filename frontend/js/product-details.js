document.addEventListener('DOMContentLoaded', function () {
    // Get product ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    let currentProduct = null;

    // If no product ID is provided, use a default product or redirect
    if (!productId) {
        console.error('No product ID found in URL:', window.location.href);
        alert('No product specified');
        window.location.href = 'catalog.html';
        return;
    }

    // Fetch product details from API
    fetch(`http://localhost:5001/api/products/${productId}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Product not found');
            }
            return response.json();
        })
        .then(product => {
            // Map backend product structure to frontend structure
            currentProduct = {
                id: product._id,
                title: product.name,
                price: product.price,
                // Assume original price is ~20% more for display if not provided
                originalPrice: product.price * 1.2,
                discount: product.category === 'refurbished' ? 'Refurbished Deal' : 'Special Offer',
                rating: product.rating || 0,
                ratingCount: product.numReviews || 0,
                image: product.image || 'https://via.placeholder.com/400x400?text=No+Image',
                description: product.description || 'No description available.'
            };
            loadProductDetails(currentProduct);
        })
        .catch(error => {
            console.error('Error fetching product:', error);
            document.getElementById('product-description').innerHTML = `<div class="alert alert-danger">Error loading product details: ${error.message}</div>`;
        });


    // Set up event listener for Calculate button
    document.getElementById('calculate-btn').addEventListener('click', function () {
        calculateRentToOwn(currentProduct);
    });

    // Set up event listener for Buy Now button
    document.getElementById('buy-now-btn').addEventListener('click', function () {
        const productTitle = document.getElementById('product-title').textContent;
        const price = document.getElementById('buy-price').textContent;

        // In a real application, you would redirect to checkout or process the order
        // For demo purposes, we'll show an alert
        alert(`You are purchasing: ${productTitle}\nPrice: ${price}\nOption: Buy New`);

        // Redirect to a thank you page or checkout page
        // window.location.href = 'checkout.html';
    });

    // Set up event listener for Add to Cart button
    document.getElementById('add-to-cart-btn').addEventListener('click', function () {
        const productTitle = document.getElementById('product-title').textContent;
        const totalPayable = document.getElementById('total-payable').textContent;

        if (document.getElementById('calculation-results').style.display === 'none') {
            alert(`Please calculate your rent-to-own plan first.`);
        } else {
            alert(`${productTitle} has been added to your cart!\nRent-to-Own Plan: ₹${totalPayable}`);
        }
    });
});

// Function to load product details into the page
function loadProductDetails(product) {
    // Set product title
    document.getElementById('product-title').textContent = product.title;

    // Set product image
    document.getElementById('product-image').src = product.image;
    document.getElementById('product-image').alt = product.title;

    // Set product rating
    document.getElementById('rating-value').textContent = product.rating;
    document.getElementById('rating-count').textContent = `(${product.ratingCount.toLocaleString()} ratings)`;

    // Set product prices
    document.getElementById('product-price').textContent = `₹${product.price.toLocaleString()}`;
    document.getElementById('product-original-price').textContent = `₹${product.originalPrice.toLocaleString()}`;
    document.getElementById('product-discount').textContent = product.discount;

    // Set pricing options
    document.getElementById('buy-price').textContent = `₹${product.price.toLocaleString()}`;
    document.getElementById('rent-price').textContent = `₹${product.price.toLocaleString()}`;

    // Set product description
    document.getElementById('product-description').innerHTML = `
        <h4>Product Description</h4>
        <p>${product.description}</p>
    `;

    // Update page title
    document.title = `${product.title} - Homezy`;
}

// Function to calculate rent-to-own details
function calculateRentToOwn(product) {
    const downPaymentPercent = parseFloat(document.getElementById('downPayment').value);
    const durationMonths = parseInt(document.getElementById('duration').value);

    // Calculate down payment amount
    const downPaymentAmount = Math.round(product.price * (downPaymentPercent / 100));

    // Calculate remaining amount
    const remainingAmount = product.price - downPaymentAmount;

    // Set interest rate based on duration (for demo purposes)
    let interestRate = 6.0;
    if (durationMonths <= 6) {
        interestRate = 5.0;
    } else if (durationMonths > 12) {
        interestRate = 7.0;
    }

    // Calculate monthly payment with interest
    const monthlyInterestRate = interestRate / 100 / 12;
    const monthlyPayment = Math.round(
        remainingAmount * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, durationMonths) /
        (Math.pow(1 + monthlyInterestRate, durationMonths) - 1)
    );

    // Calculate total payable
    const totalPayable = downPaymentAmount + (monthlyPayment * durationMonths);

    // Update the UI with calculated values
    document.getElementById('down-payment-percent').textContent = downPaymentPercent;
    document.getElementById('down-payment-amount').textContent = downPaymentAmount.toLocaleString();
    document.getElementById('duration-text').textContent = durationMonths;
    document.getElementById('monthly-payment').textContent = monthlyPayment.toLocaleString();
    document.getElementById('interest-rate').textContent = interestRate.toFixed(1);
    document.getElementById('total-payable').textContent = totalPayable.toLocaleString();

    // Show calculation results
    document.getElementById('calculation-results').style.display = 'block';
}