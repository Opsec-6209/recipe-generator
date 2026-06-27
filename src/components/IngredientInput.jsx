import { useState } from 'react'
import { Plus } from 'lucide-react'
import IngredientTag from './IngredientTag'

export default function IngredientInput({ ingredients, onAdd, onRemove }) {
  const [value, setValue] = useState('')

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addIngredient()
    }
  }

  const addIngredient = () => {
    const trimmed = value.trim().toLowerCase()
    if (trimmed && !ingredients.includes(trimmed)) {
      onAdd(trimmed)
      setValue('')
    }
  }

  return (
    <div className="w-full max-w-2xl">
      <label className="mb-2 block text-sm font-semibold uppercase tracking-wider text-stone-500">
        What's in your kitchen?
      </label>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="e.g. chicken, garlic, pasta..."
            className="w-full rounded-xl border-2 border-orange-200 bg-white px-4 py-3 text-sm text-stone-800 placeholder-stone-400 shadow-sm outline-none transition-all duration-200 focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
          />
        </div>
        <button
          onClick={addIngredient}
          disabled={!value.trim()}
          className="flex items-center gap-1.5 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-orange-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus className="h-4 w-4" />
          Add
        </button>
      </div>

      {ingredients.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {ingredients.map((ing) => (
            <IngredientTag key={ing} ingredient={ing} onRemove={onRemove} />
          ))}
        </div>
      )}
    </div>
  )
}
