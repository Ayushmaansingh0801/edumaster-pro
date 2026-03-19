import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookOpen, Plus, Save, X, Video, Tag, DollarSign, Image as ImageIcon } from 'lucide-react'
import { useSelector } from 'react-redux'
import courseService from '../../services/courseService'

const CreateCourse = () => {
  const { user } = useSelector((state) => state.auth)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Physics')
  const [price, setPrice] = useState(0)
  const [thumbnail, setThumbnail] = useState('')
  const [loading, setLoading] = useState(false)
  const [lectures, setLectures] = useState([{ title: '', videoUrl: '' }])
  const navigate = useNavigate()

  const handleAddLecture = () => {
    setLectures([...lectures, { title: '', videoUrl: '' }])
  }

  const handleRemoveLecture = (index) => {
    const newLectures = [...lectures]
    newLectures.splice(index, 1)
    setLectures(newLectures)
  }

  const handleLectureChange = (index, field, value) => {
    const newLectures = [...lectures]
    newLectures[index][field] = value
    setLectures(newLectures)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const course = await courseService.createCourse({ 
        title, 
        description, 
        category,
        price: parseFloat(price),
        thumbnail,
        teacher_id: user.id,
        is_published: true 
      })
      for (const lecture of lectures) {
        if (lecture.title && lecture.videoUrl) {
          await courseService.createLecture({ 
            title: lecture.title,
            video_url: lecture.videoUrl,
            course_id: course._id,
            module: 'General',
            order: lectures.indexOf(lecture)
          })
        }
      }
      alert("Course created successfully!")
      navigate('/teacher/dashboard')
    } catch (err) {
      console.error(err)
      alert("Failed to create course. Check console for details.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="flex items-center justify-between border-b pb-4">
        <h1 className="text-3xl font-black text-gray-900 flex items-center space-x-3">
          <Plus className="text-primary" size={32} />
          <span>Create New Course</span>
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
          <h2 className="text-xl font-bold flex items-center space-x-2">
            <BookOpen className="text-blue-500" size={24} />
            <span>Course Information</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest text-[10px]">Course Title</label>
              <input
                type="text"
                required
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                placeholder="e.g. Complete Physics for JEE Mains"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest text-[10px]">Description</label>
              <textarea
                required
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all min-h-[120px]"
                placeholder="What will students learn in this course?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest text-[10px]">Category</label>
              <div className="relative">
                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <select
                  required
                  className="w-full p-4 pl-12 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Biology">Biology</option>
                  <option value="JEE Prep">JEE Prep</option>
                  <option value="NEET Prep">NEET Prep</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest text-[10px]">Price (₹)</label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="number"
                  required
                  min="0"
                  className="w-full p-4 pl-12 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder="0 for Free"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest text-[10px]">Thumbnail URL</label>
              <div className="relative">
                <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  className="w-full p-4 pl-12 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder="https://images.unsplash.com/..."
                  value={thumbnail}
                  onChange={(e) => setThumbnail(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center space-x-2">
              <Video className="text-purple-500" size={24} />
              <span>Lectures</span>
            </h2>
            <button 
              type="button" 
              onClick={handleAddLecture}
              className="text-primary text-sm font-black flex items-center space-x-1 hover:underline uppercase tracking-widest"
            >
              <Plus size={16} />
              <span>Add Lecture</span>
            </button>
          </div>
          
          <div className="space-y-4">
            {lectures.map((lecture, index) => (
              <div key={index} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 space-y-4 relative group">
                {lectures.length > 1 && (
                  <button 
                    type="button"
                    onClick={() => handleRemoveLecture(index)}
                    className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-500 transition-colors bg-white rounded-full shadow-sm"
                  >
                    <X size={18} />
                  </button>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Lecture {index + 1} Title</label>
                    <input
                      type="text"
                      required
                      className="w-full p-3 bg-white border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                      placeholder="e.g. Introduction to Mechanics"
                      value={lecture.title}
                      onChange={(e) => handleLectureChange(index, 'title', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Video URL (YouTube/Vimeo)</label>
                    <input
                      type="text"
                      required
                      className="w-full p-3 bg-white border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                      placeholder="e.g. https://youtube.com/..."
                      value={lecture.videoUrl}
                      onChange={(e) => handleLectureChange(index, 'videoUrl', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end space-x-4">
          <button 
            type="button" 
            onClick={() => navigate('/teacher/dashboard')}
            className="px-8 py-4 border border-gray-200 rounded-2xl font-bold hover:bg-gray-50 transition-colors text-gray-600"
          >
            Cancel
          </button>
          <button 
            type="submit" 
            disabled={loading}
            className="px-10 py-4 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all flex items-center space-x-3 disabled:opacity-50"
          >
            <Save size={20} />
            <span>{loading ? 'Creating...' : 'Publish Course'}</span>
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateCourse
