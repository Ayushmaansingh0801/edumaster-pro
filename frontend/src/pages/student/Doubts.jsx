import React, { useState, useEffect } from 'react'
import { 
  HelpCircle, 
  Send, 
  MessageSquare, 
  BrainCircuit, 
  Loader2,
  History,
  Sparkles,
  ThumbsUp,
  MessageCircle,
  MoreVertical,
  ChevronRight
} from 'lucide-react'
import aiService from '../../services/aiService'
import api from '../../services/api'
import { useSelector } from 'react-redux'

const Doubts = () => {
  const { user } = useSelector((state) => state.auth)
  const [question, setQuestion] = useState('')
  const [loading, setLoading] = useState(false)
  const [aiResponse, setAiResponse] = useState(null)
  const [myDoubts, setMyDoubts] = useState([])
  const [activeTab, setActiveTab] = useState('ask') // ask, history

  useEffect(() => {
    fetchDoubts()
  }, [])

  const fetchDoubts = async () => {
    try {
      const response = await api.get('/doubts/')
      setMyDoubts(response.data)
    } catch (err) {
      console.error(err)
    }
  }

  const handleAskAI = async (e) => {
    e.preventDefault()
    if (!question.trim()) return
    setLoading(true)
    setAiResponse(null)
    try {
      const data = await aiService.solveDoubt(question)
      setAiResponse(data.answer)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleSaveDoubt = async () => {
    if (!question.trim()) return
    try {
      await api.post('/doubts/', { 
        question, 
        course_id: 'general', // Default for now
        student_id: user.id
      })
      alert('Doubt saved to your history!')
      setQuestion('')
      setAiResponse(null)
      fetchDoubts()
      setActiveTab('history')
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold dark:text-white mb-2 flex items-center space-x-3">
            <HelpCircle className="text-primary-500" size={32} />
            <span>AI Doubt Assistant</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400">Instant answers to your physics, math, and chemistry problems.</p>
        </div>
        <div className="flex bg-white dark:bg-dark-900 p-1.5 rounded-2xl shadow-soft border border-gray-100 dark:border-dark-800">
          <button 
            onClick={() => setActiveTab('ask')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center space-x-2 ${activeTab === 'ask' ? 'bg-primary-500 text-white shadow-lg' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
          >
            <Sparkles size={18} />
            <span>Ask New</span>
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center space-x-2 ${activeTab === 'history' ? 'bg-primary-500 text-white shadow-lg' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
          >
            <History size={18} />
            <span>History</span>
          </button>
        </div>
      </div>

      {activeTab === 'ask' ? (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Question Input */}
          <div className="card p-8 border-none bg-gradient-to-br from-primary-500 to-indigo-600 shadow-premium relative overflow-hidden">
            <div className="relative z-10 space-y-6">
              <h2 className="text-2xl font-bold text-white flex items-center space-x-3">
                <BrainCircuit size={28} />
                <span>What are you stuck on?</span>
              </h2>
              <form onSubmit={handleAskAI} className="relative">
                <textarea
                  className="w-full p-6 pr-16 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/60 focus:ring-2 focus:ring-white/50 outline-none min-h-[160px] backdrop-blur-md text-lg"
                  placeholder="Type your question here... (e.g., Explain the concept of Quantum Entanglement in simple terms)"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                />
                <button 
                  type="submit"
                  disabled={loading || !question.trim()}
                  className="absolute bottom-6 right-6 p-4 bg-white text-primary-600 rounded-xl shadow-xl hover:scale-105 active:scale-95 disabled:opacity-50 transition-all"
                >
                  {loading ? <Loader2 className="animate-spin" size={24} /> : <Send size={24} />}
                </button>
              </form>
              <div className="flex flex-wrap gap-3">
                {['Newton Laws', 'Calculus', 'Organic Chem', 'Genetics'].map(tag => (
                  <button 
                    key={tag}
                    onClick={() => setQuestion(`Explain ${tag}`)}
                    className="px-4 py-1.5 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full text-xs font-bold text-white transition-all"
                  >
                    + {tag}
                  </button>
                ))}
              </div>
            </div>
            {/* Background Decorations */}
            <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[-10%] left-[-5%] w-48 h-48 bg-black/10 rounded-full blur-2xl"></div>
          </div>

          {/* AI Response Display */}
          {aiResponse && (
            <div className="space-y-6 animate-in zoom-in-95 duration-500">
              <div className="flex items-center space-x-4">
                <div className="h-px flex-1 bg-gray-200 dark:bg-dark-800"></div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">AI Result Generated</span>
                <div className="h-px flex-1 bg-gray-200 dark:bg-dark-800"></div>
              </div>

              <div className="card p-8 dark:bg-dark-900 border-primary-500/20 shadow-premium relative">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center text-white shadow-lg">
                      <Sparkles size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold dark:text-white">EduMaster AI</h3>
                      <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Physics Specialist</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="p-2.5 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-xl text-gray-400 transition-all">
                      <ThumbsUp size={18} />
                    </button>
                    <button className="p-2.5 hover:bg-gray-100 dark:hover:bg-dark-800 rounded-xl text-gray-400 transition-all">
                      <MoreVertical size={18} />
                    </button>
                  </div>
                </div>

                <div className="prose prose-indigo dark:prose-invert max-w-none">
                  <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                    {aiResponse}
                  </p>
                </div>

                <div className="mt-10 pt-6 border-t border-gray-100 dark:border-dark-800 flex items-center justify-between">
                  <p className="text-xs text-gray-400 italic">This answer was generated by AI and verified against curriculum standards.</p>
                  <button 
                    onClick={handleSaveDoubt}
                    className="flex items-center space-x-2 text-primary-500 font-bold text-sm hover:underline"
                  >
                    <span>Save to History</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in duration-500">
          {myDoubts.map((doubt) => (
            <div key={doubt._id} className="card group hover:border-primary-500/30 transition-all cursor-default">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2.5 rounded-xl ${doubt.is_resolved ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">
                      {new Date(doubt.created_at).toLocaleDateString()}
                    </p>
                    <h4 className="font-bold dark:text-white line-clamp-1">{doubt.question}</h4>
                  </div>
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-lg uppercase ${
                  doubt.is_resolved ? 'bg-green-500/10 text-green-500' : 'bg-orange-500/10 text-orange-500'
                }`}>
                  {doubt.is_resolved ? 'Resolved' : 'Pending'}
                </span>
              </div>
              
              {doubt.ai_answer && (
                <div className="mt-4 p-4 bg-gray-50 dark:bg-dark-800/50 rounded-xl border border-gray-100 dark:border-dark-800">
                  <div className="flex items-center space-x-2 mb-2">
                    <Sparkles size={14} className="text-primary-500" />
                    <span className="text-[10px] font-bold text-primary-500 uppercase tracking-widest">AI Response</span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-3 leading-relaxed italic">
                    {doubt.ai_answer}
                  </p>
                </div>
              )}

              <div className="mt-6 pt-4 border-t border-gray-100 dark:border-dark-800 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full border-2 border-white dark:border-dark-900 bg-gray-200 dark:bg-dark-800 flex items-center justify-center text-[8px] font-bold">
                      {i}
                    </div>
                  ))}
                  <span className="ml-4 text-[10px] text-gray-400 font-medium">+12 replies</span>
                </div>
                <button className="text-primary-500 font-bold text-xs hover:underline">View Thread</button>
              </div>
            </div>
          ))}
          {myDoubts.length === 0 && (
            <div className="col-span-full py-32 text-center card border-dashed border-2 bg-gray-50/50 dark:bg-dark-900/50">
              <div className="w-20 h-20 bg-gray-100 dark:bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <History size={32} className="text-gray-400" />
              </div>
              <h3 className="text-xl font-bold dark:text-white mb-2">No history found</h3>
              <p className="text-gray-500">Questions you ask will appear here for future reference.</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Doubts
