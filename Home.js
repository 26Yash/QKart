// let products = [];

// function FetchData() {
//     fetch('https://dummyjson.com/products')
//         .then((res) => res.json())
//         .then((val) => {
//             console.log(val);

//             products = val.products;
//             console.log(products);

//             localStorage.setItem("products", JSON.stringify(products)); // Store products in localStorage

//             // After storing, display them
//             displayData(products);
//         })
//         .catch((err) => {
//             console.error("Error fetching data:", err);
//         });
// }

// FetchData();

// function displayData(productList) {
//     let output = "";
//     productList.map((v) => {
//         output += `<h1>${v.thumbnail}</h1>`;
//     });

//     document.getElementById("containerbox").innerHTML = output;
// }



// function fetchProduct(products) {
//     console.log(products);
//     let output = "";

//     products.map((v) => {
//         let price = Math.ceil(v.price * 80).toLocaleString("en-IN");
//         let rate = Math.min(5, Math.round(v.rating));
//         output += `
//         <main>
//             <div id="prodImage">
//                 <img src="${v.images[0]}" alt="Product Image" />
//             </div>
//             <p id="prodName">${v.title}</p>
//             <div id="rating">
//                 <span id="rating-box">Rating: ${"⭐".repeat(rate)}</span>
//             </div>
//             <div id="pricebox">
//                 <div id="price">
//                     <strong>Price:</strong>
//                     <span id="cost"><i class="fa-solid fa-indian-rupee-sign"></i>${price}</span>
//                 </div>
//                 <div><button id="view">View More</button></div>
//             </div>
//         </main>
//         `;
//     });

//     document.getElementById("containerbox").innerHTML = output;
// }

let products=[];

function FetchData(){
    fetch("https://dummyjson.com/products").then((res)=>{
        console.log(res);
        
        return res.json();
    }).then((val)=>{
        products=val.products;
        console.log(products)
        localStorage.setItem("products",JSON.stringify(products))
        fetchProduct(products);
    })
}

FetchData();
function fetchProduct(products){
    console.log(products)
    let output="";
    products.map((v)=>{
        let price= Math.ceil(v.price*80)
        let rate= Math.round(v.rating);
        output += `<main>
        <div id="prodImage">
        <img src="${v.images[0]}" alt="Product Image" height="200" width="200"/>
        </div>
        <p id="prodName">${v.title}</p>
        <div id="rating"><span id="rating-box">Rating:${"⭐".repeat(rate)}</div>

        <div id="pricebox">
        <div id="price"><strong>Price:</strong><span id="cost"><i class="fa-solid fa-indian-rupee-sign"></i></strong>
        <div><button id="view" onclick="ViewMore(${v.id})">View More</button></div>
        </div>
        </main>`;
    });
    document.getElementById("containerbox").innerHTML=output;
}

function  ViewMore(productID){
    console.log(productID);

    localStorage.setItem("productID", productID);
    window.location.href = "ViewMore.html"; // Redirect to ProductDetails page
    

}