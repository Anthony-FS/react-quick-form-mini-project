import { useState } from "react"
import { CircleCheck, RotateCcw, Send } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import SurveyCard from "@/components/SurveyCard"
import movies from "@/data/movies"

function validateForm({ name, email, movie, comment }) {
  const errors = {}

  if (!name.trim()) {
    errors.name = "Please enter your name."
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!email.trim()) {
    errors.email = "Please enter your email."
  } else if (!emailRegex.test(email)) {
    errors.email = "Please enter a valid email address."
  }

  if (!movie) {
    errors.movie = "Please select a movie."
  }

  if (!comment.trim()) {
    errors.comment = "Please enter your review."
  }

  return errors
}

function FieldLabel({ htmlFor, children, required = false }) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-medium text-slate-800">
      {children}
      {required && <span className="text-red-500"> *</span>}
    </label>
  )
}

function MovieSurvey() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [movie, setMovie] = useState("")
  const [comment, setComment] = useState("")
  const [errors, setErrors] = useState({})
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    const validationErrors = validateForm({ name, email, movie, comment })

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setErrors({})
    setSubmitSuccess(true)
    console.log({ name, email, movie, comment })
  }

  const handleReset = () => {
    setName("")
    setEmail("")
    setMovie("")
    setComment("")
    setErrors({})
    setSubmitSuccess(false)
  }

  return !submitSuccess ? (
    <SurveyCard>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-6">
        <div className="flex flex-col gap-2">
          <FieldLabel htmlFor="name" required>
            Name:
          </FieldLabel>
          <Input
            id="name"
            type="text"
            placeholder="Please enter your name."
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={!!errors.name}
            className="h-10 border-slate-200 bg-white"
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <FieldLabel htmlFor="email" required>
            Email:
          </FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="example@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
            className="h-10 border-slate-200 bg-white"
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email}</p>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-slate-800">
            Choose your favorite movie:
          </p>
          <RadioGroup value={movie} onValueChange={setMovie} className="gap-3">
            {movies.map((item) => (
              <div key={item.title} className="flex items-center gap-3">
                <RadioGroupItem
                  value={item.title}
                  id={item.title}
                  className="shrink-0 border-slate-300"
                />
                <Label
                  htmlFor={item.title}
                  className="flex cursor-pointer flex-col items-start gap-0.5 leading-normal font-normal"
                >
                  <span className="font-medium text-slate-800">
                    {item.title} ({item.year})
                  </span>
                  <span className="text-sm font-normal text-slate-500">
                    Director: {item.director}
                  </span>
                </Label>
              </div>
            ))}
          </RadioGroup>
          {errors.movie && (
            <p className="text-sm text-destructive">{errors.movie}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <FieldLabel htmlFor="comment">Movie review:</FieldLabel>
          <Textarea
            id="comment"
            placeholder="Type your comment here..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            aria-invalid={!!errors.comment}
            className="min-h-32 resize-y border-slate-200 bg-white"
          />
          {errors.comment && (
            <p className="text-sm text-destructive">{errors.comment}</p>
          )}
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-5">
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            className="border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="size-4" />
            Reset
          </Button>
          <Button
            type="submit"
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700"
          >
            <Send className="size-4" />
            Submit survey
          </Button>
        </div>
      </form>
    </SurveyCard>
  ) : (
    <SurveyCard>
      <div className="flex flex-col gap-4 p-6">
        <div className="rounded-lg border border-green-200 bg-green-50 p-5">
          <div className="mb-5 flex items-center gap-2 text-green-800">
            <CircleCheck className="size-5 shrink-0 text-green-600" />
            <p className="font-semibold">Survey submitted successfully!</p>
          </div>

          <div className="space-y-3 text-sm">
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <span className="text-slate-500">name:</span>
              <span className="text-slate-900">{name}</span>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <span className="text-slate-500">Email:</span>
              <span className="text-slate-900">{email}</span>
            </div>
            <div className="grid grid-cols-[140px_1fr] gap-2">
              <span className="text-slate-500">Selected movie:</span>
              <span className="font-medium text-purple-600">{movie}</span>
            </div>

            <hr className="border-green-200" />

            <div className="grid grid-cols-[140px_1fr] gap-2">
              <span className="text-slate-500">comment:</span>
              <div className="rounded-md border border-slate-200 bg-white px-3 py-2 text-slate-900">
                {comment}
              </div>
            </div>
          </div>
        </div>

        <Button
          type="button"
          onClick={handleReset}
          className="w-full bg-slate-900 text-white hover:bg-slate-800"
        >
          <RotateCcw className="size-4" />
          Take a new survey.
        </Button>
      </div>
    </SurveyCard>
  )
}

export default MovieSurvey
