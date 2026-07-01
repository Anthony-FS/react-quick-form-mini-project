import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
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
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-md flex-col gap-5 p-6"
    >
      <h1 className="text-2xl font-semibold">Movie Survey</h1>

    {/* name field */}
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm font-medium">
          Name
        </label>
        <Input
          id="name"
          type="text"
          placeholder="Please enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={!!errors.name}
        />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name}</p>
        )}
      </div>

    {/* email field */}
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <Input
          id="email"
          type="text"
          placeholder="example@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!errors.email}
        />
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email}</p>
        )}
      </div>

    {/* radio group for movies */}
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">Select a Movie</p>
        <RadioGroup value={movie} onValueChange={setMovie}>
          {movies.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <RadioGroupItem value={item.title} id={item.title} className="mt-1" />
              <Label htmlFor={item.title} className="flex flex-col gap-0.5">
                <span>{item.title} ({item.year})</span>
                <span className="text-sm font-normal text-muted-foreground">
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

    {/* moview review section */}
      <div className="flex flex-col gap-2">
        <label htmlFor="comment" className="text-sm font-medium">
          Movie Review
        </label>
        <Textarea
          id="comment"
          placeholder="Type your comment here..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          aria-invalid={!!errors.comment}
        />
        {errors.comment && (
          <p className="text-sm text-destructive">{errors.comment}</p>
        )}
      </div>

    {/* submit and reset buttons */}
      <div className="flex gap-3">
        <Button type="submit">Submit</Button>
        <Button type="button" variant="outline" onClick={handleReset}>
          Reset
        </Button>
      </div>
    </form>
  ) : (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4 p-6">
      <h1 className="text-2xl font-semibold">Movie Survey</h1>
      <p className="text-sm text-green-500">Survey submitted successfully!</p>
      <Button type="button" onClick={handleReset}>
        Take New Survey
      </Button>
    </div>
  )
}

export default MovieSurvey
