import { Film } from "lucide-react"

function SurveyCard({ children }) {
  return (
    <div className="flex min-h-svh items-center justify-center bg-slate-100 px-4 py-8">
      <div className="mx-auto w-full max-w-md overflow-hidden rounded-xl bg-white shadow-lg">
        <div className="flex items-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-4">
          <Film className="size-6 shrink-0 text-white" />
          <h1 className="text-xl font-bold text-white">Movie Survey</h1>
        </div>
        {children}
      </div>
    </div>
  )
}

export default SurveyCard
