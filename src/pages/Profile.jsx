import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Profile({isLogedIn}) {
  let navigate = useNavigate();

  useEffect(() => {

    if (!isLogedIn) {
      navigate("/auth");
    }

  }, [isLogedIn]);

  return (
    <div>
      <br />
      <br />
      <br />
      <br />
      <h1> Profile </h1>
    </div>
  )
}
