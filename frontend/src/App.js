import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Jobs from "./pages/Jobs";
import PostJob from "./pages/PostJob";
import AdminJobs from "./pages/AdminJobs";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {

return (

<BrowserRouter>

<Navbar />

{/* Toast Notifications */}
<ToastContainer
position="top-right"
autoClose={2000}
hideProgressBar={false}
/>

<Routes>

{/* Landing Page */}
<Route path="/" element={<Home />} />

<Route path="/login" element={<Login />} />

<Route path="/register" element={<Register />} />


{/* Protected Profile */}
<Route
path="/profile"
element={
<ProtectedRoute>
<Profile />
</ProtectedRoute>
}
/>


<Route
path="/dashboard"
element={
<ProtectedRoute>
<Dashboard />
</ProtectedRoute>
}
/>


<Route
path="/jobs"
element={
<ProtectedRoute>
<Jobs />
</ProtectedRoute>
}
/>


<Route
path="/post-job"
element={
<ProtectedRoute>
<PostJob />
</ProtectedRoute>
}
/>


<Route
path="/admin/dashboard"
element={
<ProtectedRoute adminOnly={true}>
<AdminDashboard />
</ProtectedRoute>
}
/>


<Route
path="/admin/jobs"
element={
<ProtectedRoute adminOnly={true}>
<AdminJobs />
</ProtectedRoute>
}
/>

</Routes>

</BrowserRouter>

);

}

export default App;