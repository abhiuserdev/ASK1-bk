import { useState, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { findLocalAnswer, fetchWikipedia } from '../data/knowledgeBase'

function escapeHtml(text) {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}

function QuestionBank() {
  const [mode, setMode] = useState('ask')
  const [questionInput, setQuestionInput] = useState('')
  const [manualQuestion, setManualQuestion] = useState('')
  const [manualAnswer, setManualAnswer] = useState('')
  const [currentQA, setCurrentQA] = useState({ question: '', answer: '', source: '' })
  const [showAnswerCard, setShowAnswerCard] = useState(false)
  const [loading, setLoading] = useState(false)
  const [items, setItems] = useState([])

  const questionInputRef = useRef(null)
  const manualQuestionRef = useRef(null)

  const handleAsk = useCallback(async () => {
    const qText = questionInput.trim()
    if (!qText) return

    setLoading(true)
    setShowAnswerCard(false)

    const localAnswer = findLocalAnswer(qText)
    if (localAnswer) {
      setCurrentQA({ question: qText, answer: localAnswer, source: 'Knowledge Base' })
      setShowAnswerCard(true)
      setLoading(false)
      return
    }

    try {
      const wikiAnswer = await fetchWikipedia(qText)
      if (wikiAnswer) {
        setCurrentQA({ question: qText, answer: wikiAnswer, source: 'Wikipedia' })
      } else {
        setCurrentQA({ question: qText, answer: "Sorry, I couldn't find an answer for that. Try rephrasing or add it manually!", source: '' })
      }
    } catch (e) {
      setCurrentQA({ question: qText, answer: "Sorry, I couldn't find an answer for that. Try rephrasing or add it manually!", source: '' })
    }

    setShowAnswerCard(true)
    setLoading(false)
  }, [questionInput])

  const handleSaveManual = useCallback(() => {
    const qText = manualQuestion.trim()
    const aText = manualAnswer.trim()

    if (!qText || !aText) {
      alert('Please enter both question and answer.')
      return
    }

    setItems(prev => [...prev, { id: Date.now(), question: qText, answer: aText }])
    setManualQuestion('')
    setManualAnswer('')
  }, [manualQuestion, manualAnswer])

  const handleAddToBank = useCallback(() => {
    if (!currentQA.question || !currentQA.answer) return
    setItems(prev => [...prev, { id: Date.now(), question: currentQA.question, answer: currentQA.answer }])
    setShowAnswerCard(false)
    setQuestionInput('')
  }, [currentQA])

  const handleDelete = useCallback((id) => {
    setItems(prev => prev.filter(item => item.id !== id))
  }, [])

  const handleKeyPressAsk = (e) => {
    if (e.key === 'Enter') handleAsk()
  }

  const handleKeyPressManual = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSaveManual()
    }
  }

  return (
    <div className="bank-page">
      <div className="floating-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
      </div>

      <Link to="/" className="back-btn">&larr; Back</Link>
      <h1 className="bank-title">Question Bank</h1>

      <div className="top-section">
        <button
          className={`top-btn ask-mode-btn ${mode === 'ask' ? 'active' : ''}`}
          onClick={() => setMode('ask')}
        >
          Ask AI
        </button>
        <button
          className={`top-btn add-mode-btn ${mode === 'add' ? 'active' : ''}`}
          onClick={() => setMode('add')}
        >
          + Add New Item
        </button>
      </div>

      {mode === 'ask' && (
        <div className="card" id="askCard">
          <input
            type="text"
            id="questionInput"
            placeholder="Ask anything..."
            value={questionInput}
            onChange={(e) => setQuestionInput(e.target.value)}
            onKeyPress={handleKeyPressAsk}
            ref={questionInputRef}
          />
          <button id="askBtn" onClick={handleAsk} disabled={loading}>
            {loading ? <><span className="spinner"></span>Finding answer...</> : 'Ask'}
          </button>
        </div>
      )}

      {mode === 'add' && (
        <div className="card" id="addCard">
          <label className="form-label">Question</label>
          <input
            type="text"
            id="manualQuestion"
            placeholder="Type your question here..."
            value={manualQuestion}
            onChange={(e) => setManualQuestion(e.target.value)}
            ref={manualQuestionRef}
          />
          <label className="form-label">Answer</label>
          <textarea
            id="manualAnswer"
            placeholder="Type the answer here..."
            value={manualAnswer}
            onChange={(e) => setManualAnswer(e.target.value)}
            onKeyPress={handleKeyPressManual}
          />
          <button className="save-btn" onClick={handleSaveManual}>Save</button>
        </div>
      )}

      {showAnswerCard && mode === 'ask' && (
        <div className="card answer-card" id="answerCard">
          <div className="q-label">Question</div>
          <div className="q-text">{currentQA.question}</div>
          <div className="a-label">Answer</div>
          <div className="a-text">{currentQA.answer}</div>
          {currentQA.source && <div className="a-source">Source: {currentQA.source}</div>}
          <button className="add-bank-btn" onClick={handleAddToBank}>+ Add to Bank</button>
        </div>
      )}

      {items.length > 0 && (
        <div className="stats-bar" id="statsBar">
          <span><strong>{items.length}</strong> questions saved</span>
        </div>
      )}

      <ul className="question-list" id="questionList">
        {items.map((item, index) => (
          <li className="question-item" key={item.id}>
            <div className="question-text">
              <strong>Q{index + 1}.</strong> {escapeHtml(item.question)}
            </div>
            <div className="answer-text">
              <strong>Ans:</strong> {escapeHtml(item.answer)}
            </div>
            <div className="item-footer">
              <button className="delete-btn" onClick={() => handleDelete(item.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>

      {items.length === 0 && (
        <p className="empty-msg" id="emptyMsg">No questions saved yet. Ask something or add a new item!</p>
      )}
    </div>
  )
}

export default QuestionBank
