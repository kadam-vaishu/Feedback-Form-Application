import Form from './components/Form'

function App() {
  return (
    <div className="min-h-screen bg-orange-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-center text-3xl font-bold text-orange-700">
          Student Feedback Application
        </h1>

        <Form />
      </div>
    </div>
  )
}

export default App