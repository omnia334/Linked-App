import React from 'react'

export default function PostBody({body,image}) {
  return <>
        {body && <p className='mb-4'>{body}</p>}
        {image && <img className='w-full h-75 object-cover'src={image} />}
  </>
  
}
