import { Sparkles } from 'lucide-react'

export default function GenerateButton({ onClick, disabled, loading }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-orange-200 transition-all duration-300 hover:shadow-xl hover:shadow-orange-300 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60"
    >
      <span className="relative z-10 flex items-center gap-2">
        <Sparkles className={`h-5 w-5 ${loading ? 'animate-spin-slow' : 'group-hover:animate-spin-slow'}`} />
        {loading ? 'Cooking up ideas...' : 'Generate Recipe'}
      </span>
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700" />
    </button>
  )
}
