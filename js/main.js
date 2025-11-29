const recipes = [
  {
    title: "French Onion Soup",
    img: "images/imgi_2_photo-3.jpeg",
    rating: 4.7,
    reviews: 267,
    prepTime: "15 min",
    cookTime: "60 min",
    servings: 4,
    level: "Intermediate",
    cuisine: "Mediterranean",
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated",
    ],
    instruction: [
      "Melt butter in a large pot and caramelize onions for 40 minutes.",
      "Add white wine and deglaze the pot.",
      "Add beef broth, bay leaves, and thyme. Simmer 20 minutes.",
      "Toast baguette slices.",
      "Top soup with bread and cheese, then broil 3-5 minutes.",
      "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot.",
    ],
    chef: [
      "Patience is key - don't rush the onion caramelization",

      "Use good quality beef broth for best flavor",

      "Gruyère can be substituted with Swiss cheese",

      "Watch carefully when broiling to avoid burning",
    ],
    nutrition: {
      calories: 380,
      protein: "18g",
      carbs: "36g",
      fat: "18g",
      fiber: "4g",
      sodium: "980mg",
    },
  },

  {
    title: "Chicken Alfredo Pasta",
    rating: 4.8,
    reviews: 421,
    img: "images/imgi_2_photo-6.jpeg",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: 3,
    level: "Easy",
    cuisine: "Italian",
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, mined",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
    ],
    instruction: [
      "Cook pasta until al dente.",
      "Sauté chicken until golden.",
      "Melt butter, add cream and parmesan to form sauce.",
      "Mix pasta with sauce and chicken.",
      "Serve hot with parsley.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
    ],
    chef: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice",
    ],
    nutrition: {
      calories: 520,
      protein: "32g",
      carbs: "45g",
      fat: "22g",
      fiber: "3g",
      sodium: "640mg",
    },
  },

  {
    title: "Beef Tacos",
    rating: 4.2,
    reviews: 310,
    img: "images/imgi_2_photo-5.jpeg",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: 4,
    level: "Easy",
    cuisine: "Mexican",
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa",
    ],
    instruction: [
      "Brown beef in a skillet.",
      "Add taco seasoning and water; let simmer.",
      "Warm tortillas.",
      "Fill tortillas with beef, lettuce, and cheese.",
      "Serve immediately.",
      "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.",
    ],
    chef: [
      "Drain excess fat from beef for healthier tacos",
      "Warm shells in oven for better texture",
      "Prepare all toppings before cooking beef",
      "Use ground turkey for a lighter option",
    ],
    nutrition: {
      calories: 290,
      protein: "20g",
      carbs: "28g",
      fat: "12g",
      fiber: "2g",
      sodium: "760mg",
    },
  },

  {
    title: "Vegetable Stir Fry",
    rating: 4.6,
    reviews: 189,
    img: "images/imgi_2_photo-9.jpeg",
    prepTime: "15 min",
    cookTime: "10 min",
    servings: 2,
    level: "Easy",
    cuisine: "Asian",
    ingredients: [
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 broccoli head, chopped",
      "2 tablespoons soy sauce",
      "1 tablespoon sesame oil",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach",
    ],
    instruction: [
      "Heat oil in a wok.",
      "Add garlic then vegetables; stir fry 5 minutes.",
      "Add soy sauce and sesame oil.",
      "Cook another 2 minutes.",
      "Serve over rice or noodles.",
      "Serve hot over basmati rice or with naan bread.",
    ],
    chef: [
      "Add vegetables in order of cooking time needed",
      "Adjust curry powder amount to taste",
      "Use full-fat coconut milk for creamier curry",
      "Add protein like tofu or paneer if desired",
    ],
    nutrition: {
      calories: 210,
      protein: "8g",
      carbs: "32g",
      fat: "6g",
      fiber: "5g",
      sodium: "540mg",
    },
  },

  {
    title: "Margherita Pizza",
    rating: 4.9,
    reviews: 502,
    img: "images/imgi_2_photo-8.jpeg",
    prepTime: "25 min",
    cookTime: "15 min",
    servings: 2,
    level: "Intermediate",
    cuisine: "Italian",
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping",
    ],
    instruction: [
      "Spread pizza dough on a tray.",
      "Add tomato sauce evenly.",
      "Place mozzarella slices and basil.",
      "Bake at high heat for 12–15 minutes.",
      "Drizzle olive oil before serving.",
      "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan.",
    ],
    chef: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture",
    ],
    nutrition: {
      calories: 430,
      protein: "19g",
      carbs: "50g",
      fat: "14g",
      fiber: "3g",
      sodium: "720mg",
    },
  },
];

var next;
var prev;
function genrateNumber() {
  if (next !== prev) {
    document.getElementById("row-Data").innerHTML = `
    <div class="row rounded-5 overflow-hidden">
                    <div class="col-12 col-lg-5 ">
                        <div class="cont-img position-relative">
                            <img class="w-100 h-100 object-fit-cover" src="${recipes[next].img}" alt="">
                            <div
                                class="cont-icons  bg-white rounded-4 d-flex justify-content-around align-items-center text-center">
                                <div>
                                    <p><i class="orange fa-solid fa-clock"></i></p>
                                    <p class="paragr">Prep Time</p>
                                    <p class="bold">${recipes[next].prepTime}</p>
                                </div>
                                <div>
                                    <p><i class="red fa-solid fa-fire-burner"></i></p>
                                    <p class="paragr">Cook Time</p>
                                    <p class="bold">${recipes[next].cookTime}</p>
                                </div>
                                <div>
                                    <p><i class="blue fa-solid fa-users"></i></p>
                                    <p class="paragr">Servings</p>
                                    <p class="bold">${recipes[next].servings} people</p>
                                </div>
                            </div>
                            <div class="bill-div rounded-pill">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <span class="bold">${recipes[next].rating}</span>
                                <span class="paragr">(${recipes[next].reviews} reviews)</span>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 col-lg-7 ">
                        <div class="inner px-5 py-4 bg-white">
                            <span class="me-2 mb-2 span-green badge rounded-pill">${recipes[next].level}</span>
                            <span class="span-blue badge rounded-pill ">${recipes[next].cuisine}</span>
                            <div class="d-flex justify-content-between align-item-start ">
                                <div class="title">
                                    <h3>${recipes[next].title}</h3>
                                    <p>Hearty vegetarian curry with coconut milk</p>
                                </div>
                                <div class="book-share">
                                    <div class="book-icon"> <i class=" fa-solid fa-bookmark"></i></div>
                                    <div class="share-icon"><i class="fa-solid fa-share-nodes"></i></div>
                                </div>
                            </div>
                            <div id ='triangle' class="con-triangle ${next==2? 'd-none' :''} d-flex align-items-center">
                                <i class="me-3 bg-red fa-solid fa-triangle-exclamation"></i>
                                <div class="title-triangle">
                                    <p class="pargraf-1">Extended Preparation Time</p>
                                    <p class="pargraf-2">This recipe requires more than 45 minutes to prepare. Plan
                                        accordingly!</p>
                                </div>
                            </div>
                            <div class="nav-tabs my-3 ">
                                <ul class="nav nav-pills mb-3" id="pills-tab" role="tablist">
                                    <li class="nav-item" role="presentation">
                                        <button class="nav-link active" id="pills-home-tab" data-bs-toggle="pill"
                                            data-bs-target="#pills-home" type="button" role="tab"
                                            aria-controls="pills-home" aria-selected="true"><i
                                                class="me-2 fa-solid fa-list-check"></i>Ingredients</button>
                                    </li>
                                    <li class="nav-item" role="presentation">
                                        <button class="nav-link" id="pills-profile-tab" data-bs-toggle="pill"
                                            data-bs-target="#pills-profile" type="button" role="tab"
                                            aria-controls="pills-profile" aria-selected="false"> <i
                                                class="me-2 fa-solid fa-book-open"></i> Instructions </button>
                                    </li>
                                    <li class="nav-item" role="presentation">
                                        <button class="nav-link" id="pills-contact-tab" data-bs-toggle="pill"
                                            data-bs-target="#pills-contact" type="button" role="tab"
                                            aria-controls="pills-contact" aria-selected="false"><i
                                                class="me-2 fa-solid fa-book-open"></i> Nutrition</button>
                                    </li>
                                    <li class="nav-item" role="presentation">
                                        <button class="nav-link" id="pills-Chef-tab" data-bs-toggle="pill"
                                            data-bs-target="#pills-Chef" type="button" role="tab"
                                            aria-controls="pills-Chef" aria-selected="false"><i
                                                class="me-2 fa-solid fa-book-open"></i> Chef's Tips</button>
                                    </li>

                                </ul>
                                <div class=" tab-content" id="pills-tabContent">
                                    <div class="ingredients p-3 my-4  tab-pane fade show active" id="pills-home"
                                        role="tabpanel" aria-labelledby="pills-home-tab" tabindex="0">

                                        <div class="d-flex align-items-center gap-2 py-2 ">
                                            <span class="badge rounded-circle bg-orange">1</span>
                                            <p class="ingred-pargraph">${recipes[next].ingredients[0]}</p>
                                        </div>
                                        <div class="d-flex align-items-center gap-2 py-2 ">
                                            <span class="badge rounded-circle bg-orange">2</span>
                                            <p class="ingred-pargraph">${recipes[next].ingredients[1]}</p>
                                        </div>
                                        <div class="d-flex align-items-center gap-2 py-2 ">
                                            <span class="badge rounded-circle bg-orange">3</span>
                                            <p class="ingred-pargraph">${recipes[next].ingredients[2]}</p>
                                        </div>
                                        <div class="d-flex align-items-center gap-2 py-2 ">
                                            <span class="badge rounded-circle bg-orange">4</span>
                                            <p class="ingred-pargraph">${recipes[next].ingredients[3]}</p>
                                        </div>
                                        <div class="d-flex align-items-center gap-2 py-2 ">
                                            <span class="badge rounded-circle bg-orange">5</span>
                                            <p class="ingred-pargraph">${recipes[next].ingredients[4]}</p>
                                        </div>
                                        <div class="d-flex align-items-center gap-2 py-2 ">
                                            <span class="badge rounded-circle bg-orange">6</span>
                                            <p class="ingred-pargraph">${recipes[next].ingredients[5]}</p>
                                        </div>
                                        <div class="d-flex align-items-center gap-2 py-2 ">
                                            <span class="badge rounded-circle bg-orange">7</span>
                                            <p class="ingred-pargraph">${recipes[next].ingredients[6]}</p>
                                        </div>
                                        <div class="d-flex align-items-center gap-2 py-2 ">
                                            <span class="badge rounded-circle bg-orange">8</span>
                                            <p class="ingred-pargraph">${recipes[next].ingredients[7]}</p>
                                        </div>
                                        <div class="d-flex align-items-center gap-2 py-2 ">
                                            <span class="badge rounded-circle bg-orange">9</span>
                                            <p class="ingred-pargraph">${recipes[next].ingredients[8]}</p>
                                        </div>

                                    </div>
                                    <div class=" instructions  p-3 my-4 tab-pane fade" id="pills-profile"
                                        role="tabpanel" aria-labelledby="pills-profile-tab" tabindex="0">

                                        <div class=" d-flex align-items-start  gap-3 mb-4">
                                            <div class="con-number flex-shrink-0">1</div>
                                            <div>
                                                <p class="ingred-pargraph ">${recipes[next].instruction[0]}</p>
                                            </div>
                                        </div>
                                        <div class=" d-flex align-items-start  gap-3 mb-4">
                                            <div class="con-number flex-shrink-0">2</div>
                                            <div>
                                                <p class="ingred-pargraph ">${recipes[next].instruction[1]}</p>
                                            </div>
                                        </div>
                                        <div class=" d-flex align-items-start  gap-3 mb-4">
                                            <div class="con-number flex-shrink-0">3</div>
                                            <div>
                                                <p class="ingred-pargraph ">${recipes[next].instruction[2]}</p>
                                            </div>
                                        </div>
                                        <div class=" d-flex align-items-start  gap-3 mb-4">
                                            <div class="con-number flex-shrink-0">4</div>
                                            <div>
                                                <p class="ingred-pargraph ">${recipes[next].instruction[3]}</p>
                                            </div>
                                        </div>
                                        <div class=" d-flex align-items-start  gap-3 mb-4">
                                            <div class="con-number flex-shrink-0">5</div>
                                            <div>
                                                <p class="ingred-pargraph ">${recipes[next].instruction[4]}</p>
                                            </div>
                                        </div>
                                        <div class=" d-flex align-items-start  gap-3 mb-4">
                                            <div class="con-number flex-shrink-0">6</div>
                                            <div>
                                                <p class="ingred-pargraph ">${recipes[next].instruction[5]}</p>
                                            </div>
                                        </div>

                                    </div>

                                    <div class="nutrition p-3 my-4 tab-pane fade" id="pills-contact" role="tabpanel"
                                        aria-labelledby="pills-contact-tab" tabindex="0">
                                        <div class="row g-3">
                                            <div class="col-12 col-md-6">
                                                <div class="cardi">
                                                    <div class="d-flex  align-items-center gap-2">
                                                        <div class="contt-icon bg-color-orange"><i
                                                                class="fa-solid fa-fire"></i></div>
                                                        <span class="nngred-span">Calories</span>
                                                    </div>
                                                    <span class="nutrit-span">${recipes[next].nutrition.calories} kcal</span>
                                                </div>
                                            </div>
                                            <div class="col-12 col-md-6">
                                                <div class="cardi">
                                                    <div class="d-flex  align-items-center gap-2">
                                                        <div class="contt-icon bg-color-blue"><i
                                                                class="fa-solid fa-dumbbell"></i></div>
                                                        <span class="nngred-span">Protein</span>
                                                    </div>
                                                    <span class="nutrit-span">${recipes[next].nutrition.protein}</span>
                                                </div>
                                            </div>
                                            <div class="col-12 col-md-6">
                                                <div class="cardi">
                                                    <div class="d-flex  align-items-center gap-2">
                                                        <div class="contt-icon bg-color-war"><i
                                                                class="fa-solid fa-wheat-awn"></i></div>
                                                        <span class="nngred-span">Carbohydrates</span>
                                                    </div>
                                                    <span class="nutrit-span">${recipes[next].nutrition.carbs}</span>
                                                </div>
                                            </div>
                                            <div class="col-12 col-md-6">
                                                <div class="cardi">
                                                    <div class="d-flex  align-items-center gap-2">
                                                        <div class="contt-icon bg-color-bor"><i
                                                                class="fa-solid fa-droplet"></i> </div>
                                                        <span class="nngred-span">Fat</span>
                                                    </div>
                                                    <span class="nutrit-span">${recipes[next].nutrition.fat}</span>
                                                </div>
                                            </div>
                                            <div class="col-12 col-md-6">
                                                <div class="cardi">
                                                    <div class="d-flex  align-items-center gap-2">
                                                        <div class="contt-icon bg-color-gree"><i
                                                                class="fa-solid fa-seedling"></i></div>
                                                        <span class="nngred-span">Fiber</span>
                                                    </div>
                                                    <span class="nutrit-span">${recipes[next].nutrition.fiber}</span>
                                                </div>
                                            </div>
                                            <div class="col-12 col-md-6">
                                                <div class="cardi">
                                                    <div class="d-flex  align-items-center gap-2">
                                                        <div class="contt-icon bg-color-borren"><i
                                                                class="fa-solid fa-cube"></i></div>
                                                        <span class="nngred-span">Sodium</span>
                                                    </div>
                                                    <span class="nutrit-span">${recipes[next].nutrition.sodium}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="chef p-3 my-4 tab-pane fade" id="pills-Chef" role="tabpanel"
                                        aria-labelledby="pills-Chef-tab" tabindex="0">
                                        <div class="card-c ">
                                            <i class="fa-solid fa-circle-check color-orange-font"></i>
                                            <p class="ingred-pargraph">${recipes[next].chef[0]}</p>
                                        </div>
                                        <div class="card-c ">
                                            <i class="fa-solid fa-circle-check color-orange-font"></i>
                                            <p class="ingred-pargraph">${recipes[next].chef[1]}</p>
                                        </div>
                                        <div class="card-c ">
                                            <i class="fa-solid fa-circle-check color-orange-font"></i>
                                            <p class="ingred-pargraph">${recipes[next].chef[2]}</p>
                                        </div>
                                        <div class="card-c ">
                                            <i class="fa-solid fa-circle-check color-orange-font"></i>
                                            <p class="ingred-pargraph">${recipes[next].chef[3]}
                                            </p>
                                        </div>
                                    </div>

                                </div>

                            </div>
                            <button onclick="genrateNumber()" type="button" class="btn butns shadow-lg"> <i class=" pe-2 fa-solid fa-rotate"></i>
                                TryAnother Recipe</button>

                        </div>
                    </div>

                </div>
  
  
  
  `;

    prev = next;
    console.log(next);
  } else {
    next = Math.floor(Math.random() * recipes.length);
    genrateNumber();
  }
}
