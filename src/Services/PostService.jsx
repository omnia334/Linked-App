import axios from "axios";


export async function getAllPostApi() {
    try{
        const {data} = await axios.get ('https://linked-posts.routemisr.com/posts',{
            headers:{
                token:localStorage.getItem('token')
            },
            params:{
                limit:200,
                sort: '-createdAt'
            }
        })
        console.log(data);
        return data
    }catch (err){
        console.log(err)
    }
    
}
export async function getUserPostsApi(UserId) {
    try{
        const {data} = await axios.get ('https://linked-posts.routemisr.com/users/'+UserId+'/posts',{
            headers:{
                token:localStorage.getItem('token')
            },
        
        })
        console.log(data);
        return data
    }catch (err){
        console.log(err)
    }
    
}