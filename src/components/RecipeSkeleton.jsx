import { ChefHat } from 'lucide-react'

export default function RecipeSkeleton() {
  return (
    <div className="w-full max-w-2xl">
      <div className="mb-6 flex flex-col items-center gap-3">
        <ChefHat className="h-10 w-10 text-orange-400 animate-bounce" />
        <div className="flex items-center gap-2 text-lg font-semibold text-orange-600">
          <span>Cooking up ideas</span>
          <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-orange-500" />
          <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-orange-500" />
          <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-orange-500" />
        </div>
        <p className="text-sm text-stone-400">Our AI chef is crafting your recipe...</p>
      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
        <div className="skeleton-shimmer h-48 w-full" />

        <div className="space-y-5 p-6">
          <div className="skeleton-shimmer h-8 w-3/4 rounded-lg" />

          <div className="flex gap-4">
            <div className="skeleton-shimmer h-5 w-20 rounded-full" />
            <div className="skeleton-shimmer h-5 w-20 rounded-full" />
            <div className="skeleton-shimmer h-5 w-20 rounded-full" />
          </div>

          <div className="space-y-2">
            <div className="skeleton-shimmer h-4 w-1/3 rounded" />
            <div className="flex flex-wrap gap-2">
              <div className="skeleton-shimmer h-8 w-24 rounded-full" />
              <div className="skeleton-shimmer h-8 w-28 rounded-full" />
              <div className="skeleton-shimmer h-8 w-20 rounded-full" />
              <div className="skeleton-shimmer h-8 w-32 rounded-full" />
            </div>
          </div>

          <div className="space-y-3">
            <div className="skeleton-shimmer h-4 w-1/4 rounded" />
            <div className="skeleton-shimmer h-4 w-full rounded" />
            <div className="skeleton-shimmer h-4 w-11/12 rounded" />
            <div className="skeleton-shimmer h-4 w-full rounded" />
            <div className="skeleton-shimmer h-4 w-3/4 rounded" />
          </div>
        </div>
      </div>
    </div>
  )
}
