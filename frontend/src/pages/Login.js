import { useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import API from "../services/api";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Login() {

  const navigate = useNavigate();

  const [form,setForm] = useState({
    email:"",
    password:"",
    role:"jobseeker"
  });

  const [showPassword,setShowPassword] = useState(false);

  useEffect(()=>{

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if(token){

      if(role === "admin"){
        navigate("/admin/dashboard");
      }
      else if(role === "employer"){
        navigate("/post-job");
      }
      else{
        navigate("/dashboard");
      }

    }

  },[navigate]);


  const handleChange = (e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  };


  const handleSubmit = async (e)=>{

    e.preventDefault();

    try{

      const res = await API.post("/auth/login",form);

      const user = res.data.user;

      if(user.role !== form.role){
        alert("Please login using correct role");
        return;
      }

      localStorage.setItem("token",res.data.token);
      localStorage.setItem("role",user.role);
      localStorage.setItem("name",user.name);
      localStorage.setItem("userId",user.id);

      if(user.role === "admin"){
        navigate("/admin/dashboard");
      }
      else if(user.role === "employer"){
        navigate("/post-job");
      }
      else{
        navigate("/dashboard");
      }

    }catch(error){
      alert("Invalid login");
      console.log(error);
    }

  };


  const inputStyle = {
    padding:"11px",
    borderRadius:"6px",
    border:"1px solid #dcdcdc",
    fontSize:"14px",
    width:"100%",
    outline:"none"
  };


  return(

  <div style={{
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    minHeight:"100vh",
    background:"#f7f8fa"
  }}>

    <div style={{
      width:"340px",
      background:"white",
      padding:"30px",
      borderRadius:"10px",
      boxShadow:"0 5px 18px rgba(0,0,0,0.08)"
    }}>

      <h2 style={{
        textAlign:"center",
        marginBottom:"20px",
        color:"#0a66c2"
      }}>
        Login
      </h2>

      {/* ROLE TABS */}
      <div style={{
        display:"flex",
        justifyContent:"space-between",
        marginBottom:"15px"
      }}>

        {["jobseeker","employer","admin"].map((role)=>(
          <button
            key={role}
            onClick={()=>setForm({...form,role})}
            style={{
              flex:1,
              padding:"8px",
              margin:"2px",
              border:"none",
              borderRadius:"6px",
              cursor:"pointer",
              background: form.role === role ? "#0a66c2" : "#e6e6e6",
              color: form.role === role ? "white" : "black"
            }}
          >
            {role.charAt(0).toUpperCase()+role.slice(1)}
          </button>
        ))}

      </div>


      <form onSubmit={handleSubmit} style={{
        display:"flex",
        flexDirection:"column",
        gap:"14px"
      }}>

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
            type={showPassword ? "text":"password"}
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
              cursor:"pointer"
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
            cursor:"pointer"
          }}
        >
          Login
        </button>

      </form>

      <p style={{textAlign:"center",marginTop:"15px"}}>
        Don't have an account? <Link to="/register">Register</Link>
      </p>

    </div>

  </div>

  );

}

export default Login;