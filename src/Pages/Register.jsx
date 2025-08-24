import { Button, Input, Select, SelectItem } from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form'
import {  sendSignUpData } from '../Services/AuthServices.jsx';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {schema} from '../schema/RegisterSchema.jsx'


export default function Register() {
  const [loading,setLoading] = useState(false);
  const [apiError , setApiError] = useState(null);

  const {handleSubmit , register,formState:{errors , touchedFields}} =useForm({
    defaultValues:{
      name:'',
      email:'',
      password:'',
      rePassword:'',
      dateOfBirth:'',
      gender:''
    },
    resolver:zodResolver(schema),
    mode: 'onBlur',
    reValidateMode: 'onBlur'
  });
  const navigate = useNavigate();
  async function signUp(userDaTa){
    setLoading(true)
    const response = await sendSignUpData(userDaTa)
    if(response.message){
      navigate('/login')
    }else{
      setApiError(response.error)
    }
    setLoading(false)
  }
  return (
    <>
    <div className='bg-white shadow-2xl rounded-2xl py-10 px-6 min-w-md'>
      <h1 className='text-4xl mb-6'>Register Now</h1>
      <form onSubmit={handleSubmit(signUp)} className='flex flex-col gap-6'>
        <Input isInvalid={Boolean(errors.name) && touchedFields.name} errorMessage={errors.name?.message} variant='bordered' label="Name" {...register('name')} type="text" />
        <Input isInvalid={Boolean(errors.email) && touchedFields.email} errorMessage={errors.email?.message} variant='bordered' label="Email" {...register('email')} type="email" />
        <Input isInvalid={Boolean(errors.password) && touchedFields.password} errorMessage={errors.password?.message} variant='bordered' label="Password" {...register('password')} type="Password" />
        <Input isInvalid={Boolean(errors.rePassword)&& touchedFields.rePassword} errorMessage={errors.rePassword?.message} variant='bordered' label="Confirm Password"{...register('rePassword')} type="Password" />

        <div className='flex gap-4'>
          <Input isInvalid={Boolean(errors.dateOfBirth)&& touchedFields.dateOfBirth} errorMessage={errors.dateOfBirth?.message} variant='bordered' label="Birth Of Date" {...register('dateOfBirth')} type="date" />
          <Select isInvalid={Boolean(errors.gender)&& touchedFields.gender} errorMessage={errors.gender?.message} variant='bordered' {...register('gender')} label="Select Your Gender">
              <SelectItem key='male'>Male</SelectItem>
              <SelectItem key='female'>Female</SelectItem>
          </Select>
        </div>
        <Button isLoading={loading} type='submit'>Register</Button>
        <div>If you have account please, <link to={'/login'} className='text-blue-600'> Sign In </link></div>
        
        {apiError && <span className='text-center text-red-500'>{apiError}</span> }

      </form>

    </div>
    </>

  )
}
