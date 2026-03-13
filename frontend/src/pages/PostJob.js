import { useState } from "react";
import API from "../services/api";
import { FaBriefcase, FaBuilding, FaMapMarkerAlt, FaFileAlt } from "react-icons/fa";
import { toast } from "react-toastify";

function PostJob(){

const [title,setTitle] = useState("");
const [company,setCompany] = useState("");
const [location,setLocation] = useState("");
const [description,setDescription] = useState("");

const handleSubmit = async (e)=>{

e.preventDefault();

try{

// ✅ Get logged-in employer id
const userId = localStorage.getItem("userId");

// Prevent empty fields
if(!title || !company || !location || !description){
toast.error("Please fill all fields");
return;
}

await API.post("/jobs/create",{
title,
company,
location,
description,
user_id:userId
});

toast.success("Job posted successfully 🚀");

setTitle("");
setCompany("");
setLocation("");
setDescription("");

}catch(error){
console.log(error.response?.data || error);
toast.error("Failed to post job");
}

};

const inputWrapper = {
display:"flex",
alignItems:"center",
border:"1px solid #ddd",
borderRadius:"6px",
padding:"8px 10px",
background:"white"
};

const inputStyle = {
border:"none",
outline:"none",
flex:1,
fontSize:"14px",
marginLeft:"8px"
};

return(

<div style={{
display:"flex",
justifyContent:"center",
alignItems:"center",
minHeight:"90vh",
background:"#f4f6f8"
}}>

<div style={{
width:"420px",
background:"white",
padding:"30px",
borderRadius:"10px",
boxShadow:"0 4px 15px rgba(0,0,0,0.08)"
}}>

<h2 style={{
textAlign:"center",
marginBottom:"25px",
color:"#0a66c2"
}}>
Post a Job
</h2>

<form
onSubmit={handleSubmit}
style={{
display:"flex",
flexDirection:"column",
gap:"15px"
}}
>

{/* Job Title */}
<div style={inputWrapper}>
<FaBriefcase color="#666"/>
<input
placeholder="Job Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
style={inputStyle}
/>
</div>

{/* Company */}
<div style={inputWrapper}>
<FaBuilding color="#666"/>
<input
placeholder="Company Name"
value={company}
onChange={(e)=>setCompany(e.target.value)}
style={inputStyle}
/>
</div>

{/* Location */}
<div style={inputWrapper}>
<FaMapMarkerAlt color="#666"/>
<input
placeholder="Location"
value={location}
onChange={(e)=>setLocation(e.target.value)}
style={inputStyle}
/>
</div>

{/* Description */}
<div style={inputWrapper}>
<FaFileAlt color="#666"/>
<textarea
placeholder="Job Description"
rows="3"
value={description}
onChange={(e)=>setDescription(e.target.value)}
style={{
border:"none",
outline:"none",
flex:1,
marginLeft:"8px",
resize:"none"
}}
/>
</div>

<button
type="submit"
style={{
background:"#0a66c2",
color:"white",
border:"none",
padding:"10px",
borderRadius:"6px",
fontSize:"15px",
cursor:"pointer",
marginTop:"10px"
}}
>
Post Job
</button>

</form>

</div>

</div>

);

}

export default PostJob;