import React, {  useContext, useState } from 'react'
import PostHeader from './Cards/PostHeader';
import PostBody from './Cards/PostBody';
import PostFooter from './Cards/PostFooter';
import Comment from './Cards/Comment';
import { Button, Input } from '@heroui/react';
import { createCommentApi, getPostCommentsApi } from '../Services/commentServices';
import { AuthContext } from '../Context/AuthContext';
import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem} from "@heroui/react";
import CreatePost from './Cards/CreatePost';
import { deletePostApi } from '../Services/getDetailsPage';
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/react";


export default function PostCard({post , commentLimit ,callback}) {
  const [commentContent , setCommentContent] = useState('')
  const [loading,setLoading] = useState(false);
  const [comments,setComments] = useState(post.comments)
  const [isUpdating ,setIsUpdating] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);


  const {userData} = useContext(AuthContext)
  async function createComment(e){
    e.preventDefault();
    setLoading(true)
    const response = await createCommentApi(commentContent,post.id);
    if(response.message){
      setComments(response.comments)
      setCommentContent('')
    }
    setLoading(false)

  }

  async function handleDeleteConfirmed() {
  const response = await deletePostApi(post.id);
  if (response.message) {
    await callback(); 
  } else {
    console.log("Error deleting post:", response);
  }
  setIsDeleteModalOpen(false);  
}


  async function getPostComments() {
    const response = await getPostCommentsApi(post.id);
    setComments(response.comments)
    
  }
  return (
  <>
    {isUpdating ? (
      <CreatePost post={post} callback={callback} isUpdating={isUpdating} setIsUpdating={setIsUpdating}/>
    ) : (
      <div className='w-4/6 mx-auto'>
        <div className="bg-white w-full rounded-md shadow-md h-auto py-3 px-3 my-5">
          <div className="w-full h-16 items-center flex justify-between ">
            <PostHeader photo={post.user.photo} name={post.user.name} date={post.createdAt} />

            {userData._id === post.user._id && (
              <>
                <Dropdown>
                  <DropdownTrigger>
                    <svg
                      className="w-16 outline-0 cursor-pointer"
                      xmlns="http://www.w3.org/2000/svg"
                      width={27}
                      height={27}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#b0b0b0"
                      strokeWidth={2}
                      strokeLinecap="square"
                      strokeLinejoin="round"
                    >
                      <circle cx={12} cy={12} r={1} />
                      <circle cx={19} cy={12} r={1} />
                      <circle cx={5} cy={12} r={1} />
                    </svg>
                  </DropdownTrigger>
                  <DropdownMenu aria-label="Static Actions">
                    <DropdownItem onClick={() => setIsUpdating(true)} key="edit">
                      Edit
                    </DropdownItem>
                    <DropdownItem
                      onClick={() => setIsDeleteModalOpen(true)}
                      key="delete"
                      className="text-danger"
                      color="danger"
                    >
                      Delete
                    </DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </>
            )}
          </div>

          <PostBody body={post.body} image={post.image} />
          <PostFooter postId={post.id} commentsNumber={comments.length} />

          <form onSubmit={createComment} className="flex gap-2 mb-2">
            <Input
              value={commentContent}
              onChange={(e) => setCommentContent(e.target.value)}
              variant="bordered"
              placeholder="Comment......"
            />
            <Button
              isLoading={loading}
              type="submit"
              disabled={commentContent.length < 2}
              color="primary"
            >
              Add Comment
            </Button>
          </form>

          {comments.length > 0 &&
            comments
              .slice(0, commentLimit)
              .map((comment) => (
                <Comment
                  callback={getPostComments}
                  postUserId={post.user._id}
                  comment={comment}
                  key={comment._id}
                />
              ))}
        </div>
      </div>
    )}

    <Modal isOpen={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1">Confirm Delete</ModalHeader>
        <ModalBody>
          <p>Are you sure you want to delete this post?</p>
        </ModalBody>
        <ModalFooter>
          <Button color="danger" onPress={handleDeleteConfirmed}>
            Yes, Delete
          </Button>
          <Button variant="flat" onPress={() => setIsDeleteModalOpen(false)}>
            Cancel
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  </>
);

}
