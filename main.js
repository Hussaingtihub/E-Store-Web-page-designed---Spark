
  
const cartIcon = document.querySelector("#cart-icon");
const cart = document.querySelector(".cart");
const closeCart = document.querySelector(".cart_close");

function start() {
    addevents();
    update();
}

cartIcon.addEventListener('click', () => {
    cart.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cart.classList.remove("active");
});

//check if the document is ready or not when it start. 
if (document.readyState == "loading") {
    document.addEventListener('DOMContentLoaded', start);
}
else {
    start();
}


// ----------------------------- START -----------------------------

function addevents() {
    //Remove items from the cart
    let remove_btn = document.querySelectorAll(".cart_remove");
    remove_btn.forEach(btn => {
        btn.addEventListener("click", remove_Items);
    });

    // Change item quantity
    let item_Quantity = document.querySelectorAll('.cart_quantity');
    item_Quantity.forEach(input => {
        input.addEventListener("change", itemQuantity);
    });

    // add items to the cart
    var addcart = document.querySelectorAll(".add-cart");
    addcart.forEach(btn => {
        btn.addEventListener("click", addItem);
    });

    // Buy
    const btn_buy = document.querySelector(".btn_buy");
    btn_buy.addEventListener("click", buyorder);

}

// ---------------------- UPDATE & RERENDER ----------------------

function update() {
    updatetotal();
}

// --------------- HANDLE EVENTS -------------------

let newitems = [];
// Get the add-to-cart elements
const add_to_cart_elements = document.querySelectorAll('.add-to-cart');

// Add event listener to each add-to-cart element
add_to_cart_elements.forEach(add_to_cart_element => {
  add_to_cart_element.addEventListener('click', () => {
    // Get the product details
    const product_box = add_to_cart_element.parentElement;
    const product_img = product_box.querySelector('.product_img').src;
    const product_title = product_box.querySelector('.product_title').textContent;
    const product_price = product_box.querySelector('.product_price').textContent;

   // Create a cart item element
const cart_item = document.createElement('div');
cart_item.classList.add('cart_item');
cart_item.setAttribute('id', Math.random().toString(36).substring(2, 15));
cart_item.innerHTML = `
  <img src="${product_img}" alt="" class="cart_item_img">
  <div class="cart_item_details">
    <h3 class="cart_item_title">${product_title}</h3>
    <span class="cart_item_price">${product_price}</span>
  </div>
  <button class="remove_item"><i class='bx bx-trash'></i></button>
`;


    // Add the cart item to the cart content
    const cart_content = document.querySelector('.cart_content');
    cart_content.appendChild(cart_item);

    // Update the cart total
    const cart_total = document.querySelector('.total_price');
    const current_total = parseFloat(cart_total.textContent.slice(4));
    const product_price_number = parseFloat(product_price.slice(4));
    const new_total = current_total + product_price_number;
    cart_total.textContent = `AED ${new_total.toFixed(2)}`;
// Add event listener to each trash button
const remove_items = document.querySelectorAll('.remove_item');
remove_items.forEach(remove_item => {
  remove_item.addEventListener('click', () => {
    const cart_item = remove_item.parentElement;
    const cart_total = document.querySelector('.total_price');
    const current_total = parseFloat(cart_total.textContent.slice(4));
    const item_price = parseFloat(cart_item.querySelector('.cart_item_price').textContent.slice(4));
    const new_total = current_total - item_price;
    cart_total.textContent = `AED ${new_total.toFixed(2)}`;
    cart_item.remove();
  });
});

    // Show the cart
    const cart = document.querySelector('.cart');
    cart.classList.add('cart_active');
  });
});

function addItem() {
    var product = this.parentElement;
    var title = product.querySelector(".product_title").innerHTML;
    var price = product.querySelector(".product_price").innerHTML;
    var img = product.querySelector(".product_img").src;

    console.log(title, price, img);

    var newAdd = {
        title,
        price,
        img,
    }

    if (newitems.find(el => el.title == newAdd.title)) {
        alert("This item is already exist");
        return;
    }
    else {
        newitems.push(newAdd);
    }

    // add product
    var elementBoxes = cartComponent(title, price, img);
    var newNode = document.createElement("div");
    newNode.innerHTML = elementBoxes;
    const cartContent = cart.querySelector(".cart_content");
    cartContent.appendChild(newNode);

    update();
}

    

function remove_Items() {
  const cart_item = this.parentElement;

  // Get the cart total
  const cart_total = document.querySelector('.total_price');
  const current_total = parseFloat(cart_total.textContent.slice(4));

  // Get the price of the item being removed
  const item_price = parseFloat(cart_item.querySelector('.cart_item_price').textContent.slice(4));

  // Update the cart total
  const new_total = Math.max(0, current_total - item_price);
  cart_total.textContent = `AED ${new_total.toFixed(2)}`;

  // Remove the event listener for the latest product
  const remove_btns = document.querySelectorAll('.cart_remove');
  remove_btns[remove_btns.length - 1].removeEventListener('click', remove_Items);

  // Remove the cart item from the cart content
  cart_item.remove();

  // Update the newitems array
  newitems = newitems.filter((el) => el.title != cart_item.querySelector('.cart_item_title').textContent);

  update();
}




function buyorder() {
  const content = cart.querySelector(".cart_content");
  const cartItems = content.children;

  if (cartItems.length <= 0) {
    alert("Please make an order first.");
    return;
  }

  content.innerHTML = "";
  newitems = [];
  alert("Your order is placed successfully.");
  update();
}


// ----------------------- UPDATE -----------------------

function updatetotal() {
    var cartBoxes = document.querySelectorAll('.cart_box');
    const totalElement = cart.querySelector('.total_price');
    var total = 0;
    cartBoxes.forEach((cartBox) => {
        var priceElement = cartBox.querySelector('.cart_price');
        var price = parseFloat(priceElement.innerHTML.replace("AED", ""));
        var quantity = cartBox.querySelector('.cart_quantity').value;
        total += price * quantity;
    });
    // to minimize the digits after the decimal point
    total = Math.round(total * 100) / 100;

    totalElement.innerHTML = "AED" + " " + total;
}

//function cartComponent(title, price, img) {
//    return `
//    <div class="cart_box">
//        <img src=${img} alt="" class="cart_img">
//            <div class="detail_box">
//                <div class="cart_product_title">${title}</div>
//                <div class="cart_price">${price}</div>
//                <input type="number" class="cart_quantity" value="1">
//            </div>
//            <!-- REMOVE CART -->
//            <i class='bx bx-trash cart_remove'></i>
//    </div>`
//}