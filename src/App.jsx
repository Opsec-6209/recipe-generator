import { useState } from 'react'
import IngredientInput from './components/IngredientInput'
import GenerateButton from './components/GenerateButton'
import RecipeSkeleton from './components/RecipeSkeleton'
import RecipeCard from './components/RecipeCard'

const STAPLES = ['salt', 'pepper', 'olive oil', 'butter', 'garlic', 'onion']

function generateRecipe(userIngredients) {
  const allIngredients = [...new Set([...userIngredients, ...STAPLES])]

  const recipeTemplates = [
    {
      title: (ing) => `${ing[0].charAt(0).toUpperCase() + ing[0].slice(1)} & ${ing[1] || 'Herb'} Sauté`,
      prepTime: 10,
      cookTime: 20,
      difficulty: 'easy',
      servings: 2,
      instructions: (ing) => [
        `Dice the ${ing[1] || 'onion'} and mince the garlic.`,
        `Heat olive oil in a large pan over medium-high heat.`,
        `Season the ${ing[0]} with salt and pepper on both sides.`,
        `Sear the ${ing[0]} for 4-5 minutes per side until golden brown.`,
        `Add the diced ${ing[1] || 'onion'} and garlic to the pan, sauté for 3 minutes.`,
        `Deglaze with a splash of water or broth, scraping up the browned bits.`,
        `Reduce heat to low, cover, and simmer for 10 minutes.`,
        `Rest for 2 minutes before serving. Garnish with fresh herbs if available.`,
      ],
    },
    {
      title: (ing) => `One-Pan ${ing[0].charAt(0).toUpperCase() + ing[0].slice(1)} Bowl`,
      prepTime: 15,
      cookTime: 25,
      difficulty: 'easy',
      servings: 4,
      instructions: (ing) => [
        `Preheat your oven to 200°C (400°F).`,
        `Chop the ${ing[0]} and ${ing[1] || 'vegetables'} into bite-sized pieces.`,
        `Toss everything with olive oil, salt, pepper, and minced garlic on a baking sheet.`,
        `Spread in a single layer and roast for 20-25 minutes, flipping halfway through.`,
        `Meanwhile, prepare your base — rice, quinoa, or mixed greens work great.`,
        `Remove from oven when edges are caramelized and crispy.`,
        `Assemble the bowl: base first, then roasted ingredients on top.`,
        `Drizzle with pan juices and a squeeze of lemon if you have it.`,
      ],
    },
    {
      title: (ing) => `Rustic ${ing[0].charAt(0).toUpperCase() + ing[0].slice(1)} Stew`,
      prepTime: 15,
      cookTime: 35,
      difficulty: 'medium',
      servings: 4,
      instructions: (ing) => [
        `Heat butter and a splash of olive oil in a large pot over medium heat.`,
        `Sauté diced onion until translucent, about 5 minutes.`,
        `Add minced garlic and cook for 30 seconds until fragrant.`,
        `Add the ${ing[0]}, cut into chunks, and brown on all sides.`,
        `Stir in any additional ${ing[1] || 'vegetables'} and cook for 2 minutes.`,
        `Pour in enough water or broth to just cover the ingredients.`,
        `Bring to a boil, then reduce to a gentle simmer. Cover and cook for 30 minutes.`,
        `Season with salt and pepper to taste. Serve hot with crusty bread.`,
      ],
    },
    {
      title: (ing) => `Grilled ${ing[0].charAt(0).toUpperCase() + ing[0].slice(1)} with Herb Butter`,
      prepTime: 10,
      cookTime: 15,
      difficulty: 'medium',
      servings: 2,
      instructions: (ing) => [
        `Bring the ${ing[0]} to room temperature and pat dry with paper towels.`,
        `Season generously with salt and pepper on all sides.`,
        `Preheat a grill pan or outdoor grill to high heat.`,
        `Grill for 3-5 minutes per side depending on thickness, until nice char marks form.`,
        `Meanwhile, soften butter and mix with minced garlic and chopped herbs.`,
        `Let the ${ing[0]} rest for 5 minutes after cooking.`,
        `Top with the herb-garlic butter and let it melt over the surface.`,
        `Slice against the grain and serve immediately.`,
      ],
    },
    {
      title: (ing) => `Spicy ${ing[0].charAt(0).toUpperCase() + ing[0].slice(1)} Stir-Fry`,
      prepTime: 15,
      cookTime: 10,
      difficulty: 'easy',
      servings: 2,
      instructions: (ing) => [
        `Slice the ${ing[0]} into thin, uniform strips for even cooking.`,
        `Prep all ingredients before you start — stir-frying moves fast.`,
        `Heat a wok or large skillet over high heat until smoking. Add olive oil.`,
        `Add the ${ing[0]} and stir-fry for 2-3 minutes. Remove and set aside.`,
        `Add minced garlic and sliced ${ing[1] || 'onion'} to the pan, stir-fry for 1 minute.`,
        `Return the ${ing[0]} to the pan and toss everything together.`,
        `Season with salt, pepper, and a pinch of chili flakes for heat.`,
        `Serve immediately over steamed rice or noodles.`,
      ],
    },
    {
      title: (ing) => `${ing[0].charAt(0).toUpperCase() + ing[0].slice(1)} & ${ing[1] ? ing[1].charAt(0).toUpperCase() + ing[1].slice(1) : 'Veggie'} Pasta`,
      prepTime: 10,
      cookTime: 20,
      difficulty: 'easy',
      servings: 3,
      instructions: (ing) => [
        `Bring a large pot of salted water to a boil for pasta.`,
        `Cook your pasta of choice according to package directions. Reserve 1 cup of pasta water.`,
        `While pasta cooks, heat olive oil in a large skillet over medium heat.`,
        `Sauté minced garlic until fragrant, about 30 seconds.`,
        `Add the ${ing[0]}, cut into bite-sized pieces, and cook until done.`,
        `Toss in any additional ${ing[1] || 'vegetables'} and cook for 2-3 more minutes.`,
        `Add the drained pasta to the skillet with a splash of reserved pasta water.`,
        `Toss well, season with salt and pepper, and serve with grated cheese if desired.`,
      ],
    },
    {
      title: (ing) => `Hearty ${ing[0].charAt(0).toUpperCase() + ing[0].slice(1)} Soup`,
      prepTime: 15,
      cookTime: 30,
      difficulty: 'medium',
      servings: 6,
      instructions: (ing) => [
        `Heat olive oil in a large soup pot over medium heat.`,
        `Sauté diced onion until softened, about 4 minutes. Add minced garlic and cook 1 minute.`,
        `Add the diced ${ing[0]} and cook for 5 minutes, stirring occasionally.`,
        `Add any additional ${ing[1] || 'vegetables'} and stir to combine.`,
        `Pour in enough broth or water to cover everything by an inch.`,
        `Add salt and pepper. Bring to a boil, then simmer for 25-30 minutes until tender.`,
        `Use an immersion blender to partially blend for a creamy texture, or leave chunky.`,
        `Adjust seasoning and serve hot with crusty bread.`,
      ],
    },
    {
      title: (ing) => `Creamy ${ing[0].charAt(0).toUpperCase() + ing[0].slice(1)} Bake`,
      prepTime: 20,
      cookTime: 30,
      difficulty: 'medium',
      servings: 4,
      instructions: (ing) => [
        `Preheat your oven to 180°C (350°F).`,
        `Arrange the ${ing[0]} in a greased baking dish.`,
        `In a pan, melt butter and sauté minced onion and garlic until soft.`,
        `Make a simple sauce: stir in a bit of flour, then gradually whisk in milk or broth.`,
        `Add any ${ing[1] || 'additional ingredients'} and season with salt and pepper.`,
        `Pour the sauce evenly over the ${ing[0]} in the baking dish.`,
        `Bake for 25-30 minutes until bubbling and golden on top.`,
        `Let rest for 5 minutes before serving.`,
      ],
    },
    {
      title: (ing) => `Honey-Glazed ${ing[0].charAt(0).toUpperCase() + ing[0].slice(1)}`,
      prepTime: 10,
      cookTime: 20,
      difficulty: 'easy',
      servings: 2,
      instructions: (ing) => [
        `Preheat your oven to 200°C (400°F) or prepare a grill pan.`,
        `Pat the ${ing[0]} dry and season with salt and pepper.`,
        `Make the glaze: mix olive oil with a drizzle of honey and minced garlic.`,
        `Brush the glaze generously over the ${ing[0]}.`,
        `Cook for 15-20 minutes, basting with additional glaze halfway through.`,
        `If you have ${ing[1] || 'any vegetables'}, toss them in the same glaze and cook alongside.`,
        `The ${ing[0]} is done when caramelized and cooked through.`,
        `Rest briefly, then serve with the pan drippings spooned over top.`,
      ],
    },
    {
      title: (ing) => `${ing[0].charAt(0).toUpperCase() + ing[0].slice(1)} Tacos`,
      prepTime: 15,
      cookTime: 10,
      difficulty: 'easy',
      servings: 4,
      instructions: (ing) => [
        `Prepare the ${ing[0]} — dice it into small, bite-sized pieces.`,
        `Heat olive oil in a skillet over medium-high heat.`,
        `Cook the ${ing[0]} with minced garlic, salt, and pepper until done.`,
        `Warm up your tortillas in a dry pan or directly over a gas flame.`,
        `Chop any ${ing[1] || 'fresh toppings'} you have on hand.`,
        `Assemble the tacos: start with the ${ing[0]}, then add your toppings.`,
        `Squeeze fresh lime juice over the top if you have it.`,
        `Serve immediately while everything is warm and fresh.`,
      ],
    },
  ]

  const template = recipeTemplates[Math.floor(Math.random() * recipeTemplates.length)]
  const title = template.title(userIngredients)

  const extraStaples = [
    ...(Math.random() > 0.5 ? ['lemon juice'] : ['lime juice']),
    ...(Math.random() > 0.5 ? ['red pepper flakes'] : ['paprika']),
    ...(Math.random() > 0.3 ? ['fresh parsley'] : ['fresh basil']),
    ...(Math.random() > 0.4 ? ['grated parmesan'] : []),
  ]

  return {
    title,
    prepTime: template.prepTime,
    cookTime: template.cookTime,
    difficulty: template.difficulty,
    servings: template.servings,
    ingredients: [...allIngredients.map((i) => i.charAt(0).toUpperCase() + i.slice(1)), ...extraStaples],
    instructions: template.instructions(userIngredients),
  }
}

export default function App() {
  const [ingredients, setIngredients] = useState([])
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleAdd = (ingredient) => {
    setIngredients((prev) => [...prev, ingredient])
  }

  const handleRemove = (ingredient) => {
    setIngredients((prev) => prev.filter((i) => i !== ingredient))
  }

  const handleGenerate = () => {
    if (ingredients.length === 0) return
    setLoading(true)
    setRecipe(null)

    setTimeout(() => {
      const generated = generateRecipe(ingredients)
      setRecipe(generated)
      setLoading(false)
    }, 3000)
  }

  const handleReset = () => {
    setRecipe(null)
  }

  return (
    <div className="flex min-h-screen flex-col items-center bg-orange-50 px-4 py-8 sm:py-12">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="mb-2 flex items-center justify-center gap-2">
          <span className="text-4xl">🍳</span>
          <h1 className="font-display text-3xl font-extrabold text-stone-800 sm:text-4xl">
            AI Recipe Generator
          </h1>
        </div>
        <p className="text-sm text-stone-500">
          Tell us what you have, and we'll whip up something delicious.
        </p>
      </div>

      {/* Input section — hidden when recipe is shown */}
      {!recipe && (
        <>
          <IngredientInput
            ingredients={ingredients}
            onAdd={handleAdd}
            onRemove={handleRemove}
          />

          {ingredients.length > 0 && !loading && (
            <div className="card-reveal mt-6">
              <GenerateButton
                onClick={handleGenerate}
                disabled={ingredients.length === 0}
              />
            </div>
          )}
        </>
      )}

      {/* Loading state */}
      {loading && (
        <div className="mt-8">
          <RecipeSkeleton />
        </div>
      )}

      {/* Recipe result */}
      {recipe && !loading && (
        <div className="mt-2">
          <RecipeCard recipe={recipe} />
          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={handleReset}
              className="rounded-xl border-2 border-orange-200 px-6 py-2.5 text-sm font-semibold text-orange-600 transition-all hover:bg-orange-100 active:scale-95"
            >
              Start Over
            </button>
            <button
              onClick={() => {
                handleReset()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="rounded-xl bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-orange-600 active:scale-95"
            >
              New Recipe
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <p className="mt-auto pt-12 text-xs text-stone-400">
        Recipes are AI-generated for inspiration — adjust cooking times as needed.
      </p>
    </div>
  )
}
