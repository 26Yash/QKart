document.addEventListener("DOMContentLoaded",()=>{
    displaycart()
})


function displaycart(){
    let cartContnt=document.getElementById("content")
    let totalprice=document.getElementById("price")
    let cart=JSON.parse(localStorage.getItem("cart")) ||[]

    cartContnt.innerHTML=""
    let totalBill=0;

    if(cart.length==0){
        cartContnt.innerHTML="<p>cart is empty</p>"
        totalprice.innerHTML=""
    }

    cart.map((Product,i)=>{
        totalBill  += Product.price*80;


        let elem=document.createElement("div")
        elem.setAttribute("class","product-info")
        elem.innerHTML=`<h1>${Product.title}</h1>
       
        <img src="${Product.images[0]}" alt="Product Image" height="500" width="500" />
        <button id="remove" onclick="remove(${i})">Remove</button>
        `

        cartContnt.append(elem)

    }
    )
    totalprice.innerHTML=`<h1>${totalBill}</h1>`

}

function remove(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1); // Remove the product at the specified index
    localStorage.setItem("cart", JSON.stringify(cart)); // Update the cart in localStorage
    displaycart(); // Refresh the cart display
}