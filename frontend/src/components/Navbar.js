import { NavLink, Link, useNavigate } from "react-router-dom";
import { FaSearch, FaUserCircle, FaBriefcase, FaChevronDown } from "react-icons/fa";
import { useState } from "react";

function Navbar() {

  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(false);
  const [search, setSearch] = useState("");

  const role = localStorage.getItem("role");
  const name = localStorage.getItem("name");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const navStyle = ({ isActive }) => ({
    color: "white",
    textDecoration: "none",
    padding: "5px 10px",
    borderRadius: "5px",
    background: isActive ? "#004182" : "transparent"
  });

  return (

    <div style={{
      display:"flex",
      alignItems:"center",
      justifyContent:"space-between",
      padding:"12px 50px",
      background:"#0a66c2",
      color:"white",
      boxShadow:"0 2px 8px rgba(0,0,0,0.1)"
    }}>

      {/* LEFT SIDE */}
      <div style={{display:"flex",alignItems:"center",gap:"10px"}}>

        <FaBriefcase size={22} />

        <h2 style={{margin:0,fontSize:"22px"}}>
          JobPortal
        </h2>

      </div>


      {/* SEARCH */}
      <div style={{position:"relative"}}>

        <FaSearch style={{
          position:"absolute",
          top:"10px",
          left:"12px",
          color:"#666"
        }}/>

        <input
          type="text"
          placeholder="Search jobs..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          onKeyDown={(e)=>{
            if(e.key === "Enter"){
              navigate(`/jobs?search=${search}`);
            }
          }}
          style={{
            width:"280px",
            padding:"8px 15px 8px 35px",
            borderRadius:"20px",
            border:"none",
            outline:"none"
          }}
        />

      </div>


      {/* RIGHT SIDE */}
      <div style={{
        display:"flex",
        alignItems:"center",
        gap:"20px"
      }}>

        <NavLink to="/" style={navStyle}>
          Home
        </NavLink>

        {role && (
          <NavLink to="/jobs" style={navStyle}>
            Jobs
          </NavLink>
        )}

        {role === "employer" && (
          <NavLink to="/post-job" style={navStyle}>
            Post Job
          </NavLink>
        )}

        {role === "admin" && (
          <NavLink to="/admin/dashboard" style={navStyle}>
            Admin
          </NavLink>
        )}


        {/* PROFILE DROPDOWN */}
        {role ? (

          <div style={{position:"relative"}}>

            <div
              onClick={()=>setOpenMenu(!openMenu)}
              style={{
                display:"flex",
                alignItems:"center",
                gap:"6px",
                cursor:"pointer"
              }}
            >

              <FaUserCircle size={22}/>
              <span>{name}</span>
              <FaChevronDown size={12}/>

            </div>


            {openMenu && (

              <div style={{
                position:"absolute",
                right:"0",
                top:"38px",
                background:"white",
                color:"black",
                borderRadius:"8px",
                boxShadow:"0 3px 12px rgba(0,0,0,0.15)",
                width:"180px",
                overflow:"hidden"
              }}>

                {/* PROFILE HEADER */}
                <div style={{
                  padding:"12px",
                  borderBottom:"1px solid #eee",
                  display:"flex",
                  alignItems:"center",
                  gap:"10px"
                }}>

                  <FaUserCircle size={30} color="#0a66c2"/>

                  <div>
                    <div style={{fontWeight:"600"}}>{name}</div>
                    <div style={{fontSize:"12px",color:"#777"}}>
                      {role}
                    </div>
                  </div>

                </div>


                <div
                  style={{padding:"10px 12px",cursor:"pointer"}}
                  onClick={()=>{
                    setOpenMenu(false);
                    navigate("/profile");
                  }}
                >
                  My Profile
                </div>


                {role === "jobseeker" && (
                  <div
                    style={{padding:"10px 12px",cursor:"pointer"}}
                    onClick={()=>{
                      setOpenMenu(false);
                      navigate("/applications");
                    }}
                  >
                    Applications
                  </div>
                )}


                <div
                  style={{
                    padding:"10px 12px",
                    cursor:"pointer",
                    borderTop:"1px solid #eee"
                  }}
                  onClick={()=>{
                    setOpenMenu(false);
                    logout();
                  }}
                >
                  Logout
                </div>

              </div>

            )}

          </div>

        ) : (

          <>
            <Link to="/login">
              <button style={{
                background:"white",
                color:"#0a66c2",
                border:"none",
                padding:"6px 14px",
                borderRadius:"20px"
              }}>
                Login
              </button>
            </Link>

            <Link to="/register">
              <button style={{
                background:"#004182",
                color:"white",
                border:"none",
                padding:"6px 14px",
                borderRadius:"20px"
              }}>
                Register
              </button>
            </Link>
          </>

        )}

      </div>

    </div>

  );

}

export default Navbar;