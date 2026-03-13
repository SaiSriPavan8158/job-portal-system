import { useEffect, useState } from "react";

function Profile() {

  const [user,setUser] = useState({
    name:"",
    email:"",
    role:""
  });

  useEffect(()=>{

    const name = localStorage.getItem("name");
    const role = localStorage.getItem("role");

    setUser({
      name:name,
      role:role,
      email:"" // optional if backend not sending email
    });

  },[]);

  return(

    <div style={{padding:"40px"}}>

      <h2>My Profile</h2>

      <div style={{
        background:"white",
        padding:"25px",
        borderRadius:"10px",
        boxShadow:"0 2px 10px rgba(0,0,0,0.1)",
        width:"400px",
        marginTop:"20px"
      }}>

        <p><b>Name:</b> {user.name}</p>

        <p><b>Email:</b> {user.email || "Not Available"}</p>

        <p><b>Role:</b> {user.role}</p>

      </div>

    </div>

  );

}

export default Profile;