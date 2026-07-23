let card = document.querySelector("#wrapper");

async function getProducts(API) {
    try {
        let res = await fetch(API);
        let req = await res.json();

        products = req.products;

        renderCard(products);
        filterCard(products);

    } catch (error) {
        console.log(error);
    }
}
getProducts("https://one0-10-backend.onrender.com/api/products");

function renderCard(arr) {
    card.innerHTML = "";

    arr.forEach(e => {
        card.innerHTML += `
        <div class="div">
            <img class="img" src="${e.image}" alt="${e.name}">
            <h2 class="clr">${e.name}</h2>
            <h3>${e.category}</h3>
            <h2><mark>${e.price}</mark></h2>
            <h4>${e.discount}%</h4>
            <p>${e.createdAt}</p>
            <h4>${e.description}</h4>
            <button class="btn">Sotib Olish</button>
        </div>
        `;
    });
}

function filterCard(arr) {
    let input = document.querySelector(".input");

    input.addEventListener("input", () => {
        let inputValue = input.value.toLowerCase().trim();

        let result = arr.filter((e) =>
            e.name.toLowerCase().includes(inputValue)
        );

        renderCard(result);
    });
}

sortA.addEventListener("click", () => {
    let result = [...products].sort((a, b) =>
        a.name.localeCompare(b.name)
    );

    renderCard(result);
});

sortZ.addEventListener("click", () => {
    let result = [...products].sort((a, b) =>
        b.name.localeCompare(a.name)
    );

    renderCard(result);
});