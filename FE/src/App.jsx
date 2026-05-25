import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import QuestionBank from './pages/QuestionBank'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/bank" element={<QuestionBank />} />
    </Routes>
  )
}

export default App
