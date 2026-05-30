const mainImg = document.getElementById('displayedImg');
const thumbs = document.querySelectorAll('.thumb');
const plusBtn = document.getElementById('plusBtn');
const minusBtn = document.getElementById('minusBtn');
const countValue = document.getElementById('countValue');
const cartBadge = document.getElementById('cartBadge');
const cartBody = document.getElementById('cartBody');

let qty = 0;
let cartItems = 0;


thumbs.forEach(t => {
    t.onclick = () => {
        document.querySelector('.thumb.active').classList.remove('active');
        t.classList.add('active');
        mainImg.src = t.dataset.src;
    }
});


plusBtn.onclick = () => { qty++; countValue.innerText = qty; };
minusBtn.onclick = () => { if(qty > 0) { qty--; countValue.innerText = qty; } };


document.getElementById('addToCartBtn').onclick = () => {
    if(qty > 0) {
        cartItems += qty;
        cartBadge.innerText = cartItems;
        cartBadge.style.display = 'block';
        updateCart();
        qty = 0; countValue.innerText = 0;
    }
};

function updateCart() {
    if(cartItems > 0) {
        cartBody.innerHTML = `
            <div style="display:flex; align-items:center; gap:10px;">
                <img src="images/image-product-1-thumbnail.jpg" width="50" style="border-radius:4px;">
                <div style="font-size:13px;">
                    Fall Limited Edition... <br> $125.00 x ${cartItems} <b>$${125*cartItems}.00</b>
                </div>
                <img src="images/icon-delete.svg" style="cursor:pointer" onclick="clearCart()">
            </div>
            <button style="width:100%; background:hsl(26, 100%, 55%); color:white; border:none; padding:15px; margin-top:15px; border-radius:10px;">Checkout</button>
        `;
    } else {
        cartBody.innerHTML = '<p style="text-align:center; color:gray;">Your cart is empty.</p>';
    }
}

function clearCart() {
    cartItems = 0;
    cartBadge.style.display = 'none';
    updateCart();
}


document.getElementById('cartIconBtn').onclick = () => {
    document.getElementById('cartDropdown').classList.toggle('active');
};