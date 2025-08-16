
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
    },
    
    {
        name: "Masala Dosa",
        image: "https://static.toiimg.com/thumb/54289752.cms?imgsize=495844&width=800&height=800",
        ingredients: [
        { name: "Dosa Batter", quantity: "2 cups" },
        { name: "Potato", quantity: "3 medium, boiled" },
        { name: "Onion", quantity: "1 large, sliced" },
        { name: "Green Chili", quantity: "2" },
        { name: "Curry Leaves", quantity: "8-10" }
        ],
        steps: [
        "Heat oil and add mustard seeds, curry leaves, green chilies.",
        "Add onions and sauté until golden.",
        "Add boiled mashed potatoes and turmeric, mix well.",
        "Spread dosa batter on tawa, add filling, fold and serve."
        ]
    },
    
    {
        name: "Chole Bhature",
        image: "https://thewhiskaddict.com/wp-content/uploads/2024/08/IMG_0727-4-scaled.jpg",
        ingredients: [
        { name: "Chickpeas", quantity: "1 cup, soaked overnight" },
        { name: "Onion", quantity: "2, chopped" },
        { name: "Tomato", quantity: "2, pureed" },
        { name: "Bhature Dough", quantity: "2 cups" },
        { name: "Chole Masala", quantity: "2 tbsp" }
        ],
        steps: [
        "Boil chickpeas until soft.",
        "Make masala with onion, tomato, and spices.",
        "Add boiled chickpeas and simmer.",
        "Roll bhature and deep fry until puffed.",
        "Serve hot with chole."
        ]
    },
    
    {
        name: "Paneer Butter Masala",
        image: "https://sandhyahariharan.co.uk/wp-content/uploads/2022/07/paneer-butter-masala-2.jpg",
        ingredients: [
        { name: "Paneer", quantity: "200 g" },
        { name: "Tomato", quantity: "3 large, pureed" },
        { name: "Onion", quantity: "1, chopped" },
        { name: "Butter", quantity: "3 tbsp" },
        { name: "Cream", quantity: "1/4 cup" }
        ],
        steps: [
        "Sauté onion, ginger, and garlic.",
        "Add tomato puree and cook until thick.",
        "Blend into a smooth gravy.",
        "Add butter, cream, and paneer cubes.",
        "Simmer and serve with naan."
        ]
    },
    
    {
        name: "Biryani",
        image: "https://ministryofcurry.com/wp-content/uploads/2024/06/chicken-biryani-5.jpg",
        ingredients: [
        { name: "Basmati Rice", quantity: "2 cups" },
        { name: "Mixed Veggies", quantity: "1 cup" },
        { name: "Yogurt", quantity: "1/2 cup" },
        { name: "Biryani Masala", quantity: "2 tbsp" },
        { name: "Saffron Milk", quantity: "2 tbsp" }
        ],
        steps: [
        "Parboil basmati rice and keep aside.",
        "Cook veggies with spices and yogurt.",
        "Layer rice and curry in a pot.",
        "Add saffron milk and ghee.",
        "Cover tightly and dum cook for 20 minutes."
        ]
    },
    
    {
        name: "Aloo Paratha",
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2020/08/aloo-paratha-recipe.jpg",
        ingredients: [
        { name: "Wheat Flour", quantity: "2 cups" },
        { name: "Potato", quantity: "3 boiled, mashed" },
        { name: "Green Chili", quantity: "2" },
        { name: "Coriander", quantity: "2 tbsp, chopped" },
        { name: "Butter", quantity: "For serving" }
        ],
        steps: [
        "Prepare wheat dough.",
        "Mix mashed potatoes with chili, coriander, and spices.",
        "Stuff inside dough ball and roll.",
        "Roast on tawa with ghee until golden.",
        "Serve with butter and curd."
        ]
    },
    
    {
        name: "Gulab Jamun",
        image: "https://prashantcorner.com/cdn/shop/files/DakGulabJamunSR-2.jpg?v=1718083866",
        ingredients: [
        { name: "Khoya", quantity: "1 cup" },
        { name: "Maida", quantity: "2 tbsp" },
        { name: "Sugar", quantity: "2 cups" },
        { name: "Cardamom", quantity: "4" },
        { name: "Oil", quantity: "For frying" }
        ],
        steps: [
        "Make smooth dough with khoya and maida.",
        "Roll small balls and fry until golden.",
        "Prepare sugar syrup with cardamom.",
        "Soak fried balls in warm syrup.",
        "Serve warm."
        ]
    },
    {
        name: "Idli Sambhar",
        image: "https://www.mapsofindia.com/ci-moi-images/my-india/Idli-Sambhar.jpg",
        ingredients: [
        { name: "Idli Batter", quantity: "3 cups" },
        { name: "Toor Dal", quantity: "1 cup" },
        { name: "Tamarind", quantity: "2 tbsp" },
        { name: "Sambhar Powder", quantity: "2 tbsp" },
        { name: "Vegetables", quantity: "1 cup, chopped" }
        ],
        steps: [
        "Steam idlis until soft and fluffy.",
        "Boil toor dal until mushy.",
        "Cook tamarind, sambhar powder, and vegetables with dal.",
        "Serve idli with hot sambhar and chutney."
        ]
    },
    
    {
        name: "Vada Pav",
        image: "https://culinaryshades.com/wp-content/uploads/2023/01/AF-Vada-Pav-main01-sqr.jpg",
        ingredients: [
        { name: "Pav Buns", quantity: "4" },
        { name: "Potato", quantity: "3 boiled" },
        { name: "Besan (Gram Flour)", quantity: "1 cup" },
        { name: "Garlic Chutney", quantity: "2 tbsp" },
        { name: "Green Chili", quantity: "2" }
        ],
        steps: [
        "Mash potatoes with spices and shape into balls.",
        "Dip balls in gram flour batter and deep fry.",
        "Slice pav, spread chutneys, insert vada.",
        "Serve with fried green chili."
        ]
    },
    
    {
        name: "Baingan Bharta",
        image: "https://www.vegrecipesofindia.com/wp-content/uploads/2021/06/baingan-bharta-2.jpg",
        ingredients: [
        { name: "Eggplant", quantity: "1 large" },
        { name: "Onion", quantity: "1, chopped" },
        { name: "Tomato", quantity: "1, chopped" },
        { name: "Green Chili", quantity: "1" },
        { name: "Coriander", quantity: "2 tbsp" }
        ],
        steps: [
        "Roast eggplant until skin is charred.",
        "Peel and mash the flesh.",
        "Cook with onion, tomato, and spices.",
        "Garnish with coriander and serve."
        ]
    },
    
    {
        name: "Pav Bhaji",
        image: "https://vegecravings.com/wp-content/uploads/2016/10/Pav-Bhaji-Recipe-Step-By-Step-Instructions-9.jpg",
        ingredients: [
        { name: "Mixed Vegetables", quantity: "2 cups" },
        { name: "Potato", quantity: "2 boiled" },
        { name: "Onion", quantity: "1, chopped" },
        { name: "Pav Buns", quantity: "4" },
        { name: "Pav Bhaji Masala", quantity: "2 tbsp" }
        ],
        steps: [
        "Boil and mash vegetables.",
        "Cook onion-tomato masala with pav bhaji spices.",
        "Add mashed veggies and butter.",
        "Serve with toasted pav and onion slices."
        ]
    },
    
    {
        name: "Butter Naan",
        image: "https://allwaysdelicious.com/wp-content/uploads/2022/04/garlic-butter-naan-4.jpg",
        ingredients: [
        { name: "All-purpose Flour", quantity: "2 cups" },
        { name: "Yogurt", quantity: "1/2 cup" },
        { name: "Milk", quantity: "1/2 cup" },
        { name: "Butter", quantity: "2 tbsp" },
        { name: "Baking Powder", quantity: "1 tsp" }
        ],
        steps: [
        "Prepare dough with flour, yogurt, milk, and baking powder.",
        "Rest for 2 hours.",
        "Roll naan and cook on tawa or tandoor.",
        "Brush with butter and serve hot."
        ]
    },
    
    {
        name: "Palak Paneer",
        image: "https://seitansociety.com/wp-content/uploads/2021/10/PalakPaneer1280x903.jpg",
        ingredients: [
        { name: "Spinach", quantity: "2 cups, blanched" },
        { name: "Paneer", quantity: "200 g" },
        { name: "Onion", quantity: "1, chopped" },
        { name: "Tomato", quantity: "1, chopped" },
        { name: "Cream", quantity: "2 tbsp" }
        ],
        steps: [
        "Blanch and puree spinach.",
        "Cook onion-tomato masala with spices.",
        "Add spinach puree and paneer.",
        "Finish with cream and serve."
        ]
    },
    
    {
        name: "Samosa",
        image: "https://vegecravings.com/wp-content/uploads/2017/03/Aloo-Samosa-Recipe-Step-By-Step-Instructions.jpg",
        ingredients: [
        { name: "All-purpose Flour", quantity: "2 cups" },
        { name: "Potato", quantity: "3 boiled" },
        { name: "Green Peas", quantity: "1/2 cup" },
        { name: "Spices", quantity: "As needed" },
        { name: "Oil", quantity: "For frying" }
        ],
        steps: [
        "Prepare dough with flour and oil.",
        "Make filling with potatoes, peas, and spices.",
        "Stuff into dough cones and seal.",
        "Deep fry until golden."
        ]
    },
    
    {
        name: "Kheer",
        image: "https://www.indianveggiedelight.com/wp-content/uploads/2017/08/rice-kheer-instant-pot-featured-image.jpg",
        ingredients: [
        { name: "Rice", quantity: "1/4 cup" },
        { name: "Milk", quantity: "1 liter" },
        { name: "Sugar", quantity: "1/2 cup" },
        { name: "Cardamom", quantity: "4" },
        { name: "Dry Fruits", quantity: "2 tbsp" }
        ],
        steps: [
        "Boil rice in milk until soft.",
        "Add sugar and cardamom.",
        "Cook until thickened.",
        "Garnish with dry fruits."
        ]
    },
    
    {
        name: "Jalebi",
        image: "https://greedyeats.com/wp-content/uploads/2024/10/Jalebi-Recipe-4.jpg",
        ingredients: [
        { name: "All-purpose Flour", quantity: "1 cup" },
        { name: "Yogurt", quantity: "2 tbsp" },
        { name: "Sugar", quantity: "2 cups" },
        { name: "Saffron", quantity: "a few strands" },
        { name: "Oil", quantity: "For frying" }
        ],
        steps: [
        "Ferment batter with flour and yogurt overnight.",
        "Pipe spirals into hot oil and fry.",
        "Dip in warm saffron sugar syrup.",
        "Serve hot and crisp."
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
