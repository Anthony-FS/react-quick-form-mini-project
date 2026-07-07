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

export default validateForm
