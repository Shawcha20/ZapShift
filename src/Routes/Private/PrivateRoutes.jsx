import React from 'react'
import useAuth from '../../Hooks/useAuth'
import { Navigate, useLocation } from 'react-router-dom';

export default function PrivateRoutes({children}) {
    const {user,loading}=useAuth();
    const location = useLocation();
   // console.log(location);
    if(loading) return <p>loading...</p>
    if(!user) return <Navigate to="/login" state={location.pathname} ></Navigate>
  return children
}
