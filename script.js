// ============================================================
// FIREBASE IMPORTS
// ============================================================

import {
    auth,
    db
} from "./firebase-config.js";


import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";


import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";


// ============================================================
// GLOBAL VARIABLES
// ============================================================

let currentUser = null;
let diets = [];


// ============================================================
// HTML ELEMENTS
// ============================================================

const dietForm =
    document.getElementById("dietForm");

const dietList =
    document.getElementById("dietList");

const emptyMessage =
    document.getElementById("emptyMessage");

const filterDate =
    document.getElementById("filterDate");

const logoutButton =
    document.getElementById("logoutButton");

const userName =
    document.getElementById("userName");


// ============================================================
// SET TODAY'S DATE
// ============================================================

const dateInput =
    document.getElementById("date");

if (dateInput) {
    dateInput.valueAsDate = new Date();
}


// ============================================================
// CHECK LOGIN
// ============================================================

onAuthStateChanged(
    auth,

    async function (user) {

        // If user is NOT logged in
        if (!user) {

            window.location.href =
                "login.html";

            return;
        }


        // Store current logged-in user
        currentUser = user;


        // Show user's name/email
        if (userName) {

            userName.textContent =
                user.displayName ||
                user.email;

        }


        // Load user's diets from Firebase
        await loadDiets();

    }
);


// ============================================================
// LOGOUT
// ============================================================

if (logoutButton) {

    logoutButton.addEventListener(
        "click",

        async function () {

            try {

                await signOut(auth);

                window.location.href =
                    "login.html";

            }

            catch (error) {

                console.error(
                    "Logout error:",
                    error
                );

                alert(
                    "Unable to logout."
                );

            }

        }
    );

}


// ============================================================
// FIRESTORE COLLECTION
// ============================================================

function getDietCollection() {

    return collection(
        db,
        "users",
        currentUser.uid,
        "diets"
    );

}


// ============================================================
// BUILT-IN WEIGHT GAIN RECIPES
// ============================================================

const recipes = {


    // --------------------------------------------------------
    // POHA
    // --------------------------------------------------------

    poha: {

        name:
            "Poha with Peanuts",

        mealType:
            "Breakfast",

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


    // --------------------------------------------------------
    // BANANA SHAKE
    // --------------------------------------------------------

    shake: {

        name:
            "Banana Milkshake",

        mealType:
            "Breakfast",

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


    // --------------------------------------------------------
    // SHEERA
    // --------------------------------------------------------

    sheera: {

        name:
            "Sheera with Nuts",

        mealType:
            "Breakfast",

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


    // --------------------------------------------------------
    // RICE DAL BHAJI
    // --------------------------------------------------------

    riceDal: {

        name:
            "Rice, Dal & Bhaji",

        mealType:
            "Lunch",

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


    // --------------------------------------------------------
    // ALSANDE TONAK
    // --------------------------------------------------------

    alsande: {

        name:
            "Alsande Tonak & Rice",

        mealType:
            "Lunch",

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


    // --------------------------------------------------------
    // PANEER RICE
    // --------------------------------------------------------

    paneer: {

        name:
            "Paneer Rice Bowl",

        mealType:
            "Lunch",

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


    // --------------------------------------------------------
    // PEANUT BUTTER TOAST
    // --------------------------------------------------------

    toast: {

        name:
            "Peanut Butter Banana Toast",

        mealType:
            "Snacks",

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


    // --------------------------------------------------------
    // SWEET POTATO
    // --------------------------------------------------------

    sweetPotato: {

        name:
            "Sweet Potato Chaat",

        mealType:
            "Snacks",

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


    // --------------------------------------------------------
    // CHAPATI PANEER
    // --------------------------------------------------------

    chapatiPaneer: {

        name:
            "Chapati & Paneer Bhaji",

        mealType:
            "Dinner",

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


    // --------------------------------------------------------
    // KHICHDI
    // --------------------------------------------------------

    khichdi: {

        name:
            "Vegetable Khichdi",

        mealType:
            "Dinner",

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


// ============================================================
// ADD MANUAL DIET
// ============================================================

if (dietForm) {

    dietForm.addEventListener(
        "submit",

        async function (event) {

            event.preventDefault();


            if (!currentUser) {

                alert(
                    "Please login first."
                );

                return;

            }


            const diet = {

                date:
                    document
                        .getElementById("date")
                        .value,

                mealType:
                    document
                        .getElementById("mealType")
                        .value,

                foodName:
                    document
                        .getElementById("foodName")
                        .value
                        .trim(),

                mealTime:
                    document
                        .getElementById("mealTime")
                        .value,

                ingredients:
                    document
                        .getElementById("ingredients")
                        .value
                        .trim(),

                recipe:
                    document
                        .getElementById("recipe")
                        .value
                        .trim(),

                createdAt:
                    Date.now()

            };


            try {

                // Save to Firestore
                await addDoc(
                    getDietCollection(),
                    diet
                );


                // Clear form
                dietForm.reset();


                // Set date back to today
                document
                    .getElementById("date")
                    .valueAsDate =
                    new Date();


                // Reload diets
                await loadDiets();


                alert(
                    "Meal saved successfully!"
                );

            }

            catch (error) {

                console.error(
                    "Save error:",
                    error
                );


                alert(
                    "Unable to save meal. Please try again."
                );

            }

        }
    );

}


// ============================================================
// LOAD DIETS FROM FIRESTORE
// ============================================================

async function loadDiets() {

    if (!currentUser) {
        return;
    }


    try {

        diets = [];


        const dietQuery =
            query(
                getDietCollection(),

                orderBy(
                    "createdAt",
                    "desc"
                )
            );


        const snapshot =
            await getDocs(
                dietQuery
            );


        snapshot.forEach(
            function (documentSnapshot) {

                diets.push({

                    id:
                        documentSnapshot.id,

                    ...documentSnapshot.data()

                });

            }
        );


        displayDiets();

    }

    catch (error) {

        console.error(
            "Unable to load diets:",
            error
        );


        if (emptyMessage) {

            emptyMessage.style.display =
                "block";

            emptyMessage.textContent =
                "Unable to load your diet history.";

        }

    }

}


// ============================================================
// SAFE HTML FUNCTION
// Prevent user-entered HTML from being executed
// ============================================================

function escapeHTML(value = "") {

    return String(value)

        .replaceAll(
            "&",
            "&amp;"
        )

        .replaceAll(
            "<",
            "&lt;"
        )

        .replaceAll(
            ">",
            "&gt;"
        )

        .replaceAll(
            '"',
            "&quot;"
        )

        .replaceAll(
            "'",
            "&#039;"
        );

}


// ============================================================
// DISPLAY DIETS
// ============================================================

function displayDiets() {

    if (!dietList) {
        return;
    }


    dietList.innerHTML = "";


    const selectedDate =
        filterDate
            ? filterDate.value
            : "";


    let filteredDiets =
        diets;


    // Filter by date
    if (selectedDate) {

        filteredDiets =
            diets.filter(
                function (diet) {

                    return (
                        diet.date ===
                        selectedDate
                    );

                }
            );

    }


    // No meals
    if (
        filteredDiets.length === 0
    ) {

        if (emptyMessage) {

            emptyMessage.style.display =
                "block";

            emptyMessage.textContent =
                selectedDate
                    ? "No meals found for this date."
                    : "No meals saved yet. Add your first meal!";

        }

        return;

    }


    if (emptyMessage) {

        emptyMessage.style.display =
            "none";

    }


    // Create cards
    filteredDiets.forEach(
        function (diet) {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "diet-card";


            const safeMealType =
                escapeHTML(
                    diet.mealType
                );

            const safeFoodName =
                escapeHTML(
                    diet.foodName
                );

            const safeDate =
                escapeHTML(
                    diet.date
                );

            const safeTime =
                escapeHTML(
                    diet.mealTime ||
                    "Not specified"
                );

            const safeIngredients =
                escapeHTML(
                    diet.ingredients
                ).replace(
                    /\n/g,
                    "<br>"
                );

            const safeRecipe =
                escapeHTML(
                    diet.recipe
                ).replace(
                    /\n/g,
                    "<br>"
                );


            card.innerHTML = `

                <span class="meal-tag">
                    ${safeMealType}
                </span>

                <h3>
                    ${safeFoodName}
                </h3>

                <p>
                    <strong>Date:</strong>
                    ${safeDate}
                </p>

                <p>
                    <strong>Time:</strong>
                    ${safeTime}
                </p>


                <h4>
                    🥕 Ingredients
                </h4>

                <p>
                    ${safeIngredients}
                </p>


                <h4>
                    🍳 Recipe
                </h4>

                <p>
                    ${safeRecipe}
                </p>


                <button
                    class="delete-button">

                    Delete Meal

                </button>

            `;


            const deleteButton =
                card.querySelector(
                    ".delete-button"
                );


            deleteButton.addEventListener(
                "click",

                function () {

                    deleteDiet(
                        diet.id
                    );

                }
            );


            dietList.appendChild(
                card
            );

        }
    );

}


// ============================================================
// DELETE DIET
// ============================================================

async function deleteDiet(id) {

    if (!currentUser) {
        return;
    }


    const answer =
        confirm(
            "Are you sure you want to delete this meal?"
        );


    if (!answer) {
        return;
    }


    try {

        await deleteDoc(

            doc(
                db,
                "users",
                currentUser.uid,
                "diets",
                id
            )

        );


        await loadDiets();


        alert(
            "Meal deleted."
        );

    }

    catch (error) {

        console.error(
            "Delete error:",
            error
        );


        alert(
            "Unable to delete meal."
        );

    }

}


// ============================================================
// FILTER BY DATE
// ============================================================

if (filterDate) {

    filterDate.addEventListener(
        "change",
        displayDiets
    );

}


// ============================================================
// CLEAR FILTER
// ============================================================

const clearFilter =
    document.getElementById(
        "clearFilter"
    );


if (clearFilter) {

    clearFilter.addEventListener(
        "click",

        function () {

            filterDate.value = "";

            displayDiets();

        }
    );

}


// ============================================================
// SHOW RECIPE POPUP
// ============================================================

function showRecipe(recipeID) {

    const food =
        recipes[recipeID];


    if (!food) {

        console.error(
            "Recipe not found:",
            recipeID
        );

        return;

    }


    const modal =
        document.getElementById(
            "recipeModal"
        );


    const title =
        document.getElementById(
            "modalTitle"
        );


    const mealType =
        document.getElementById(
            "modalMealType"
        );


    const ingredients =
        document.getElementById(
            "modalIngredients"
        );


    const recipe =
        document.getElementById(
            "modalRecipe"
        );


    const addButton =
        document.getElementById(
            "modalAddButton"
        );


    title.textContent =
        food.name;


    mealType.textContent =
        food.mealType;


    ingredients.innerHTML =
        escapeHTML(
            food.ingredients
        ).replace(
            /\n/g,
            "<br>"
        );


    recipe.innerHTML =
        escapeHTML(
            food.recipe
        ).replace(
            /\n/g,
            "<br>"
        );


    addButton.onclick =
        function () {

            addSuggestedMeal(
                recipeID
            );

        };


    modal.style.display =
        "block";

}


// ============================================================
// CLOSE RECIPE POPUP
// ============================================================

function closeRecipe() {

    const modal =
        document.getElementById(
            "recipeModal"
        );


    if (modal) {

        modal.style.display =
            "none";

    }

}


// ============================================================
// CLOSE MODAL WHEN CLICKING OUTSIDE
// ============================================================

window.addEventListener(
    "click",

    function (event) {

        const modal =
            document.getElementById(
                "recipeModal"
            );


        if (
            modal &&
            event.target === modal
        ) {

            closeRecipe();

        }

    }
);


// ============================================================
// ADD BUILT-IN RECIPE TO USER DIET
// ============================================================

async function addSuggestedMeal(
    recipeID
) {

    if (!currentUser) {

        alert(
            "Please login first."
        );

        return;

    }


    const food =
        recipes[recipeID];


    if (!food) {

        alert(
            "Recipe not found."
        );

        return;

    }


    // Get today's local date
    const today =
        new Date();


    const year =
        today.getFullYear();


    const month =
        String(
            today.getMonth() + 1
        ).padStart(
            2,
            "0"
        );


    const day =
        String(
            today.getDate()
        ).padStart(
            2,
            "0"
        );


    const formattedDate =
        `${year}-${month}-${day}`;


    const diet = {

        date:
            formattedDate,

        mealType:
            food.mealType,

        foodName:
            food.name,

        mealTime:
            "",

        ingredients:
            food.ingredients,

        recipe:
            food.recipe,

        createdAt:
            Date.now()

    };


    try {

        await addDoc(
            getDietCollection(),
            diet
        );


        await loadDiets();


        closeRecipe();


        alert(
            food.name +
            " added to today's diet!"
        );

    }

    catch (error) {

        console.error(
            "Unable to add suggested meal:",
            error
        );


        alert(
            "Unable to add this meal."
        );

    }

}


// ============================================================
// MAKE FUNCTIONS AVAILABLE TO HTML onclick
// ============================================================

window.showRecipe =
    showRecipe;

window.closeRecipe =
    closeRecipe;

window.addSuggestedMeal =
    addSuggestedMeal;