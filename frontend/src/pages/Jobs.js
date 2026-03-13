import { useEffect, useState } from "react";
import API from "../services/api";
import { useLocation } from "react-router-dom";

function Jobs(){

const [jobs,setJobs] = useState([]);
const [search,setSearch] = useState("");

const location = useLocation();

useEffect(()=>{
fetchJobs();
},[]);

useEffect(()=>{
const params = new URLSearchParams(location.search);
const query = params.get("search");

if(query){
setSearch(query);
}
},[location]);

const fetchJobs = async ()=>{
try{
const res = await API.get("/jobs");
setJobs(res.data);
}catch(error){
console.log(error);
}
};

const filteredJobs = jobs.filter((job)=>{
if(!search) return true;

return (
job.company.toLowerCase().includes(search.toLowerCase()) ||
job.title.toLowerCase().includes(search.toLowerCase())
);
});

return(

<div style={{padding:"30px"}}>

<h2>Available Jobs</h2>

<input
placeholder="Search company or job title..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
style={{
padding:"10px",
width:"300px",
marginBottom:"20px",
borderRadius:"5px"
}}
/>

<div style={{
display:"grid",
gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",
gap:"20px"
}}>

{filteredJobs.map((job)=>(

<div key={job.id} style={{
background:"#fff",
padding:"20px",
borderRadius:"10px",
boxShadow:"0 2px 10px rgba(0,0,0,0.1)"
}}>

<h3 style={{color:"#0a66c2"}}>{job.title}</h3>

<p><b>Company:</b> {job.company}</p>
<p><b>Location:</b> {job.location}</p>

<p>{job.description}</p>

<button style={{
background:"#0a66c2",
color:"white",
border:"none",
padding:"6px 12px",
borderRadius:"5px"
}}>
Apply
</button>

</div>

))}

</div>

</div>

);

}

export default Jobs;