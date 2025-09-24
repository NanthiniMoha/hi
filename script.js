const products = [
  {id: 1, title: "Sleep Well Kit", price: 500, category: "wellness", img: "https://images.unsplash.com/photo-1600180758895-3e89b001f1fc?auto=format&fit=crop&w=500&q=60"},
  {id: 2, title: "Home Farmacy", price: 650, category: "wellness", img: "https://images.unsplash.com/photo-1629203851814-31e1f1f5dd79?auto=format&fit=crop&w=500&q=60"},
  {id: 3, title: "Woolen Scarf", price: 400, category: "clothing", img: "https://images.unsplash.com/photo-1618354693410-7f94a639a6a8?auto=format&fit=crop&w=500&q=60"},
  {id: 4, title: "Beaded Necklace", price: 300, category: "accessories", img: "https://images.unsplash.com/photo-1600185365980-f8d55a75a184?auto=format&fit=crop&w=500&q=60"}
];

let cart = [];

// Display products
const gallery = document.getElementById("product-gallery");
function displayProducts(filter="all") {
  gallery.innerHTML="";
  products.filter(p => filter==="all" || p.category===filter).forEach(product=>{
    const div=document.createElement("div");
    div.className="product";
    div.innerHTML=`
      <img src="${product.img}" alt="${product.title}">
      <h3>${product.title}</h3>
      <p>₹${product.price}</p>
      <button data-id="${product.id}" class="add-cart">Add to Cart</button>
    `;
    gallery.appendChild(div);
  });
}
displayProducts();

// Filter
document.querySelectorAll(".filter-btn").forEach(btn=>{
  btn.addEventListener("click",()=>displayProducts(btn.dataset.category));
});

// Cart logic
function updateCart() {
  document.getElementById("cart-count").textContent=cart.length;
  const cartList=document.getElementById("cart-items");
  cartList.innerHTML="";
  let total=0;
  cart.forEach((item,index)=>{
    total+=item.price;
    const li=document.createElement("li");
    li.textContent=`${item.title} - ₹${item.price}`;
    const removeBtn=document.createElement("button");
    removeBtn.textContent="❌";
    removeBtn.onclick=()=>{cart.splice(index,1); updateCart();};
    li.appendChild(removeBtn);
    cartList.appendChild(li);
  });
  document.getElementById("cart-total").textContent=total;
  document.getElementById("checkout-items").innerHTML=cart.map(c=>`<p>${c.title} - ₹${c.price}</p>`).join("");
  document.getElementById("checkout-total").textContent=total;
}

document.addEventListener("click",e=>{
  if(e.target.classList.contains("add-cart")){
    const product=products.find(p=>p.id==e.target.dataset.id);
    cart.push(product);
    updateCart();
  }
});

// Cart modal
const cartModal=document.getElementById("cart-modal");
document.getElementById("cart-btn").onclick=()=>cartModal.style.display="flex";
document.getElementById("close-cart").onclick=()=>cartModal.style.display="none";
window.onclick=(e)=>{ if(e.target===cartModal) cartModal.style.display="none"; };

// Checkout
document.getElementById("confirm-checkout").onclick=()=>{
  if(cart.length===0) { alert("Cart is empty!"); return; }
  alert("Thank you! Your order has been placed.");
  cart=[]; updateCart();
};

// Reviews
const reviewForm=document.getElementById("review-form");
const reviewList=document.getElementById("review-list");
reviewForm.addEventListener("submit",(e)=>{
  e.preventDefault();
  const name=document.getElementById("reviewer").value;
  const text=document.getElementById("review-text").value;
  const rating=document.getElementById("rating").value;
  const div=document.createElement("div");
  div.className="review";
  div.innerHTML=`<strong>${name}</strong> <span class="stars">${"★".repeat(rating)}${"☆".repeat(5-rating)}</span><p>${text}</p>`;
  reviewList.appendChild(div);
  reviewForm.reset();
  document.getElementById("rating").value=5;
});

// Star rating selection
const stars=document.getElementById("star-rating");
stars.addEventListener("click",(e)=>{
  const x=e.offsetX;
  const width=stars.offsetWidth;
  const rating=Math.ceil((x/width)*5);
  document.getElementById("rating").value=rating;
  stars.textContent="★".repeat(rating)+"☆".repeat(5-rating);
});


