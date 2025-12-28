import React from 'react'
import { useForm } from 'react-hook-form';
import useAuth from '../../../Hooks/useAuth';
import { Link, useLocation, useNavigate } from 'react-router';
export default function Register() {
  const {register, formState:{errors}, handleSubmit}=useForm();
  const {registerUser}=useAuth();
  const location = useLocation();
  const navigate=useNavigate();
  console.log(location)
  const handleRegister=(data)=>{
    console.log(data);
    registerUser(data.email, data.password).then(result=>{console.log("user registered", result.user);navigate(location?.state|| '/') }).catch(error=>{console.log(error)});
  }
  return (
    <div>
      <form onSubmit={handleSubmit(handleRegister)}>
        <fieldset className="fieldset">
          <label className="label">Email</label>
          <input type="email" {...register("email",{required:true, minLength:6})} className="input" placeholder="Email" />
          {errors.email?.type==='required' && <p className='text-red-600'>Email is required</p> }
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Password"  {...register("password",{
            required:true, 
            minLength:6, 
          pattern:/^(?=.*[A-Z])(?=.*[a-z])(?=.*[^A-Za-z0-9]).+$/
          })}/>
          {errors.password?.type==='required' && <p className='text-red-500'>Password is required</p>}
          {errors.password?.type==='pattern' && <p className='text-red-500'>Enter valid password</p>} 
          <div><a className="link link-hover">Forgot password?</a></div>
          <button type="submit" className="btn btn-neutral mt-4">Register</button>
        </fieldset>
      </form>
      <div>
        <Link to="/login" state={location?.state||"/"}>Login page</Link>
      </div>
    </div>
  )
}
