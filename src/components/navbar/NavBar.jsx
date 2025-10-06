import {NavLink} from 'react-router-dom'

function NavBar() {
  return (
    <div className="navbar bg-base-100 shadow-sm items-center">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">daisyUI</a>


  </div>
  <div className="flex gap-2 f">
    <input type="text" placeholder="Search" className="input input-bordered w-24 md:w-auto" />
       <ul className="flex gap-4">
      <li><NavLink className={({isActive})=> isActive? "underline text-red-500":""} to="/" >Home</NavLink></li>
       <li><NavLink className={({isActive})=> isActive? "underline text-red-500":""} to="User2" >User 2</NavLink></li>
      <li><NavLink className={({isActive})=> isActive? "underline text-red-500":""} to="/Banner" >Banner</NavLink></li>
      <li><NavLink className={({isActive})=> isActive? "underline text-red-500":""} to="About" >About</NavLink></li>
      <li><NavLink className={({isActive})=> isActive? "underline text-red-500":""} to="HeroSection" >Hero</NavLink></li>
            <li><NavLink className={({isActive})=> isActive? "underline text-red-500":""} to="User" >User</NavLink></li>
    </ul>
  </div>
</div>
  )
}

export default NavBar
