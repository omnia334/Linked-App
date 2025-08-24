import React, { useEffect, useState } from 'react'
import {  } from '../Services/PostService'
import { useParams } from 'react-router-dom';
import LoadingPost from '../Components/LoadingPost';
import PostCard from '../Components/PostCard';
import { getSinglePostApi } from '../Services/getDetailsPage';

export default function PostDetails() {

  let {id}= useParams()
  const [singlePost,setSinglePost]=useState()

  async function getSinglePost() {
    const res = await getSinglePostApi(id);
    if(res.message){
      setSinglePost(res.post);
    }
    else{
      console.log(res.error)
    }
  }
  useEffect(()=>{
      getSinglePost()
    },[])
  return <>
  <div className='w-4/6 mx-auto'>
      {singlePost ? <PostCard post={singlePost} commentLimit={singlePost.comments.length} callback={getSinglePost}/> : <LoadingPost/>}
    
    
  </div>


  </>
}
