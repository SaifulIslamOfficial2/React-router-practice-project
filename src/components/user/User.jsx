import {useLoaderData } from "react-router-dom";

function User() {
    const users = useLoaderData();
    console.log(users)
  return (
    <div className=' w-full h-[400px] mx-auto container mt-4 bg-fuchsia-500 text-center'>
      <h1>welcome to User</h1>
    </div>
  )
}

export default User
