import { useState } from 'react'

// Initial form data
const emptyFormData = {
  studentName: '',
  studentEmail: '',
  topic: 'React',
  rating: 0,
  feedback: '',
}

function Form() {
  // State management
  const [formData, setFormData] = useState(emptyFormData)
  const [feedbacks, setFeedbacks] = useState([])

  // Handle input changes
  const onChangeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  // Handle form submission
  const submitHandler = (e) => {
    e.preventDefault()

    // Rating validation
    if (formData.rating === 0) {
      alert('Please choose a rating.')
      return
    }

    // Feedback validation
    if (formData.feedback.trim().length < 5) {
      alert('Feedback must be at least 5 characters.')
      return
    }

    // Save feedback
    setFeedbacks([
      ...feedbacks,
      {
        ...formData,
        id: Date.now(),
      },
    ])

    // Reset form
    setFormData(emptyFormData)
  }

  return (
    <div className="mx-auto max-w-xl">

      {/* Feedback Form */}
      <div className="rounded-xl bg-white p-6 shadow-xl">

        <h2 className="mb-6 text-2xl font-bold text-gray-800">
          Feedback Form
        </h2>

        <form onSubmit={submitHandler} className="space-y-5">

          {/* Student Name */}
          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Student Name
            </label>

            <input
              type="text"
              name="studentName"
              value={formData.studentName}
              onChange={onChangeHandler}
              placeholder="Enter your name"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            />
          </div>

          {/* Student Email */}
          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Student Email
            </label>

            <input
              type="email"
              name="studentEmail"
              value={formData.studentEmail}
              onChange={onChangeHandler}
              placeholder="Enter your email"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            />
          </div>

          {/* Topic Dropdown */}
          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Select Topic
            </label>

            <select
              name="topic"
              value={formData.topic}
              onChange={onChangeHandler}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            >
              <option value="React">React</option>
              <option value="Javascript">Javascript</option>
              <option value="HTML">HTML</option>
              <option value="CSS">CSS</option>
            </select>
          </div>

          {/* Rating Buttons */}
          <div>
            <label className="mb-3 block font-semibold text-gray-700">
              Rate Your Experience
            </label>

            <div className="flex gap-3">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() =>
                    setFormData({
                      ...formData,
                      rating: num,
                    })
                  }
                  className={`h-12 w-12 rounded-lg border-2 font-bold transition ${
                    num <= formData.rating
                      ? 'border-orange-500 bg-orange-500 text-white'
                      : 'border-gray-300 text-gray-700 hover:border-orange-500'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>

            <p className="mt-2 text-sm text-gray-500">
              Selected Rating: {formData.rating}/5
            </p>
          </div>

          {/* Feedback Textarea */}
          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Your Feedback
            </label>

            <textarea
              name="feedback"
              value={formData.feedback}
              onChange={onChangeHandler}
              placeholder="Write your feedback here..."
              rows={4}
              required
              className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-orange-500 py-3 font-bold text-white transition hover:bg-orange-600 active:scale-95"
          >
            Submit Feedback
          </button>

        </form>
      </div>

      {/* Submitted Feedback List */}
      <div className="mt-8">

        <h2 className="mb-5 text-2xl font-bold text-gray-800">
          Submitted Feedback
        </h2>

        {feedbacks.length === 0 ? (
          <p className="rounded-lg bg-white p-5 text-center text-gray-500 shadow">
            No feedback submitted yet.
          </p>
        ) : (
          <div className="space-y-4">

            {feedbacks.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border-l-4 border-orange-500 bg-white p-5 shadow-md"
              >

                <div className="flex flex-wrap items-center justify-between gap-2">

                  <h3 className="text-lg font-bold text-gray-800">
                    {item.studentName}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {item.studentEmail}
                  </p>

                </div>

                <p className="mt-3 font-semibold text-orange-600">
                  {item.topic} — Rating: {item.rating}/5
                </p>

                <p className="mt-2 leading-relaxed text-gray-700">
                  {item.feedback}
                </p>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  )
}

export default Form