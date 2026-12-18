const dietForm =
    document.getElementById("dietForm");

const dietList =
    document.getElementById("dietList");

const emptyMessage =
    document.getElementById("emptyMessage");

const filterDate =
    document.getElementById("filterDate");


// ==========================================
// SAVED DIETS
// ==========================================

let diets =
    JSON.parse(
        localStorage.getItem("myDiets")
    ) || [];


// Set today's date
document.getElementById("date").valueAsDate =
    new Date();


// ==========================================
// BUILT-IN RECIPES
// ==========================================

const recipes = {


    poha: {

        name: "Poha with Peanuts",

        mealType: "Breakfast",

        ingredients:
`Poha - 1 cup
Onion - 1 small
Peanuts - 2 tbsp
Potato - 1 small
Oil - 1 tbsp
Turmeric - 1/2 tsp
Salt - as required
Coriander - as required
Lemon - 1/2`,

        recipe:
`1. Wash and drain the poha.
2. Heat oil in a pan.
3. Add peanuts and roast them.
4. Add onion and potato.
5. Add turmeric and salt.
6. Add the poha and mix well.
7. Cook for 3-5 minutes.
8. Add coriander and lemon before serving.`

    },


    shake: {

        name: "Banana Milkshake",

        mealType: "Breakfast",

        ingredients:
`Banana - 2
Milk - 1 glass
Almonds - 5
Cashews - 4
Dates - 2`,

        recipe:
`1. Peel the bananas.
2. Add banana and milk to a blender.
3. Add almonds, cashews and dates.
4. Blend until smooth.
5. Serve immediately.`

    },


    sheera: {

        name: "Sheera with Nuts",

        mealType: "Breakfast",

        ingredients:
`Semolina (Rava) - 1/2 cup
Milk - 1 cup
Ghee - 1 tbsp
Sugar - as required
Cashews - 5
Almonds - 5
Cardamom - a pinch`,

        recipe:
`1. Heat ghee in a pan.
2. Roast the rava on low heat.
3. Add warm milk slowly.
4. Mix continuously.
5. Add sugar.
6. Add cashews and almonds.
7. Cook until the mixture becomes soft.
8. Add cardamom before serving.`

    },


    riceDal: {

        name: "Rice, Dal & Bhaji",

        mealType: "Lunch",

        ingredients:
`Rice - 1 cup
Toor dal - 1/2 cup
Seasonal vegetables - 1 cup
Onion - 1
Tomato - 1
Turmeric - 1/2 tsp
Oil/Ghee - 1 tbsp
Salt - as required`,

        recipe:
`1. Cook the rice separately.
2. Pressure cook the dal with turmeric.
3. Prepare a simple tempering with oil or ghee.
4. Add onion and tomato.
5. Add the cooked dal and salt.
6. Prepare seasonal bhaji separately.
7. Serve rice with dal and bhaji.`

    },


    alsande: {

        name: "Alsande Tonak & Rice",

        mealType: "Lunch",

        ingredients:
`Alsande (black-eyed peas) - 1 cup
Fresh coconut - 1/2 cup
Onion - 1
Coriander seeds - 1 tsp
Red chilli - 2
Turmeric - 1/2 tsp
Oil - 1 tbsp
Salt - as required
Rice - 1 cup`,

        recipe:
`1. Soak alsande and cook until soft.
2. Roast coconut, onion and spices.
3. Grind the roasted mixture into a paste.
4. Heat oil in a pan.
5. Add the masala paste.
6. Add cooked alsande and some water.
7. Add salt and simmer.
8. Serve with cooked rice.`

    },


    paneer: {

        name: "Paneer Rice Bowl",

        mealType: "Lunch",

        ingredients:
`Cooked rice - 1.5 cups
Paneer - 100 g
Onion - 1
Capsicum - 1/2
Carrot - 1
Oil - 1 tbsp
Cumin - 1/2 tsp
Salt - as required
Pepper - as required`,

        recipe:
`1. Cut paneer and vegetables.
2. Heat oil in a pan.
3. Add cumin and onion.
4. Add vegetables and cook lightly.
5. Add paneer.
6. Season with salt and pepper.
7. Serve over warm rice.`

    },


    toast: {

        name: "Peanut Butter Banana Toast",

        mealType: "Snacks",

        ingredients:
`Bread - 2 slices
Peanut butter - 2 tbsp
Banana - 1
Nuts - optional`,

        recipe:
`1. Toast the bread.
2. Spread peanut butter over the bread.
3. Slice the banana.
4. Place banana slices on the toast.
5. Add chopped nuts if desired.`

    },


    sweetPotato: {

        name: "Sweet Potato Chaat",

        mealType: "Snacks",

        ingredients:
`Sweet potato - 1 large
Onion - 1 small
Coriander - as required
Lemon - 1/2
Chaat masala - 1/2 tsp
Salt - as required`,

        recipe:
`1. Boil the sweet potato.
2. Peel and cut into cubes.
3. Add chopped onion.
4. Add coriander.
5. Add chaat masala and salt.
6. Squeeze lemon over it.
7. Mix and serve.`

    },


    chapatiPaneer: {

        name: "Chapati & Paneer Bhaji",

        mealType: "Dinner",

        ingredients:
`Chapati - 3
Paneer - 100 g
Onion - 1
Tomato - 1
Capsicum - 1/2
Oil - 1 tbsp
Turmeric - 1/2 tsp
Garam masala - 1/2 tsp
Salt - as required`,

        recipe:
`1. Heat oil in a pan.
2. Add chopped onion.
3. Add tomato and capsicum.
4. Add turmeric, garam masala and salt.
5. Add paneer cubes.
6. Cook for 5-7 minutes.
7. Serve with warm chapatis.`

    },


    khichdi: {

        name: "Vegetable Khichdi",

        mealType: "Dinner",

        ingredients:
`Rice - 1/2 cup
Moong dal - 1/2 cup
Carrot - 1
Peas - 1/4 cup
Potato - 1 small
Ghee - 1 tbsp
Cumin - 1/2 tsp
Turmeric - 1/2 tsp
Salt - as required`,

        recipe:
`1. Wash rice and moong dal.
2. Heat ghee in a pressure cooker.
3. Add cumin.
4. Add vegetables.
5. Add rice and dal.
6. Add turmeric and salt.
7. Add sufficient water.
8. Pressure cook until soft.`

    }

};


// ==========================================
// SAVE MANUAL DIET
// ==========================================

dietForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const diet = {

            id: Date.now(),

            date:
                document.getElementById("date").value,

            mealType:
                document.getElementById("mealType").value,

            foodName:
                document.getElementById("foodName").value,

            mealTime:
                document.getElementById("mealTime").value,

            ingredients:
                document.getElementById("ingredients").value,

            recipe:
                document.getElementById("recipe").value

        };


        diets.push(diet);

        saveDiets();

        dietForm.reset();

        document.getElementById("date").valueAsDate =
            new Date();

        displayDiets();


        alert("Meal saved successfully!");

    }
);


// ==========================================
// LOCAL STORAGE
// ==========================================

function saveDiets() {

    localStorage.setItem(
        "myDiets",
        JSON.stringify(diets)
    );

}


// ==========================================
// DISPLAY DIETS
// ==========================================

function displayDiets() {

    dietList.innerHTML = "";


    const selectedDate =
        filterDate.value;


    let filteredDiets = diets;


    if (selectedDate) {

        filteredDiets =
            diets.filter(
                diet =>
                    diet.date === selectedDate
            );

    }


    if (filteredDiets.length === 0) {

        emptyMessage.style.display =
            "block";

        return;

    }


    emptyMessage.style.display =
        "none";


    filteredDiets
        .slice()
        .reverse()
        .forEach(function(diet) {


            const card =
                document.createElement("div");


            card.className =
                "diet-card";


            card.innerHTML = `

                <span class="meal-tag">
                    ${diet.mealType}
                </span>

                <h3>
                    ${diet.foodName}
                </h3>

                <p>
                    <strong>Date:</strong>
                    ${diet.date}
                </p>

                <p>
                    <strong>Time:</strong>
                    ${diet.mealTime || "Not specified"}
                </p>

                <h4>🥕 Ingredients</h4>

                <p>
                    ${diet.ingredients.replace(
                        /\n/g,
                        "<br>"
                    )}
                </p>

                <h4>🍳 Recipe</h4>

                <p>
                    ${diet.recipe.replace(
                        /\n/g,
                        "<br>"
                    )}
                </p>


                <button
                    class="delete-button"
                    onclick="deleteDiet(${diet.id})">

                    Delete Meal

                </button>

            `;


            dietList.appendChild(card);

        });

}


// ==========================================
// DELETE
// ==========================================

function deleteDiet(id) {

    const answer =
        confirm(
            "Delete this meal?"
        );


    if (!answer) {
        return;
    }


    diets =
        diets.filter(
            diet =>
                diet.id !== id
        );


    saveDiets();

    displayDiets();

}


// ==========================================
// FILTER
// ==========================================

filterDate.addEventListener(
    "change",
    displayDiets
);


document
    .getElementById("clearFilter")
    .addEventListener(
        "click",
        function() {

            filterDate.value = "";

            displayDiets();

        }
    );


// ==========================================
// RECIPE POPUP
// ==========================================

function showRecipe(recipeID) {

    const food =
        recipes[recipeID];


    document.getElementById(
        "modalTitle"
    ).textContent =
        food.name;


    document.getElementById(
        "modalMealType"
    ).textContent =
        food.mealType;


    document.getElementById(
        "modalIngredients"
    ).innerHTML =
        food.ingredients.replace(
            /\n/g,
            "<br>"
        );


    document.getElementById(
        "modalRecipe"
    ).innerHTML =
        food.recipe.replace(
            /\n/g,
            "<br>"
        );


    document.getElementById(
        "modalAddButton"
    ).onclick =
        function() {

            addSuggestedMeal(
                recipeID
            );

        };


    document.getElementById(
        "recipeModal"
    ).style.display =
        "block";

}


// ==========================================
// CLOSE POPUP
// ==========================================

function closeRecipe() {

    document.getElementById(
        "recipeModal"
    ).style.display =
        "none";

}


// Close popup by clicking outside
window.onclick =
    function(event) {

        const modal =
            document.getElementById(
                "recipeModal"
            );


        if (event.target === modal) {

            closeRecipe();

        }

    };


// ==========================================
// ADD SUGGESTED MEAL
// ==========================================

function addSuggestedMeal(recipeID) {

    const food =
        recipes[recipeID];


    // Today's date in local format
    const today =
        new Date();


    const year =
        today.getFullYear();

    const month =
        String(
            today.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            today.getDate()
        ).padStart(2, "0");


    const formattedDate =
        `${year}-${month}-${day}`;


    const diet = {

        id: Date.now(),

        date: formattedDate,

        mealType:
            food.mealType,

        foodName:
            food.name,

        mealTime: "",

        ingredients:
            food.ingredients,

        recipe:
            food.recipe

    };


    diets.push(diet);


    saveDiets();

    displayDiets();

    closeRecipe();


    alert(
        food.name +
        " added to today's diet!"
    );

}


// Initial display
displayDiets();