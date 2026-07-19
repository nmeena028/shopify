import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Auth({isLogedIn}) {

 const navigate = useNavigate();

 useEffect(()=>{

   if(isLogedIn){
     navigate("/profile");
   }

 },[isLogedIn]);

 return(
  <div>
    <br />
    <br />
    <br />
    <br />
    <br />
   <h1>Sign in | Login</h1>

   </div>
 )
}
