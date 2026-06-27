import { Clock, ChefHat, Flame, Users, ListChecks, ArrowRight } from 'lucide-react'

const difficultyColors = {
  easy: 'bg-green-100 text-green-700 border-green-200',
  medium: 'bg-amber-100 text-amber-700 border-amber-200',
  hard: 'bg-red-100 text-red-700 border-red-200',
}

const difficultyIcons = {
  easy: '🌿',
  medium: '🔥',
  hard: '💪',
}

export default function RecipeCard({ recipe }) {
  return (
    <div className="card-reveal w-full max-w-2xl">
      <div className="overflow-hidden rounded-2xl bg-white shadow-xl shadow-orange-100">
        {/* Hero section */}
        <div className="relative bg-gradient-to-br from-orange-400 via-amber-400 to-yellow-400 px-8 pb-8 pt-12">
          <div className="absolute -right-6 -top-6 text-8xl opacity-20">
            {difficultyIcons[recipe.difficulty] || '🍳'}
          </div>
          <h2 className="font-display text-3xl font-bold text-white drop-shadow-sm">
            {recipe.title}
          </h2>
        </div>

        {/* Meta bar */}
        <div className="-mt-5 mx-6 rounded-xl bg-white px-5 py-4 shadow-md">
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-1.5 text-stone-600">
              <Clock className="h-4 w-4 text-orange-400" />
              <span className="font-semibold text-stone-800">{recipe.prepTime + recipe.cookTime} min</span>
              <span className="text-stone-400">total</span>
            </div>
            <div className="h-4 w-px bg-stone-200" />
            <div className="flex items-center gap-1.5 text-stone-600">
              <ChefHat className="h-4 w-4 text-orange-400" />
              <span className="font-semibold text-stone-800">{recipe.prepTime} min</span>
              <span className="text-stone-400">prep</span>
            </div>
            <div className="h-4 w-px bg-stone-200" />
            <div className="flex items-center gap-1.5 text-stone-600">
              <Flame className="h-4 w-4 text-orange-400" />
              <span className="font-semibold text-stone-800">{recipe.cookTime} min</span>
              <span className="text-stone-400">cook</span>
            </div>
            <div className="h-4 w-px bg-stone-200" />
            <div className="flex items-center gap-1.5 text-stone-600">
              <Users className="h-4 w-4 text-orange-400" />
              <span className="font-semibold text-stone-800">{recipe.servings}</span>
              <span className="text-stone-400">servings</span>
            </div>
            <div className="ml-auto">
              <span className={`inline-block rounded-full border px-3 py-0.5 text-xs font-semibold uppercase tracking-wider ${difficultyColors[recipe.difficulty]}`}>
                {recipe.difficulty}
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 py-6 space-y-6">
          {/* Ingredients */}
          <div>
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-stone-800">
              <ListChecks className="h-5 w-5 text-orange-500" />
              Ingredients
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {recipe.ingredients.map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-stone-700">
                  <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-orange-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <hr className="border-stone-100" />

          {/* Instructions */}
          <div>
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-stone-800">
              <ArrowRight className="h-5 w-5 text-orange-500" />
              Instructions
            </h3>
            <ol className="mt-3 space-y-3">
              {recipe.instructions.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-600">
                    {i + 1}
                  </span>
                  <p className="pt-0.5 text-sm leading-relaxed text-stone-700">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
