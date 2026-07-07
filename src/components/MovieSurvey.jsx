import { useState } from "react"
import { CircleCheck, RotateCcw, Send } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import SurveyCard from "@/components/SurveyCard"
import movies from "@/data/movies"
import validateForm from "@/utils/validation"
import "./MovieSurvey.css"

function FieldLabel({ htmlFor, children, required = false }) {
  return (
    <label htmlFor={htmlFor} className="survey-label">
      {children}
      {required && <span className="survey-label__required"> *</span>}
    </label>
  )
}

function MovieSurvey() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    movie: "",
    comment: "",
  })
  const [errors, setErrors] = useState({})
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleChange = (eOrField, value) => {
    if (typeof eOrField === "string") {
      setFormData((prev) => ({ ...prev, [eOrField]: value }))
      return
    }

    const { name, value: fieldValue } = eOrField.target
    setFormData((prev) => ({ ...prev, [name]: fieldValue }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const validationErrors = validateForm(formData)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setErrors({})
    setSubmitSuccess(true)
    console.log(formData)
  }

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      movie: "",
      comment: "",
    })
    setErrors({})
    setSubmitSuccess(false)
  }

  const { name, email, movie, comment } = formData

  return !submitSuccess ? (
    <SurveyCard>
      <form onSubmit={handleSubmit} className="survey-form">
        <div className="survey-field">
          <FieldLabel htmlFor="name" required>
            Name:
          </FieldLabel>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="Please enter your name."
            value={name}
            onChange={handleChange}
            aria-invalid={!!errors.name}
            className="survey-input"
          />
          {errors.name && <p className="survey-error">{errors.name}</p>}
        </div>

        <div className="survey-field">
          <FieldLabel htmlFor="email" required>
            Email:
          </FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="example@email.com"
            value={email}
            onChange={handleChange}
            aria-invalid={!!errors.email}
            className="survey-input"
          />
          {errors.email && <p className="survey-error">{errors.email}</p>}
        </div>

        <div className="survey-field survey-field--movies">
          <p className="survey-label">Choose your favorite movie:</p>
          <RadioGroup
            value={movie}
            onValueChange={(value) => handleChange("movie", value)}
            className="survey-movie-list"
          >
            {movies.map((item) => (
              <div key={item.title} className="survey-movie-option">
                <RadioGroupItem
                  value={item.title}
                  id={item.title}
                  className="survey-movie-radio"
                />
                <Label htmlFor={item.title} className="survey-movie-label">
                  <span className="survey-movie-title">
                    {item.title} ({item.year})
                  </span>
                  <span className="survey-movie-director">
                    Director: {item.director}
                  </span>
                </Label>
              </div>
            ))}
          </RadioGroup>
          {errors.movie && <p className="survey-error">{errors.movie}</p>}
        </div>

        <div className="survey-field">
          <FieldLabel htmlFor="comment">Movie review:</FieldLabel>
          <Textarea
            id="comment"
            name="comment"
            placeholder="Type your comment here..."
            value={comment}
            onChange={handleChange}
            aria-invalid={!!errors.comment}
            className="survey-textarea"
          />
          {errors.comment && <p className="survey-error">{errors.comment}</p>}
        </div>

        <div className="survey-actions">
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            className="survey-reset-btn"
          >
            <RotateCcw className="survey-icon" />
            Reset
          </Button>
          <Button type="submit" className="survey-submit-btn">
            <Send className="survey-icon" />
            Submit survey
          </Button>
        </div>
      </form>
    </SurveyCard>
  ) : (
    <SurveyCard>
      <div className="survey-success">
        <div className="survey-success-box">
          <div className="survey-success-header">
            <CircleCheck className="survey-success-icon" />
            <p className="survey-success-title">Survey submitted successfully!</p>
          </div>

          <div className="survey-success-details">
            <div className="survey-success-row">
              <span className="survey-success-label">name:</span>
              <span className="survey-success-value">{name}</span>
            </div>
            <div className="survey-success-row">
              <span className="survey-success-label">Email:</span>
              <span className="survey-success-value">{email}</span>
            </div>
            <div className="survey-success-row">
              <span className="survey-success-label">Selected movie:</span>
              <span className="survey-success-movie">{movie}</span>
            </div>

            <hr className="survey-success-divider" />

            <div className="survey-success-row">
              <span className="survey-success-label">comment:</span>
              <div className="survey-success-comment">{comment}</div>
            </div>
          </div>
        </div>

        <Button type="button" onClick={handleReset} className="survey-new-btn">
          <RotateCcw className="survey-icon" />
          Take a new survey.
        </Button>
      </div>
    </SurveyCard>
  )
}

export default MovieSurvey
