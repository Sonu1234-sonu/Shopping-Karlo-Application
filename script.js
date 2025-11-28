async function getProducts() {
  const res = await fetch("https://fakestoreapi.com/products")
  const data = await res.json();

  const products = document.getElementById("products")

  data.forEach(element => {
    const d = document.createElement("div");
    d.innerHTML = `
                    <div class="container bg-light shadow border rounded p-3 mt-3">
                <div class="row">
                  <div class="col-4">
                    <img
                      src=${element.image}
                      alt=""
                      class="w-100 object-fit-contain"
                      height="290px"
                    />
                  </div>
                  <div class="col-8">
                    <h3>${element.title}</h3>
                     <h6> Category:$ ${element.title}</h6>
                    <span>Rating:${element.rating.rate}(${element.rating.count}</span>
                    <h3>${element.title}</h3>
                    <h4>Price: Price :$ ${element.price}</h4>
                    <p>
                     ${element.description}
                    </p>
                    <button class="btn btn-primary">Bay Now</button>
                    <button class="btn btn-outline-success">Add to Card</button>
                  </div>
                </div>
              </div>
        `
    products.appendChild(d);

  });
}
getProducts();