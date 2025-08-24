import React, { useEffect, useState }  from 'react'
import { CounterContext } from '../Context/CounterContext'
import { getAllPostApi } from '../Services/PostService'
import PostCard from '../Components/PostCard';
import LoadingPost from '../Components/LoadingPost';
import CreatePost from '../Components/Cards/CreatePost';

export default function FeedPage() {
  const[post,setPosts] = useState([])
  let [loading ,setLoading] =useState(false)

  async function getAllPosts() {
    setLoading(true)
    const response = await getAllPostApi();
    setPosts(response.posts)
    setLoading(false)
  }
  useEffect(()=>{
    getAllPosts();
  },[])
  return <>
  <div>
    <div className='w-[60%] mx-auto'>
      <CreatePost callback={getAllPosts}/>
      {loading ? <LoadingPost/> : post.map((post) => <PostCard key={post.id} post={post} commentLimit={1} callback={getAllPosts}/>)}



    </div>
  </div>


  
  </>
}
