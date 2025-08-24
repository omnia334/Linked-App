import React from 'react'
import userImage from '../../assets/pngtree-gray-avatar-placeholder-png-image_6398267.webp'

export default function PostHeader({photo,name,date}) {
  return <>
        <div className="flex">
            <img onError={(e) => e.target.src = userImage} className=" rounded-full w-10 h-10 mr-3" src={photo}  />
        <div>    
        <h3 className="text-md font-semibold ">{name}</h3>
        <p className="text-xs text-gray-500">{date.split('.',1).join().replace('T',' ')}</p>
        </div>
        </div>
  
  </>
}
