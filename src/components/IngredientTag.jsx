import { X } from 'lucide-react'

export default function IngredientTag({ ingredient, onRemove }) {
  return (
    <span className="tag-enter inline-flex items-center gap-1.5 rounded-full border border-orange-300 bg-orange-100 px-3.5 py-1.5 text-sm font-medium text-orange-800 shadow-sm transition-all duration-200 hover:shadow-md">
      {ingredient}
      <button
        onClick={() => onRemove(ingredient)}
        className="ml-0.5 rounded-full p-0.5 text-orange-500 transition-colors hover:bg-orange-200 hover:text-orange-700"
        aria-label={`Remove ${ingredient}`}
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </span>
  )
}
