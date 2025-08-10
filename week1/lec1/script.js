function getFood(meal = "pizza") {
    var foodType = new XMLHttpRequest();

    foodType.open(
        "GET",
        `https://forkify-api.herokuapp.com/api/search?q=${meal}`
    );

    foodType.send();

    var productContainer = "";

    foodType.addEventListener("readystatechange", function () {
        if (foodType.readyState == 4) {
            let data = JSON.parse(foodType.response).recipes;

            for (let i = 0; i < data.length; i++) {
                productContainer += `
                    <div class="col-lg-3 col-md-4 col-sm-6 mb-4">
                        <div class="card h-100 border-0 shadow-sm">
                            <div class="ratio ratio-4x3">
                                <img src="${data[i].image_url}" class="card-img-top object-fit-cover">
                            </div>

                            <div class="card-body">
                                <div class="d-flex align-items-center mb-2">
                                    <span class="badge bg-light text-dark me-2">
                                        <i class="fas fa-user-edit me-1"></i>${data[i].publisher}
                                    </span>
                                </div>

                                <h5 class="card-title text-truncate">${data[i].title}</h5>

                                <div class="d-flex justify-content-between mt-3">
                                    <a href="${data[i].source_url}" target="_blank" class="btn btn-sm btn-outline-primary flex-grow-1 me-2">
                                        <i class="fas fa-external-link-alt me-1"></i> View Recipe
                                    </a>
                                    <a target="_blank" class="btn btn-sm btn-outline-secondary save-recipe data-bs-toggle="modal" data-bs-target="#exampleModal"">
                                        <i class="far me-1"></i> View Details
                                    </a>
                                </div>
                            </div>

                            <div class="card-footer bg-transparent border-0 pt-0">
                                <small class="text-muted">
                                    <i class="fas fa-clock me-1"></i> Ready in ${Math.floor(Math.random() * 60)} mins
                                </small>
                            </div>
                        </div>
                    </div>`;
            }
            document.getElementById("myRow").innerHTML = productContainer;
        }
    });
}

getFood();
