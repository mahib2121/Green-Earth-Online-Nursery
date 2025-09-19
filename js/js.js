
let cart = [];
let total = 0;


const manageSpinner = (isLoading) => {
    const spinner = document.getElementById("spinner");
    if (spinner) {
        if (isLoading) {
            spinner.classList.remove("hidden");
        } else {
            spinner.classList.add("hidden");
        }
    }
};


const loadCategory = () => {
    fetch("https://openapi.programming-hero.com/api/categories")
        .then((res) => res.json())
        .then((data) => {
            displayCategory(data.categories);
        });
};


const displayCategory = (categories) => {
    const categoryContainer = document.getElementById("Categories-container");
    categoryContainer.innerHTML = "";

    categories.forEach((category) => {
        const categoryDiv = document.createElement("div");
        categoryDiv.classList.add("category");
        categoryDiv.innerHTML = `
            <button id="lesson-btn-${category.id}" onclick="loadPlantsByCategory('${category.id}')"
            class="btn w-[200px] hover:bg-green-600 border-none my-1 bg-[#F0FDF480]
            hover:text-white lesson">${category.category_name}</button>
        `;
        categoryContainer.appendChild(categoryDiv);
    });
};



const loadPlantsByCategory = (id) => {
    manageSpinner(true);
    const url = `https://openapi.programming-hero.com/api/category/${id}`;

    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            document.querySelectorAll('.lesson').forEach(btn => {
                btn.classList.remove("bg-green-600", "text-white");
            });

            const clickBtn = document.getElementById(`lesson-btn-${id}`);
            if (clickBtn) {
                clickBtn.classList.add("bg-green-600", "text-white");
            }

            displayPlants(data.plants || []);
        })

        .finally(() => {
            manageSpinner(false);
        });
};



const displayPlants = (plants) => {
    const plantsContainer = document.getElementById("plant-container");
    plantsContainer.innerHTML = "";

    if (!plants || plants.length === 0) {
        plantsContainer.innerHTML = `<p class="text-center text-lg text-gray-500">No plants found.</p>`;
        manageSpinner(false);
        return;
    }

    plants.forEach((plant) => {
        const plantDiv = document.createElement("div");
        plantDiv.innerHTML = `
            <div class="card w-80 bg-base-100 shadow-xl rounded-xl">
                <figure>
                    <img src="${plant.image}" alt="${plant.name}" class="rounded-t-xl w-full h-48 object-cover" />
                </figure>
                <div class="card-body">
                    <h2 onclick="loadSinglePlant('${plant.id}')" class="card-title cursor-pointer">${plant.name}</h2>
                    <p>
                        ${plant.description ? plant.description.slice(0, 100) + "..." : "No description available."}
                    </p>
                    <div class="flex items-center justify-between mt-3">
                        <div class="badge badge-success badge-outline">${plant.category}</div>
                        <span class="text-lg font-bold text-green-700">৳${plant.price}</span>
                    </div>
                    <div class="card-actions mt-4">
                        <button onclick="addToCart('${plant.id}')" class="btn btn-success w-full rounded-full">Add to Cart</button>
                    </div>
                </div>
            </div>
        `;
        plantsContainer.appendChild(plantDiv);
    });
    manageSpinner(false);
};


const loadAllPlants = () => {
    manageSpinner(true);

    fetch("https://openapi.programming-hero.com/api/plants")
        .then((res) => res.json())
        .then((data) => {
            displayPlants(data.plants);
        })

        .finally(() => {
            manageSpinner(false);
        });
};



const displayCart = () => {
    const cartContainer = document.getElementById("cart-container");
    const totalElement = document.getElementById("cart-total-price");


    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = `<p class="text-gray-500 text-sm text-center">Your cart is empty.</p>`;
        totalElement.textContent = "0";
        return;
    }

    total = 0;
    cart.forEach(item => {
        total += item.price;
        const cartItemDiv = document.createElement("div");
        cartItemDiv.classList.add("bg-green-100", "flex", "justify-between", "items-center", "text-sm", "p-2", "rounded-md", "mb-2");
        cartItemDiv.innerHTML = `
            <div>
                <p class="font-semibold">${item.name}</p>
                <p class="text-gray-500">৳${item.price}</p>
            </div>
            <button onclick="removeFromCart('${item.id}')" class="text-red-500 text-xl hover:text-red-700">×</button>
        `;
        cartContainer.appendChild(cartItemDiv);
    });

    totalElement.textContent = total;
};

//  plant to the cart
const addToCart = async (plantId) => {
    try {
        const res = await fetch("https://openapi.programming-hero.com/api/plants");
        const data = await res.json();
        const plants = data.plants;
        const plant = plants.find((p) => String(p.id) === String(plantId));

        if (plant) {
            cart.push(plant);
            displayCart();
            alert(`${plant.name} has been added to the cart.`);
        } else {
            console.error("Plant not found for ID:", plantId);
            alert("Error: Plant not found.");
        }
    } catch (err) {
        console.error("Error adding plant to cart:", err);
    }
};

//  remove a plant from the cart
const removeFromCart = (plantId) => {
    const index = cart.findIndex(item => String(item.id) === String(plantId));
    if (index !== -1) {
        cart.splice(index, 1);
        displayCart();
        alert("Item removed from cart.");
    }
};

//plant detsils 
const loadSinglePlant = (plantId) => {
    console.log(`Loading single plant with ID: ${plantId}`);
    const url = `https://openapi.programming-hero.com/api/plant/${plantId}`;

    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            displayPlantDetails(data.plants);
        })

};


//"Clear Cart" button
document.getElementById("clearHistoryBtn").addEventListener("click", function () {
    cart = [];
    displayCart();
    alert("Cart has been cleared.");
});



loadAllPlants();
loadCategory();