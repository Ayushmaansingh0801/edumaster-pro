import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import axios from 'axios'
import { API_BASE_URL } from '../../services/api'
import { 
  ClockIcon, 
  ChevronLeftIcon, 
  ChevronRightIcon, 
  CheckCircleIcon,
  ExclamationCircleIcon,
  TrophyIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline'

const TestAttempt = () => {
  const { testId } = useParams()
  const navigate = useNavigate()
  const { user, token } = useSelector((state) => state.auth)
  
  const [test, setTest] = useState(null)
  const [questions, setQuestions] = useState([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({}) // { questionId: selectedOptionIndex }
  const [timeLeft, setTimeLeft] = useState(0)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [score, setScore] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => {
    const fetchTestData = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/tests/${testId}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        setTest(res.data)
        setQuestions(res.data.questions)
        setTimeLeft(res.data.duration * 60) // Duration in seconds
      } catch (error) {
        console.error("Error fetching test:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchTestData()
  }, [testId, token])

  useEffect(() => {
    if (timeLeft > 0 && !isSubmitted) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleSubmit()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(timerRef.current)
  }, [timeLeft, isSubmitted])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleOptionSelect = (optionIndex) => {
    if (isSubmitted) return
    setAnswers({
      ...answers,
      [questions[currentQuestionIndex].id]: optionIndex
    })
  }

  const handleSubmit = async () => {
    if (isSubmitted) return
    setIsSubmitted(true)
    clearInterval(timerRef.current)

    // Calculate score
    let correctCount = 0
    questions.forEach(q => {
      if (answers[q.id] === q.correct_option) {
        correctCount++
      }
    })
    const finalScore = (correctCount / questions.length) * 100
    setScore(finalScore)

    // Send results to backend
    try {
      await axios.post(`${API_BASE_URL}/tests/${testId}/submit`, {
        score: finalScore,
        answers: answers
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
    } catch (error) {
      console.error("Error submitting test results:", error)
    }
  }

  if (loading) return <div className="p-8 text-center">Loading test...</div>
  if (!test) return <div className="p-8 text-center text-red-500">Test not found.</div>

  const currentQuestion = questions[currentQuestionIndex]

  if (isSubmitted) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-12 shadow-2xl border border-gray-100 dark:border-gray-700">
          <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mx-auto mb-8">
            <TrophyIcon className="w-12 h-12" />
          </div>
          <h1 className="text-4xl font-black mb-4">Test Submitted!</h1>
          <p className="text-xl text-gray-500 mb-8">You have successfully completed {test.title}</p>
          
          <div className="grid grid-cols-3 gap-6 mb-12">
            <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
              <div className="text-3xl font-bold text-primary">{score.toFixed(1)}%</div>
              <div className="text-sm text-gray-500">Total Score</div>
            </div>
            <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
              <div className="text-3xl font-bold text-green-500">
                {questions.filter(q => answers[q.id] === q.correct_option).length}
              </div>
              <div className="text-sm text-gray-500">Correct</div>
            </div>
            <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
              <div className="text-3xl font-bold text-red-500">
                {questions.length - questions.filter(q => answers[q.id] === q.correct_option).length}
              </div>
              <div className="text-sm text-gray-500">Incorrect</div>
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => navigate('/student/tests')}
              className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-bold py-4 rounded-xl transition-all"
            >
              Back to Tests
            </button>
            <button 
              onClick={() => window.location.reload()}
              className="flex-1 bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl transition-all"
            >
              Review Answers
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header with Timer */}
      <div className="flex items-center justify-between mb-8 sticky top-0 bg-gray-50 dark:bg-gray-950 py-4 z-10">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mr-3">
            <AcademicCapIcon className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">{test.title}</h1>
            <p className="text-sm text-gray-500">Question {currentQuestionIndex + 1} of {questions.length}</p>
          </div>
        </div>
        
        <div className={`flex items-center px-6 py-2 rounded-full border-2 font-mono text-xl font-bold transition-colors ${
          timeLeft < 300 ? 'border-red-500 text-red-500 animate-pulse' : 'border-gray-200 dark:border-gray-700'
        }`}>
          <ClockIcon className="w-6 h-6 mr-2" /> {formatTime(timeLeft)}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left: Question Area */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-800 mb-6">
            <div className="text-lg font-medium text-gray-900 dark:text-white mb-8 leading-relaxed">
              <span className="text-primary font-bold mr-2">Q{currentQuestionIndex + 1}.</span>
              {currentQuestion?.text}
            </div>

            <div className="space-y-4">
              {currentQuestion?.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleOptionSelect(index)}
                  className={`w-full flex items-center p-4 rounded-2xl border-2 transition-all ${
                    answers[currentQuestion.id] === index 
                      ? 'border-primary bg-primary/5' 
                      : 'border-gray-100 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center font-bold mr-4 transition-colors ${
                    answers[currentQuestion.id] === index 
                      ? 'bg-primary text-white' 
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-500'
                  }`}>
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span className="flex-1 text-left font-medium">{option}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button 
              disabled={currentQuestionIndex === 0}
              onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
              className="flex items-center px-6 py-3 rounded-xl border border-gray-200 dark:border-gray-700 disabled:opacity-30 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all font-medium"
            >
              <ChevronLeftIcon className="w-5 h-5 mr-2" /> Previous
            </button>
            
            {currentQuestionIndex === questions.length - 1 ? (
              <button 
                onClick={handleSubmit}
                className="px-10 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl transition-all flex items-center"
              >
                Submit Test <CheckCircleIcon className="w-5 h-5 ml-2" />
              </button>
            ) : (
              <button 
                onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
                className="flex items-center px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl font-medium transition-all"
              >
                Next Question <ChevronRightIcon className="w-5 h-5 ml-2" />
              </button>
            )}
          </div>
        </div>

        {/* Right: Question Navigator */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 sticky top-28">
            <h3 className="font-bold mb-6 flex items-center text-gray-900 dark:text-white">
              <ExclamationCircleIcon className="w-5 h-5 mr-2 text-primary" /> Progress
            </h3>
            
            <div className="grid grid-cols-5 gap-3">
              {questions.map((q, index) => (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestionIndex(index)}
                  className={`w-full aspect-square rounded-lg flex items-center justify-center text-sm font-bold transition-all ${
                    currentQuestionIndex === index 
                      ? 'ring-2 ring-primary ring-offset-2 dark:ring-offset-gray-900' 
                      : ''
                  } ${
                    answers[q.id] !== undefined 
                      ? 'bg-primary text-white' 
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            <div className="mt-8 space-y-3 pt-8 border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center text-xs text-gray-500 uppercase tracking-widest font-bold">Legend</div>
              <div className="flex items-center text-sm">
                <div className="w-4 h-4 rounded bg-primary mr-3"></div> Answered
              </div>
              <div className="flex items-center text-sm">
                <div className="w-4 h-4 rounded bg-gray-100 dark:bg-gray-800 mr-3"></div> Unanswered
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TestAttempt
