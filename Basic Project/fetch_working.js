async function getProducts() {
    try{
        const response = await fetch('https://dummyjson.com/products?utm_source=chatgpt.com');
        const data = await response.json();

        for(let i=0;i<data.products.length;i++){
            console.log(data.products[i].title, '-' ,data.products[i].price);
        }
    }catch(error){
        console.log("Error");
    }

}

getProducts();