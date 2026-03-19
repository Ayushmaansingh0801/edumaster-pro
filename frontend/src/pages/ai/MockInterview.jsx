import React, { useState, useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import axios from 'axios'
import { AI_SERVICE_URL } from '../../services/api'
import { 
  MicrophoneIcon, 
  StopIcon, 
  SparklesIcon, 
  ChatBubbleLeftRightIcon,
  AcademicCapIcon,
  ChartBarIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline'

const MockInterview = () => {
  const { user, token } = useSelector((state) => state.auth)
  const [topic, setTopic] = useState('')
  const [isStarted, setIsStarted] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const chatEndRef = useRef(null)

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const startInterview = async (e) => {
    e.preventDefault()
    if (!topic.trim()) return
    setIsStarted(true)
    setLoading(true)
    
    // Initial AI message
    const initialMessage = {
      role: 'ai',
      content: `Hello ${user?.name}! I am your AI interviewer for ${topic}. Let's begin. First, tell me briefly about your background and why you are interested in this field?`
    }
    setMessages([initialMessage])
    setLoading(false)
  }

  const handleSend = async (e) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMsg = { role: 'user', content: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      // Calling our AI service for the next question
      const res = await axios.post(`${AI_SERVICE_URL}/solve`, {
        question: input,
        context: `Interview for ${topic}. Previous messages: ${JSON.stringify(messages.slice(-3))}`
      })
      
      const aiMsg = { role: 'ai', content: res.data.solution || res.data.answer }
      setMessages(prev => [...prev, aiMsg])
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: "Sorry, I'm having trouble processing that. Can you repeat?" }])
    } finally {
      setLoading(false)
    }
  }

  const endInterview = async () => {
    setLoading(true)
    try {
      // Mock feedback generation
      setFeedback({
        score: 8.5,
        strengths: ["Clear communication", "Good technical foundation", "Confidence"],
        improvements: ["Structure your answers better", "Include more practical examples"],
        summary: "You performed very well! Your understanding of the basics is solid, but you could work on explaining complex concepts more simply."
      })
    } finally {
      setLoading(false)
    }
  }

  if (feedback) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-10 shadow-2xl border border-gray-100 dark:border-gray-700 text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6">
            <ChartBarIcon className="w-10 h-10" />
          </div>
          <h1 className="text-4xl font-black mb-2">Interview Result</h1>
          <p className="text-gray-500 mb-8">Detailed feedback on your performance</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="p-8 rounded-3xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
              <div className="text-5xl font-black text-primary mb-2">{feedback.score}/10</div>
              <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">Overall Score</div>
            </div>
            <div className="p-8 rounded-3xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 text-left">
              <h3 className="font-bold text-lg mb-4 flex items-center"><SparklesIcon className="w-5 h-5 mr-2 text-yellow-500" /> Key Strengths</h3>
              <ul className="space-y-2">
                {feedback.strengths.map((s, i) => (
                  <li key={i} className="text-sm flex items-center text-gray-600 dark:text-gray-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2"></div> {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-primary/5 rounded-3xl p-8 border border-primary/10 text-left mb-10">
            <h3 className="font-bold text-lg mb-3">AI Summary</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feedback.summary}</p>
          </div>

          <button 
            onClick={() => { setFeedback(null); setIsStarted(false); setMessages([]); setTopic(''); }}
            className="px-10 py-4 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all"
          >
            Start Another Session
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 h-[calc(100vh-120px)] flex flex-col">
      {!isStarted ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center max-w-2xl mx-auto">
          <div className="w-20 h-20 bg-indigo-500/10 rounded-3xl flex items-center justify-center text-indigo-500 mb-8 shadow-premium">
            <AcademicCapIcon className="w-10 h-10" />
          </div>
          <h1 className="text-5xl font-black mb-4">AI Mock Interview</h1>
          <p className="text-xl text-gray-500 mb-12 leading-relaxed">
            Practice for your dream job or exam with our advanced AI interviewer. Get real-time feedback and improve your skills.
          </p>

          <form onSubmit={startInterview} className="w-full space-y-4">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
              <input 
                required
                type="text"
                placeholder="What topic do you want to be interviewed on? (e.g. Physics, React, Data Science)"
                className="relative w-full px-8 py-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 focus:ring-2 focus:ring-primary outline-none text-lg font-medium shadow-xl"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>
            <button 
              type="submit"
              className="w-full py-5 bg-primary text-white rounded-2xl font-black text-xl shadow-2xl shadow-primary/30 hover:bg-primary-dark transition-all flex items-center justify-center"
            >
              Start Interview <MicrophoneIcon className="w-6 h-6 ml-3" />
            </button>
          </form>
        </div>
      ) : (
        <div className="flex-1 flex flex-col bg-white dark:bg-gray-900 rounded-3xl shadow-premium border border-gray-100 dark:border-gray-800 overflow-hidden">
          {/* Chat Header */}
          <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between bg-gray-50/50 dark:bg-gray-950/50">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mr-3">
                <SparklesIcon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">AI Interviewer</h3>
                <p className="text-xs text-green-500 font-bold uppercase tracking-widest">Active Session: {topic}</p>
              </div>
            </div>
            <button 
              onClick={endInterview}
              className="px-6 py-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl text-sm font-bold transition-all flex items-center"
            >
              <StopIcon className="w-4 h-4 mr-2" /> End Session
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-5 rounded-3xl ${
                  msg.role === 'user' 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20 rounded-tr-none' 
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-tl-none'
                }`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 dark:bg-gray-800 p-5 rounded-3xl rounded-tl-none flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-.3s]"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-.5s]"></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Chat Input */}
          <div className="p-6 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-950/50">
            <form onSubmit={handleSend} className="flex gap-4">
              <input 
                type="text"
                placeholder="Type your response..."
                className="flex-1 px-6 py-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary outline-none shadow-sm"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
              />
              <button 
                type="submit"
                disabled={loading || !input.trim()}
                className="px-8 py-4 bg-primary text-white rounded-2xl font-bold shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all flex items-center disabled:opacity-50"
              >
                Send <PaperAirplaneIcon className="w-5 h-5 ml-2" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default MockInterview
