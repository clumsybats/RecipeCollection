const recipes = [
    {
      name: "Poha",
      image: "https://i.ytimg.com/vi/DSW0ktRbtgE/maxresdefault.jpg",
      ingredients: [
        { name: "Poha", quantity: "1 katori" },
        { name: "Potato", quantity: "1, chopped small" },
        { name: "Onion", quantity: "1, chopped small" },
        { name: "Tomato", quantity: "1, chopped small" },
        { name: "Oil", quantity: "1 tbsp" },
        { name: "Salt", quantity: "1 tsp" },
        { name: "Red pepper", quantity: "½ tsp" },
        { name: "Maggi masala", quantity: "½ tsp" }
      ],
      steps: [
        "Chop onion, potato, and tomato into small pieces.",
        "Heat oil in a non-stick pan. Add potatoes and cover for 3 minutes on medium flame. Check if cooked.",
        "Add onions and tomatoes; cook until tomatoes are mushy.",
        "Add salt, red pepper, and Maggi masala.",
        "Add washed and drained poha and mix well. Serve hot."
      ]
    },
    {
      name: "Poha Chila",
      image: "https://static.vecteezy.com/system/resources/previews/016/584/576/large_2x/cheela-chilla-or-chila-is-a-rajasthani-breakfast-dish-generally-made-with-gram-flour-or-besan-free-photo.jpg",
      ingredients: [
        { name: "Poha", quantity: "1 katori, washed" },
        { name: "Suji (semolina)", quantity: "3 tbsp" },
        { name: "Onion", quantity: "1, chopped" },
        { name: "Salt", quantity: "1 tsp" },
        { name: "Red pepper", quantity: "to taste" },
        { name: "Oil", quantity: "1 tsp" }
      ],
      steps: [
        "Grind poha with suji in a mixer to make a paste.",
        "Add salt, red pepper, chopped onion, and oil to the batter.",
        "Heat a tawa with some oil. Spread batter on low flame.",
        "Once spread, increase flame to medium and cook until top color darkens (~4 mins).",
        "Flip and cook other side for ~4 mins.",
        "You can cook two chilas at the same time on a pan and tawa."
      ]
    },
    {
      name: "Soya Rice",
      image: "https://sinfullyspicy.com/wp-content/uploads/2023/02/1-2.jpg",
      ingredients: [
        { name: "Rice", quantity: "1 cup, washed and soaked in 2 cups water" },
        { name: "Soya chunks", quantity: "1 cup, soaked in hot water" },
        { name: "Oil", quantity: "2 tbsp" },
        { name: "Ginger garlic paste", quantity: "1 tsp" },
        { name: "Onion", quantity: "1, pureed" },
        { name: "Tomato", quantity: "1, pureed" },
        { name: "Chaap masala", quantity: "1 tbsp" },
        { name: "Red chili", quantity: "1 tbsp" },
        { name: "Salt", quantity: "2 tsp" },
        { name: "Water", quantity: "1.5 cups" }
      ],
      steps: [
        "Heat oil in a pan. Add ginger-garlic paste and pureed onion-tomato mixture. Cook well.",
        "Add chaap masala, red chili, and salt.",
        "Add water, drained rice, and drained soya chunks. Cook on medium flame until water level is near soya and rice.",
        "Reduce flame to minimum, cover, and cook for 5 mins."
      ]
    },
    {
      name: "Tomato Rice",
      image: "https://assets.bonappetit.com/photos/5f315fa5459e181dafb1c526/1:1/w_4420,h_4420,c_limit/HLY-FMC-Tomato-Rice-16x9.jpg",
      ingredients: [
        { name: "Rice", quantity: "1 cup, washed and soaked" },
        { name: "Tomatoes", quantity: "2, pureed" },
        { name: "Oil", quantity: "1 tbsp" },
        { name: "Red chili", quantity: "1 tbsp" },
        { name: "Salt", quantity: "1 tbsp" },
        { name: "Butter", quantity: "1 tsp (optional)" },
        { name: "Water", quantity: "2 cups" }
      ],
      steps: [
        "Heat oil in cooker on low flame; add red chili after 30 seconds.",
        "Add tomato puree and salt; cook on high flame for 2 mins.",
        "Add rice and water. Boil on medium flame until water reduces to 1 inch above rice.",
        "Close lid, reduce flame to minimum, and cook until whistle sizzles. Turn off flame and allow steam to release naturally (~5 mins).",
        "Add butter and serve."
      ]
    },
    {
      name: "White Sauce Pasta",
      image: "https://yellowchilis.com/wp-content/uploads/2021/09/white-sauce-pasta-recipe-penne-pasta.jpg",
      ingredients: [
        { name: "Macaroni", quantity: "1.5 cups" },
        { name: "Water", quantity: "4 cups" },
        { name: "Butter", quantity: "1 tbsp" },
        { name: "Ginger garlic paste", quantity: "1 tsp" },
        { name: "Red pepper", quantity: "1 tsp" },
        { name: "Oregano", quantity: "1 tsp" },
        { name: "Salt", quantity: "1.5 tsp" },
        { name: "Wheat flour", quantity: "1 tbsp" },
        { name: "Milk", quantity: "1 cup" },
        { name: "Cheese", quantity: "1 tbsp" },
        { name: "Cream", quantity: "1 tbsp" }
      ],
      steps: [
        "Boil macaroni in water for 3–4 mins until cooked. Drain and cool under running water.",
        "Heat butter in a pan; add ginger-garlic paste, red pepper, oregano, and salt.",
        "Add wheat flour and mix. Slowly add milk while stirring to avoid lumps.",
        "Add cheese and cream; bring to a boil.",
        "Add macaroni and cook for 1 min. Serve hot."
      ]
    },
    {
      name: "Jeera Aloo",
      image: "https://i0.wp.com/kalimirchbysmita.com/wp-content/uploads/2015/04/Jeera-Aloo-in-Microwave_1303-11-1024x723.jpg",
      ingredients: [
        { name: "Potatoes", quantity: "5–6, boiled and peeled" },
        { name: "Oil", quantity: "1–2 tbsp" },
        { name: "Salt", quantity: "1.5 tsp" },
        { name: "Red pepper", quantity: "½ tsp" },
        { name: "Maggi masala", quantity: "½ tsp" },
        { name: "Lemon", quantity: "1" }
      ],
      steps: [
        "Boil potatoes in cooker; peel and cut into pieces.",
        "Heat oil in wok on slow flame; add red pepper, salt, and Maggi masala.",
        "Add potatoes, mix well, and cook on low flame for 3–4 mins.",
        "Toss and squeeze lemon before serving."
      ]
    },
    {
      name: "Dum Aloo",
      image: "https://myspicetrunk.com/wp-content/uploads/2021/04/20210410_1838302-e1618165098812.jpg?v=1618099124",
      ingredients: [
        { name: "Potatoes", quantity: "4–5, peeled and cut" },
        { name: "Oil", quantity: "1–2 tbsp" },
        { name: "Ginger garlic paste", quantity: "1 tsp" },
        { name: "Haldi", quantity: "½ tsp" },
        { name: "Pepper", quantity: "1 tsp" },
        { name: "Salt", quantity: "1.5 tsp" },
        { name: "Chaap masala", quantity: "1 tsp" },
        { name: "Onion", quantity: "1, pureed" },
        { name: "Tomato", quantity: "1, pureed" },
        { name: "Cream", quantity: "2 tsp" },
        { name: "Water", quantity: "1 glass" }
      ],
      steps: [
        "Heat oil in cooker; add ginger garlic paste and sauté on low flame.",
        "Add haldi, pepper, salt, and chaap masala.",
        "Add onion-tomato puree and cook 4 mins.",
        "Add potatoes and water; cover and cook on medium flame until sizzles.",
        "Reduce flame to low for 3–4 mins; pressure release naturally.",
        "Add cream and mix. Optional: add ½ cup rice with 2.5 glasses water and ½ tsp salt."
      ]
    },
    {
      name: "Mushroom Rice",
      image: "https://greenbowl2soul.com/wp-content/uploads/2020/04/mushroom-rice.jpg",
      ingredients: [
        { name: "Mushrooms", quantity: "200g, cut" },
        { name: "Rice", quantity: "1 cup" },
        { name: "Oil", quantity: "2 tbsp" },
        { name: "Ginger garlic paste", quantity: "1 tsp" },
        { name: "Tomato", quantity: "1, pureed" },
        { name: "Chaap masala", quantity: "1.5 tsp" },
        { name: "Red pepper", quantity: "1 tsp" },
        { name: "Salt", quantity: "1.5 tsp" },
        { name: "Cream", quantity: "1 tbsp" },
        { name: "Oregano", quantity: "½ tsp" },
        { name: "Water", quantity: "2.5 cups" }
      ],
      steps: [
        "Marinate mushrooms with chaap masala, salt, red pepper, cream, oregano. Cover and set aside.",
        "Heat oil in pan, add ginger garlic paste; cook 1 min. Add tomato puree.",
        "Add mushrooms and cook until water evaporates.",
        "Add rice, salt, chaap masala, red pepper, and water.",
        "Boil; reduce heat to minimum. Cover and cook 5–6 mins until rice is done."
      ]
    },
    {
      name: "Besan Chila",
      image: "https://www.vegrecipesofindia.com/wp-content/uploads/2021/02/besan-chilla-3-500x500.jpg",
      ingredients: [
        { name: "Poha", quantity: "½ cup, washed and squeezed" },
        { name: "Besan", quantity: "½ cup" },
        { name: "Water", quantity: "½ cup" },
        { name: "Salt", quantity: "1 tsp" },
        { name: "Red pepper", quantity: "½ tsp" },
        { name: "Maggi masala", quantity: "1 packet" },
        { name: "Onion", quantity: "1, chopped" },
        { name: "Butter", quantity: "as needed" }
      ],
      steps: [
        "Grind poha and besan with water, salt, red pepper, and Maggi masala to form batter.",
        "Mix in chopped onion.",
        "Heat non-stick pan, spread batter, and cook; add butter on sides and uncooked side.",
        "Press thin, cook well, and serve with schezwan sauce."
      ]
    },
    {
      name: "Mushroom Broccoli",
      image: "https://cleanfoodcrush.com/wp-content/uploads/2019/04/CleanFoodCrush-Broccoli-Mushroom-Beef-Stir-fry.jpg",
      ingredients: [
        { name: "Mushrooms", quantity: "200g, chopped" },
        { name: "Broccoli", quantity: "100g, chopped" },
        { name: "Tofu", quantity: "50g" },
        { name: "Oil", quantity: "1 tsp" },
        { name: "Butter", quantity: "1 tbsp" },
        { name: "Ginger garlic paste", quantity: "1 tsp" },
        { name: "Red pepper", quantity: "1 tsp" },
        { name: "Oregano", quantity: "½ tsp" },
        { name: "Salt", quantity: "1 tsp" },
        { name: "Ketchup", quantity: "1 tsp" },
        { name: "Lemon juice", quantity: "1 tsp" }
      ],
      steps: [
        "Heat oil and butter in wok. Add ginger garlic paste, red pepper, oregano, and salt.",
        "Add mushrooms on high heat and sauté until they shrink.",
        "Add broccoli and cook for 2–3 mins.",
        "Add tofu and ketchup, toss well, and squeeze lemon juice. Serve hot."
      ]
    },
    {
      name: "Rajma",
      image: "https://eatmoreart.org/wp-content/uploads/2020/05/Rajma-Chawal-Indian-Curried-Kidney-Beans-Rice-IMG_1801-scaled.jpg",
      ingredients: [
        { name: "Rajma", quantity: "1.5 cups, washed" },
        { name: "Water", quantity: "5 cups" },
        { name: "Oil", quantity: "2 tbsp" },
        { name: "Onion", quantity: "1, pureed" },
        { name: "Garlic", quantity: "1 clove, pureed" },
        { name: "Tomato", quantity: "2, pureed" },
        { name: "Haldi", quantity: "½ tsp" },
        { name: "Red pepper", quantity: "1 tsp" },
        { name: "Chaap masala", quantity: "½ tsp" },
        { name: "Salt", quantity: "½ tsp" },
        { name: "Butter", quantity: "1 tbsp" }
      ],
      steps: [
        "Pressure cook rajma in water with salt for 30 mins.",
        "Prepare onion-garlic-tomato puree. Cook in oil with haldi, red pepper, chaap masala, and salt until paste thickens.",
        "Combine with rajma and cook until done. Add butter and serve.",
        "Optional: cook rice simultaneously as side dish."
      ]
    },
    {
      name: "Dal Tadka",
      image: "https://myfoodstory.com/wp-content/uploads/2016/09/Dhaba-Dal-Tadka-2.jpg",
      ingredients: [
        { name: "Dal", quantity: "1 katori, washed" },
        { name: "Oil", quantity: "1 tsp" },
        { name: "Haldi", quantity: "½ tsp" },
        { name: "Red pepper", quantity: "½ tsp" },
        { name: "Ginger garlic paste", quantity: "1 tsp" },
        { name: "Onion", quantity: "¼, pureed" },
        { name: "Tomato", quantity: "¼, pureed" },
        { name: "Salt", quantity: "2 tsp" },
        { name: "Maggi masala", quantity: "1 sachet" },
        { name: "Lemon juice", quantity: "2 tbsp" }
      ],
      steps: [
        "Heat oil in cooker; add haldi, red pepper, ginger-garlic paste, onion, and tomato puree. Cook 3–4 mins.",
        "Add salt, Maggi masala, and dal with water. Cook for 10 mins on medium heat until dal is done.",
        "Add lemon juice before serving."
      ]
    },
    {
      name: "Gobhi Aloo",
      image: "https://shwetainthekitchen.com/wp-content/uploads/2024/01/aloo-gobi.jpg",
      ingredients: [
        { name: "Gobhi", quantity: "1, chopped" },
        { name: "Potatoes", quantity: "2–3, chopped" },
        { name: "Oil", quantity: "3–4 tbsp" },
        { name: "Haldi", quantity: "½ tsp" },
        { name: "Red pepper", quantity: "½ tsp" },
        { name: "Salt", quantity: "1.5 tsp" },
        { name: "Ginger garlic paste", quantity: "1 tsp" },
        { name: "Maggi masala", quantity: "1 tsp" },
        { name: "Water", quantity: "½ cup" }
      ],
      steps: [
        "Heat oil in pan; add haldi, red pepper, salt, ginger-garlic paste, and Maggi masala.",
        "Add potatoes and cook on low flame for 3–4 mins.",
        "Add gobhi and water; cover and cook for 5–6 mins until vegetables are soft. Serve hot."
      ]
    },
    {
      name: "Dodhi Halwa",
      image: "https://samosastreet.com/wp-content/uploads/Dudhi-Halwa-1.jpg",
      ingredients: [
        { name: "Bottle gourd", quantity: "1 cup, grated" },
        { name: "Milk", quantity: "1 cup" },
        { name: "Sugar", quantity: "½ cup" },
        { name: "Ghee", quantity: "1–2 tsp" },
        { name: "Cardamom", quantity: "½ tsp, powdered" }
      ],
      steps: [
        "Grate bottle gourd and squeeze excess water.",
        "Cook grated dodhi in milk on low flame until it thickens.",
        "Add sugar and ghee; cook until mixture leaves pan sides.",
        "Sprinkle cardamom powder and serve warm."
      ]
    }
  ];


// ----------------- Recipe Display -----------------
const recipeGrid = document.querySelector('.recipe-grid');
const searchInput = document.getElementById('searchInput');
const modal = document.getElementById("recipeModal");
const modalContent = document.querySelector(".modal-content");
const modalClose = document.querySelector(".close");
const modalHero = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalIngredients = document.getElementById("modalIngredients");
const modalSteps = document.getElementById("modalSteps");
const modalPdfBtn = document.getElementById("downloadPdf");

function createCard(recipe) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-face card-front">
          <img src="${recipe.image}" alt="${recipe.name}" />
          <h3>${recipe.name}</h3>
        </div>
        <div class="card-face card-back">
          <h4>${recipe.name}</h4>
          <p class="preview"><strong>Ingredients:</strong> ${recipe.ingredients.map(i => i.name).join(", ")}</p>
        </div>
      </div>
    `;
    recipeGrid.appendChild(card);
    return card;
}

// Modal
function openModal(recipe) {
    modal.setAttribute("aria-hidden", "false");
    modalHero.src = recipe.image;
    modalTitle.textContent = recipe.name;

    modalIngredients.innerHTML = "";
    recipe.ingredients.forEach(i => {
        const li = document.createElement("li");
        li.innerHTML = `<span class="name">${i.name}</span><span class="quantity">${i.quantity}</span>`;
        modalIngredients.appendChild(li);
    });

    modalSteps.innerHTML = "";
    recipe.steps.forEach(step => {
        const li = document.createElement("li");
        li.textContent = step;
        modalSteps.appendChild(li);
    });

    modalPdfBtn.onclick = () => {
        html2pdf().from(modalContent).set({
            margin: 0.5,
            filename: `${recipe.name.replace(/\s+/g, "_")}.pdf`,
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        }).save();
    };
}

modalClose.addEventListener("click", () => modal.setAttribute("aria-hidden", "true"));
modal.addEventListener("click", e => { if (e.target === modal) modal.setAttribute("aria-hidden", "true"); });

// ----------------- Search with animation -----------------
function renderRecipes(list) {
    list.forEach((recipe, i) => {
        const card = createCard(recipe);
        setTimeout(() => card.classList.add("show"), i*100); // staggered animation
        card.addEventListener("click", () => openModal(recipe));
    });
}

let searchTimeout;

searchInput.addEventListener("input", () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        const query = searchInput.value.toLowerCase();

        const oldCards = document.querySelectorAll(".card");
        oldCards.forEach((card, i) => {
            card.classList.remove("show"); // trigger fade out
            setTimeout(() => card.remove(), 300); // remove after fade out
        });

        const filtered = recipes.filter(r => 
            r.name.toLowerCase().includes(query) || 
            r.ingredients.some(i => i.name.toLowerCase().includes(query))
        );

        setTimeout(() => renderRecipes(filtered), 310); // render after old cards removed
    }, 200); // wait 200ms after typing stops
});

// Initial render
renderRecipes(recipes);