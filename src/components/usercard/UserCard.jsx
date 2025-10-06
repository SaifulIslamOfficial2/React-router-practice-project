import { NavLink } from "react-router-dom";
import { use } from "react";
import { LavelContext } from "./../../root2/RootMain";


function UserCard({ data }) {

 const [money,setManey]=use(LavelContext)

  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure>
        <img
          src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
          alt={data.name}
        />
      </figure>
      <div className="card-body">
         <h3>mone: {money}</h3>
        <h2 className="card-title">{data.name}</h2>
        <p>
          <strong>Username:</strong> {data.username} <br />
          <strong>Email:</strong> {data.email} <br />
          <strong>Phone:</strong> {data.phone} <br />
          <strong>Website:</strong> {data.website} <br />
          <strong>Company:</strong> {data.company?.name}
        </p>
       
        <div className="card-actions justify-end">
          <button onClick={()=>setManey(money +1000)}>Add Taka</button>
     <NavLink to={`/users/${data.id}`} className="btn btn-primary">
  Contact
</NavLink>

        </div>
      </div>
    </div>
  );
}

export default UserCard;
