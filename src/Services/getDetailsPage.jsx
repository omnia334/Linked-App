import axios from "axios";

export async function getSinglePostApi(id) {
    try{
        const {data} = await axios.get (`https://linked-posts.routemisr.com/posts/${id}`,{
            headers:{
                token:localStorage.getItem('token')
            }
        })
        return data
    }catch (err){
        console.log(err)
    }
    
}



export async function createPostApi(formData) {
  try {
    let { data } = await axios.post(
      "https://linked-posts.routemisr.com/posts",
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data;
  } catch (error) {
    return error.response.data;
}
}

export async function updatePostApi(formData,postId) {
  try {
    let { data } = await axios.put(
      "https://linked-posts.routemisr.com/posts/"+postId,
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data;
  } catch (error) {
    return error.response.data;
}
}


export async function deletePostApi(postId) {
  try {
    let { data } = await axios.delete(
      "https://linked-posts.routemisr.com/posts/" + postId,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data;
  } catch (error) {
    return error.response.data;
  }
}
