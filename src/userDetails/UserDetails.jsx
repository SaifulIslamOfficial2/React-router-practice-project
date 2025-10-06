import {useLoaderData } from "react-router-dom";

function UserDetails() {
    const userLoad = useLoaderData()
    console.log(userLoad)
  return (
  <div className="p-5">
      <h1 className="text-2xl font-bold">User Details Page</h1>
      <p>User ID: {userLoad.name}</p>
    </div>
  )
}

export default UserDetails
