import * as zod from 'zod'

export const schema = zod.object({
  name:zod.string().nonempty('name is required').min(3,'name must be at least 3 letter')
  .max(20,'name must be at most 20 letter'),

  email:zod.string().nonempty('email is required')
  .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,'Enter valid email '),

  password:zod.string().nonempty('password is required').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,'invalid password'),

  rePassword:zod.string().nonempty('repassword is required'),

  dateOfBirth:zod.coerce.date('date is required')
  .refine((value)=>{
    const userDate = value.getFullYear();
    const now = new Date().getFullYear();
    const diff = now - userDate;

    return diff >= 18
  },'age must be Gretter than 18'),

  gender:zod.string().nonempty('Gender is required')


}).refine((data)=> data.password === data.rePassword , {path:['rePassword'],message:'password and repassword dont match'})