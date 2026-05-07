import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { LogOut, User2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { setUser } from "@/redux/authSlice";
import { USER_API_ENDPOINT } from "@/utils/data";
import { motion } from "framer-motion";
import logo from "../../assets/images/image.png";

const Navbar = () => {
const { user } = useSelector((store)=>store.auth);
const dispatch=useDispatch();
const navigate=useNavigate();

const logoutHandler = async () => {
try {
const res = await axios.post(`${USER_API_ENDPOINT}/logout`,{}, {
withCredentials:true,
});

if(res?.data?.success){
dispatch(setUser(null));
navigate('/');
toast.success(res.data.message);
}
} catch(error){
toast.error('Logout failed');
}
};

const navHover={
whileHover:{scale:1.08,y:-2},
transition:{duration:0.2}
};

return (
<motion.div
initial={{y:-70,opacity:0}}
animate={{y:0,opacity:1}}
transition={{duration:0.6}}
className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-md border-b"
>
<div className="flex items-center justify-between mx-auto max-w-7xl h-20 px-6">

{/* Logo */}
<motion.div whileHover={{scale:1.05}}>
<Link to="/Home" className="flex items-center gap-3">

<img
src={logo}
alt="logo"
className="w-12 h-12 rounded-full shadow"
/>

<div>
<h1 className="text-2xl font-bold tracking-tight">
<span className="text-[#6B3AC2]">Job</span>{' '}
<span className="text-[#FA4F09]">Portal</span>
</h1>
<p className="text-xs text-gray-500">
Find. Apply. Grow.
</p>
</div>

</Link>
</motion.div>

<div className="flex items-center gap-10">
<ul className="flex font-medium items-center gap-8">

{user && user.role === 'Recruiter' ? (
<>
<motion.li {...navHover}>
<Link to="/admin/companies">Companies</Link>
</motion.li>

<motion.li {...navHover}>
<Link to="/admin/jobs">Jobs</Link>
</motion.li>
</>
):(
<>
{['Home','Browse','Jobs','About'].map((item)=>(
<motion.li
key={item}
{...navHover}
className="relative group"
>
<Link to={
item==='About'
? '/Creator'
: `/${item}`
}>
{item}
</Link>

<span className="absolute left-0 -bottom-1 h-[2px] bg-[#6B3AC2] w-0 group-hover:w-full transition-all duration-300"></span>

</motion.li>
))}
</>
)}
</ul>

{!user ? (
<div className="flex items-center gap-3">

<motion.div whileHover={{scale:1.05}} whileTap={{scale:0.95}}>
<Link to="/login">
<Button variant="outline">
Login
</Button>
</Link>
</motion.div>

<motion.div
whileHover={{scale:1.05}}
whileTap={{scale:0.95}}
>
<Link to="/register">
<Button className="bg-red-600 hover:bg-red-700 shadow-lg rounded-xl">
Register
</Button>
</Link>
</motion.div>

</div>
):(
<Popover>
<PopoverTrigger asChild>
<motion.div whileHover={{scale:1.08}}>
<Avatar className="cursor-pointer ring-2 ring-violet-300">
<AvatarImage src={user?.profile?.profilePhoto}/>
</Avatar>
</motion.div>
</PopoverTrigger>

<PopoverContent className="w-80 rounded-2xl shadow-xl">
<div className="flex items-center gap-4">
<Avatar>
<AvatarImage src={user?.profile?.profilePhoto}/>
</Avatar>
<div>
<h3 className="font-medium">
{user?.fullname}
</h3>
<p className="text-sm text-gray-500">
{user?.profile?.bio}
</p>
</div>
</div>

<div className="flex flex-col my-4 gap-2">

{user?.role==='Student' && (
<div className="flex items-center gap-2">
<User2/>
<Link to="/Profile">Profile</Link>
</div>
)}

<div
onClick={logoutHandler}
className="flex items-center gap-2 cursor-pointer"
>
<LogOut/>
<span>Logout</span>
</div>

</div>

</PopoverContent>
</Popover>
)}

</div>
</div>
</motion.div>
)
}

export default Navbar;





// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
// import { Avatar, AvatarImage } from "../ui/avatar";
// import { Button } from "../ui/button";
// import { LogOut, User2 } from "lucide-react";
// import { useDispatch, useSelector } from "react-redux";
// import { toast } from "sonner";
// import axios from "axios"; // Import axios
// import { setUser } from "@/redux/authSlice";
// import { USER_API_ENDPOINT } from "@/utils/data";

// const Navbar = () => {
//   const { user } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const logoutHandler = async () => {
//     try {
//       const res = await axios.post(`${USER_API_ENDPOINT}/logout`, {
//         withCredentials: true,
//       });
//       if (res && res.data && res.data.success) {
//         dispatch(setUser(null));
//         navigate("/");
//         toast.success(res.data.message);
//       } else {
//         console.error("Error logging out:", res.data);
//       }
//     } catch (error) {
//       console.error("Axios error:", error);
//       if (error.response) {
//         console.error("Error response:", error.response.data);
//       }
//       toast.error("Error logging out. Please try again.");
//     }
//   };
//   return (
//     <div className="bg-white">
//       <div className="flex items-center justify-between mx-auto max-w-7xl h-16">
//         <div>
//           <h1 className="text-2xl font-bold">
//             <span className="text-[#6B3AC2]"> Job </span>{" "}
//             <span className="text-[#FA4F09]">Portal</span>
//           </h1>
//         </div>
//         <div className="flex items-center gap-10">
//           <ul className="flex font-medium items-center gap-6">
//             {user && user.role === "Recruiter" ? (
//               <>
//                 <li>
//                   <Link to={"/admin/companies"}>Companies</Link>
//                 </li>
//                 <li>
//                   <Link to={"/admin/jobs"}>Jobs</Link>
//                 </li>
//               </>
//             ) : (
//               <>
//                 <li>
//                   {" "}
//                   <Link to={"/Home"}>Home</Link>
//                 </li>
//                 <li>
//                   {" "}
//                   <Link to={"/Browse"}>Browse</Link>{" "}
//                 </li>
//                 <li>
//                   {" "}
//                   <Link to={"/Jobs"}>Jobs</Link>
//                 </li>
//                 <li>
//                   {" "}
//                   <Link to={"/Creator"}>About</Link>
//                 </li>
//               </>
//             )}
//           </ul>
//           {!user ? (
//             <div className=" flex items-center gap-2">
//               <Link to={"/login"}>
//                 {" "}
//                 <Button variant="outline">Login</Button>
//               </Link>
//               <Link to={"/register"}>
//                 {" "}
//                 <Button className="bg-red-600  hover:bg-red-700">
//                   Register
//                 </Button>
//               </Link>
//             </div>
//           ) : (
//             <Popover>
//               <PopoverTrigger asChild>
//                 <Avatar className="cursor-pointer">
//                   <AvatarImage
//                     src={user?.profile?.profilePhoto}
//                     alt="@shadcn"
//                   />
//                 </Avatar>
//               </PopoverTrigger>
//               <PopoverContent className="w-80">
//                 <div className="flex items-center gap-4 space-y-2">
//                   <Avatar className="cursor-pointer">
//                     <AvatarImage
//                       src={user?.profile?.profilePhoto}
//                       alt="@shadcn"
//                     />
//                   </Avatar>
//                   <div>
//                     <h3 className="font-medium">{user?.fullname}</h3>
//                     <p className="text-sm text-muted-foreground">
//                       {user?.profile?.bio}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex flex-col my-2 text-gray-600  ">
//                   {user && user.role === "Student" && (
//                     <div className="flex w-fit items-center gap-2 cursor-pointer">
//                       <User2></User2>
//                       <Button variant="link">
//                         {" "}
//                         <Link to={"/Profile"}> Profile</Link>{" "}
//                       </Button>
//                     </div>
//                   )}

//                   <div className="flex w-fit items-center gap-2 cursor-pointer">
//                     <LogOut></LogOut>
//                     <Button onClick={logoutHandler} variant="link">
//                       Logout
//                     </Button>
//                   </div>
//                 </div>
//               </PopoverContent>
//             </Popover>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;
