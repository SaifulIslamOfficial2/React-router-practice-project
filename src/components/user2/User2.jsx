import React from 'react'
import { use } from "react";
import UserCard from "./../usercard/UserCard";


function User2({jsonDataobj}) {
    const userData = use(jsonDataobj);

  
  return (
    <div className=' mt-12  gap-12 mx-auto container '>


      <div className='grid grid-cols-2 gap-6'>
 {
        userData.map(datas=> <UserCard key={datas.id} data={datas} ></UserCard>)
       } 
      </div>
      
    </div>
  )
}

export default User2
