import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { API_BASE_URL } from '../../services/api'
import { 
  ChatBubbleLeftRightIcon, 
  HandThumbUpIcon, 
  PaperAirplaneIcon,
  UserCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline'
import { HandThumbUpIcon as HandThumbUpSolidIcon } from '@heroicons/react/24/solid'

const Forum = ({ courseId, user, token }) => {
  const [posts, setPosts] = useState([])
  const [newPost, setNewPost] = useState({ title: '', content: '' })
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchPosts()
  }, [courseId])

  const fetchPosts = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/forum/${courseId}`)
      setPosts(res.data)
    } catch (error) {
      console.error("Error fetching forum posts:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreatePost = async (e) => {
    e.preventDefault()
    if (!newPost.title.trim() || !newPost.content.trim()) return
    setSubmitting(true)
    try {
      await axios.post(`${API_BASE_URL}/forum/`, {
        ...newPost,
        course_id: courseId
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setNewPost({ title: '', content: '' })
      fetchPosts()
    } catch (error) {
      alert("Failed to create post")
    } finally {
      setSubmitting(false)
    }
  }

  const handleLike = async (postId) => {
    try {
      await axios.post(`${API_BASE_URL}/forum/${postId}/like`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchPosts()
    } catch (error) {
      console.error("Error liking post:", error)
    }
  }

  const handleComment = async (postId, content) => {
    if (!content.trim()) return
    try {
      await axios.post(`${API_BASE_URL}/forum/${postId}/comment?content=${encodeURIComponent(content)}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchPosts()
    } catch (error) {
      console.error("Error adding comment:", error)
    }
  }

  if (loading) return <div className="p-4 text-center">Loading discussion board...</div>

  return (
    <div className="space-y-8">
      {/* Create Post Section */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-bold mb-4 flex items-center">
          <ChatBubbleLeftRightIcon className="w-5 h-5 mr-2 text-primary" /> Start a Discussion
        </h3>
        <form onSubmit={handleCreatePost} className="space-y-4">
          <input 
            type="text"
            placeholder="Post Title (e.g. Help with Chapter 2 Physics)"
            className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-primary outline-none"
            value={newPost.title}
            onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
          />
          <textarea 
            placeholder="Share your thoughts or ask a question..."
            className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-primary outline-none min-h-[100px] resize-none"
            value={newPost.content}
            onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
          />
          <div className="flex justify-end">
            <button 
              type="submit"
              disabled={submitting}
              className="px-6 py-2 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-all disabled:opacity-50"
            >
              {submitting ? 'Posting...' : 'Post Discussion'}
            </button>
          </div>
        </form>
      </div>

      {/* Posts List */}
      <div className="space-y-6">
        {posts.length > 0 ? (
          posts.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).map((post) => (
            <div key={post._id} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold mr-3">
                    {post.user_name?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">{post.title}</h4>
                    <p className="text-xs text-gray-500">
                      Posted by {post.user_name} • {new Date(post.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 mb-6 whitespace-pre-wrap">
                {post.content}
              </p>

              <div className="flex items-center gap-6 pt-4 border-t border-gray-50 dark:border-gray-700">
                <button 
                  onClick={() => handleLike(post._id)}
                  className={`flex items-center text-sm font-medium transition-colors ${
                    post.likes.includes(user?.id) ? 'text-primary' : 'text-gray-500 hover:text-primary'
                  }`}
                >
                  {post.likes.includes(user?.id) ? (
                    <HandThumbUpSolidIcon className="w-5 h-5 mr-1" />
                  ) : (
                    <HandThumbUpIcon className="w-5 h-5 mr-1" />
                  )}
                  {post.likes.length} Likes
                </button>
                <div className="flex items-center text-sm text-gray-500">
                  <ChatBubbleLeftRightIcon className="w-5 h-5 mr-1" />
                  {post.comments.length} Comments
                </div>
              </div>

              {/* Comments Section */}
              <div className="mt-6 space-y-4">
                {post.comments.map((comment, idx) => (
                  <div key={idx} className="flex gap-3 bg-gray-50 dark:bg-gray-900/50 p-3 rounded-xl">
                    <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-xs font-bold text-gray-500">
                      {comment.user_name?.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-gray-900 dark:text-white">{comment.user_name}</span>
                        <span className="text-[10px] text-gray-400">{new Date(comment.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{comment.content}</p>
                    </div>
                  </div>
                ))}

                <form 
                  onSubmit={(e) => {
                    e.preventDefault()
                    const input = e.target.elements.comment
                    handleComment(post._id, input.value)
                    input.value = ''
                  }}
                  className="flex gap-2"
                >
                  <input 
                    name="comment"
                    type="text"
                    placeholder="Write a comment..."
                    className="flex-1 px-4 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-primary outline-none"
                  />
                  <button 
                    type="submit"
                    className="p-2 bg-primary text-white rounded-xl hover:bg-primary-dark transition-all"
                  >
                    <PaperAirplaneIcon className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 text-gray-500">
            No discussions yet. Be the first to start one!
          </div>
        )}
      </div>
    </div>
  )
}

export default Forum
