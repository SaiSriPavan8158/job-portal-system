import { Link } from "react-router-dom";

function AdminLayout({children}){

return(

<div style={{display:"flex",height:"100vh"}}>

{/* Sidebar */}

<div style={{
width:"220px",
background:"#0a66c2",
color:"white",
padding:"20px"
}}>

<h2>Admin</h2>

<div style={{display:"flex",flexDirection:"column",gap:"15px",marginTop:"30px"}}>

<Link style={{color:"white",textDecoration:"none"}} to="/admin/dashboard">
Dashboard
</Link>

<Link style={{color:"white",textDecoration:"none"}} to="/admin/jobs">
Approve Jobs
</Link>

<Link style={{color:"white",textDecoration:"none"}} to="/admin/users">
Users
</Link>

<Link style={{color:"white",textDecoration:"none"}} to="/admin/applications">
Applications
</Link>

</div>

</div>

{/* Content */}

<div style={{
flex:1,
padding:"30px",
background:"#f4f6f8"
}}>

{children}

</div>

</div>

);

}

export default AdminLayout;