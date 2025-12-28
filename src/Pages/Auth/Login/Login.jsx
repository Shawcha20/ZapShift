import React from 'react'
import { useForm } from 'react-hook-form'
import useAuth from '../../../Hooks/useAuth';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';

export default function Login() {
  const {register,handleSubmit, formState:{errors} }=useForm();
  const location = useLocation();
  const navigate= useNavigate()
 // console.log(location);
  const {signin, googleLogin}=useAuth();
  const handlgeLogin=(data)=>{
    console.log(data);
    signin(data.email, data.password).then(result=>{console.log(result); navigate(location?.state||'/')}).catch(error=>{console.log(error)});
  }
  const handleGoogleLogin=()=>{
    googleLogin().then(result=>{console.log("sign in with google", result); navigate(location?.state||"/")}).catch(err=>console.log(err));
  }
  return (
     <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
       <form onSubmit={handleSubmit(handlgeLogin)}>
         <fieldset className="fieldset">
          <label className="label" >Email</label>

          <input type="email" className="input" placeholder="Email"{...register("email", {required:true, minLength:6})} />
          {errors.email?.type==="required" && <p className='text-red-700'> The email is required</p>}
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Password" {...register("password",{required:true, minLength:6})}/>
           {errors.password?.type==="required" && <p className='text-red-700'> The password is required</p>}
          <label className="label">Password</label>
          <div><a className="link link-hover">Forgot password?</a></div>
          <button type="submit" className="btn btn-neutral mt-4">Login</button>
        </fieldset>
       </form>
      </div>
      <div>
        <h1>or</h1>
        <button className='text-2xl rounded-2xl bg-blue-400' onClick={handleGoogleLogin}>Login with google</button>
      </div>
      <div>
        <Link to="/register" state={location.state}>Sign up</Link>
      </div>
    </div>
  )
}
