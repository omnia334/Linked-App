import axios from "axios"


export async function getUserDataApi() {

    try{
        const{data} = await axios.get(`https://linked-posts.routemisr.com/users/profile-data`,{
            headers:{
                token : localStorage.getItem('token')
            }
        });
        console.log(data);
        return data

    }catch(err){
        console.log(err.response.data.error)
        return err.response.data

    }

}


export async function sendSignUpData(userDate) {

    try{
        const{data} = await axios.post(`https://linked-posts.routemisr.com/users/signup`,userDate);
        console.log(data);
        return data.message

    }catch(err){
        console.log(err.response.data.error)
        return err.response.data.error

    }

}

export async function sendSignInData(userDate) {

    try{
        const{data} = await axios.post(`https://linked-posts.routemisr.com/users/signin`,userDate);
        console.log(data);
        return data

    }catch(err){
        console.log(err.response.data.error)
        return err.response.data

    }

}

export const changePassword = async ( oldPassword, newPassword) => {
  try {
    const response = await axios.patch(
      `https://linked-posts.routemisr.com/users/change-password`,
      {
        password: oldPassword,
        newPassword: newPassword
      },
      {
        headers: {
        token:localStorage.getItem('token')
        }
      }
    );
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error;
  }
};

export const uploadProfilePhoto = async (formData) => {
  try {
    const response = await axios.put("https://linked-posts.routemisr.com/users/upload-photo", formData, {
    headers: { token: localStorage.getItem("token") },
  });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error;
  }
};







