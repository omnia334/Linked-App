import  { useContext, useState } from 'react'
import PostHeader from './PostHeader'
import { AuthContext } from '../../Context/AuthContext'
import DropDownAction from '../DropDownAction'
import { UpdateCommentApi } from '../../Services/commentServices'

export default function Comment({ comment, callback }) {
  let { userData } = useContext(AuthContext)

  const [isEditing, setIsEditing] = useState(false)
  const [newContent, setNewContent] = useState(comment.content)
  const [loading, setLoading] = useState(false)

  async function saveEdit() {
    setLoading(true)
    const response = await UpdateCommentApi(comment._id, newContent)
    if (response?.message) {
      await callback()
      setIsEditing(false)
    }
    setLoading(false)
  }

  return (
    <div className='comment bg-gray-200 -mx-3 -mb-3 p-4'>
      <div className="w-full h-16 items-center flex justify-between ">
        <PostHeader photo={comment.commentCreator.photo} name={comment.commentCreator.name}
          date={comment.createdAt} />

        {userData._id === comment.commentCreator._id &&
          <DropDownAction
            commentId={comment._id}
            callback={callback}
            onEdit={() => setIsEditing(true)} 
          />
        }
      </div>

      {isEditing ? (
        <div className='p-2'>
          <textarea
            className='w-full p-2 rounded '
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
          />
          <div className='flex gap-2 mt-2'>
            <button onClick={saveEdit} disabled={loading} className='bg-blue-500 text-white px-3 py-1 rounded'>
              {loading ? "Saving..." : "Save"}
            </button>
            <button onClick={() => { setIsEditing(false); setNewContent(comment.content) }} className='bg-gray-300 px-3 py-1 rounded'>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <p className='p-2'>{comment.content}</p>
      )}
    </div>
  )
}
