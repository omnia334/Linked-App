import { Button, Input, Select, SelectItem } from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form'
import { sendSignInData } from '../Services/AuthServices.jsx';
import {  useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {schema} from '../schema/LoginSchema.jsx'
import { AuthContext } from '../Context/AuthContext';



export default function Login() {
  const [loading,setLoading] = useState(false);
  const [apiError , setApiError] = useState(null);

  const {handleSubmit , register,formState:{errors ,touchedFields}} =useForm({
    defaultValues:{
      email:'',
      password:'',
    
    },
    resolver:zodResolver(schema),
    mode:'onBlur',
    reValidateMode:'onBlur'
  });

  const navigate = useNavigate();
  const {setIsLoggedIn} = useContext(AuthContext)

  async function signin(userDaTa){
    setLoading(true)
    // send data
    console.log(userDaTa);
    const response = await sendSignInData(userDaTa)
    if(response.message){
      localStorage.setItem('token',response.token)
      setIsLoggedIn(response.token)
      navigate('/')
    }else{
      setApiError(response.token)
    }
    setLoading(false)
  }
  return (
    <>
    <div className='bg-white shadow-2xl rounded-2xl py-10 px-6 min-w-md'>
      <h1 className='text-4xl mb-6'>Login Now</h1>
      <form onSubmit={handleSubmit(signin)} className='flex flex-col gap-6'>
        <Input isInvalid={Boolean(errors.email)&& touchedFields.email} errorMessage={errors.email?.message} variant='bordered' label="Email" {...register('email')} type="email" />
        <Input isInvalid={Boolean(errors.password)&& touchedFields.password} errorMessage={errors.password?.message} variant='bordered' label="Password" {...register('password')} type="Password" />

        <Button isLoading={loading} type='submit'>Login</Button>
        
        <div>If you dont have account please, <Link to={'/register'} className='text-blue-600'> Sign up</Link>   </div>
        
        {apiError && <span className='text-center text-red-500'>{apiError}</span> }

      </form>

    </div>
    </>

  )
}
