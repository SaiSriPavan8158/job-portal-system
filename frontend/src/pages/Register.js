import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Register() {

const navigate = useNavigate();

const [form,setForm] = useState({
name:"",
email:"",
password:"",
role:"jobseeker"
});

const [showPassword,setShowPassword] = useState(false);

const handleChange = (e)=>{
setForm({...form,[e.target.name]:e.target.value});
};

const handleSubmit = async (e)=>{
e.preventDefault();

try{

await API.post("/auth/register",form);

alert("User Registered Successfully");

// ✅ Clear form fields
setForm({
name:"",
email:"",
password:"",
role:"jobseeker"
});

// reset password visibility
setShowPassword(false);

// optional redirect to login
setTimeout(()=>{
navigate("/login");
},1500);

}catch(error){
console.log(error);
}

};

const inputStyle = {
padding:"11px",
borderRadius:"6px",
border:"1px solid #dcdcdc",
fontSize:"14px",
outline:"none",
width:"100%",
background:"white",
boxSizing:"border-box"
};

const tabStyle = (role)=>({
flex:1,
padding:"10px",
textAlign:"center",
cursor:"pointer",
borderRadius:"6px",
fontSize:"14px",
fontWeight:"500",
background: form.role === role ? "#0a66c2" : "#f1f1f1",
color: form.role === role ? "white" : "#333"
});

return(

<div style={{
display:"flex",
justifyContent:"center",
alignItems:"center",
minHeight:"100vh",
background:"#f7f8fa"
}}>

<div style={{
width:"330px",
background:"white",
padding:"32px",
borderRadius:"10px",
boxShadow:"0 5px 18px rgba(0,0,0,0.08)"
}}>

<h2 style={{
textAlign:"center",
marginBottom:"20px",
fontSize:"22px",
color:"#0a66c2"
}}>
Create Account
</h2>

{/* ROLE TABS */}

<div style={{
display:"flex",
gap:"8px",
marginBottom:"15px"
}}>

<div
style={tabStyle("jobseeker")}
onClick={()=>setForm({...form,role:"jobseeker"})}
>
Jobseeker
</div>

<div
style={tabStyle("employer")}
onClick={()=>setForm({...form,role:"employer"})}
>
Employer
</div>

</div>

<form
onSubmit={handleSubmit}
style={{
display:"flex",
flexDirection:"column",
gap:"14px"
}}
>

<input
name="name"
placeholder="Full Name"
value={form.name}
onChange={handleChange}
style={inputStyle}
/>

<input
name="email"
type="email"
placeholder="Email Address"
value={form.email}
onChange={handleChange}
style={inputStyle}
/>

<div style={{position:"relative"}}>

<input
name="password"
type={showPassword ? "text" : "password"}
placeholder="Password"
value={form.password}
onChange={handleChange}
style={inputStyle}
/>

<span
onClick={()=>setShowPassword(!showPassword)}
style={{
position:"absolute",
right:"12px",
top:"11px",
cursor:"pointer",
color:"#777"
}}
>
{showPassword ? <FaEyeSlash/> : <FaEye/>}
</span>

</div>

<button
type="submit"
style={{
background:"#0a66c2",
color:"white",
border:"none",
padding:"12px",
borderRadius:"6px",
fontSize:"15px",
cursor:"pointer",
marginTop:"8px",
width:"100%"
}}
>
Register
</button>

</form>

<p style={{
textAlign:"center",
marginTop:"15px",
fontSize:"13px"
}}>
Already have an account?{" "}
<Link to="/login" style={{color:"#0a66c2"}}>
Login
</Link>
</p>

</div>

</div>

);

}

export default Register;