import React, { useState } from "react";
import { Button } from "../ui/button";
import { Search } from "lucide-react";
import { PiBuildingOfficeBold } from "react-icons/pi";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Header = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchjobHandler = () => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <div className="text-center overflow-hidden">
      <div className="flex flex-col gap-6 my-16">

        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          whileHover={{ scale: 1.05 }}
          className="px-4 mx-auto flex items-center gap-2 py-2 rounded-full bg-gray-200 text-red-600 font-medium shadow-md"
        >
          <span className="text-[#614232] text-xl">
            <PiBuildingOfficeBold />
          </span>
          No.1 Job Hunt Website
        </motion.span>

        {/* Heading */}
        <motion.h2
          initial={{ opacity:0, y:50 }}
          animate={{ opacity:1, y:0 }}
          transition={{ duration:0.8 }}
          className="text-5xl font-bold leading-tight"
        >
          Search Apply & <br />
          Get Your{" "}

          <motion.span
            className="text-[#6A38C2]"
            animate={{
              textShadow: [
                "0px 0px 0px #6A38C2",
                "0px 0px 12px #6A38C2",
                "0px 0px 0px #6A38C2"
              ]
            }}
            transition={{
              duration:2,
              repeat:Infinity
            }}
          >
            Dream Job
          </motion.span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity:0 }}
          animate={{ opacity:1 }}
          transition={{ delay:0.4 }}
          className="text-gray-600"
        >
          Start your hunt for the best, life-changing career opportunities
          from here in your <br />
          selected areas conveniently and get hired quickly.
        </motion.p>

        {/* Search Box */}
        <motion.div
          initial={{ opacity:0, y:40 }}
          animate={{ opacity:1, y:0 }}
          transition={{ delay:0.6 }}
          whileHover={{ scale:1.02 }}
          className="flex w-[40%] shadow-xl border border-gray-300 pl-3 rounded-full items-center gap-4 mx-auto"
        >
          <input
            type="text"
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find Your Dream Job"
            className="outline-none border-none w-full py-3"
          />

          <motion.div
            whileHover={{ scale:1.1 }}
            whileTap={{ scale:0.95 }}
          >
            <Button
              onClick={searchjobHandler}
              className="rounded-r-full"
            >
              <Search className="h-5 w-5"/>
            </Button>
          </motion.div>
        </motion.div>

        {/* Floating Stats */}
        <div className="flex justify-center gap-6 mt-8 flex-wrap">
          {["10K+ Jobs","500+ Companies","Fast Hiring"].map((item,index)=>(
            <motion.div
              key={item}
              animate={{ y:[0,-8,0] }}
              transition={{
                duration:2,
                repeat:Infinity,
                delay:index*0.3
              }}
              className="bg-white px-6 py-4 rounded-2xl shadow-lg font-semibold"
            >
              {item}
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Header;




// import React, { useState } from "react";
// import { Button } from "../ui/button";
// import { Search } from "lucide-react";
// import { PiBuildingOfficeBold } from "react-icons/pi";
// import { useDispatch } from "react-redux";
// import { setSearchedQuery } from "@/redux/jobSlice";
// import { useNavigate } from "react-router-dom";

// const Header = () => {
//   const [query, setQuery] = useState("");
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const searchjobHandler = () => {
//     dispatch(setSearchedQuery(query));
//     navigate("/browse");
//   };
//   return (
//     <div>
//       <div className="text-center">
//         <div className="flex flex-col gap-5 my-10">
//           <span className="px-4 mx-auto flex justify-center items-center py-2 gap-2 rounded-full bg-gray-200 text-red-600 font-medium">
//             <span className="text-[#614232]">
//               {" "}
//               <PiBuildingOfficeBold />
//             </span>{" "}
//             No.1 Job Hunt Website
//           </span>

//           <h2 className="text-5xl font-bold">
//             Search Apply & <br />
//             Get Your <span className="text-[#6A38C2]">Dream Job</span>
//           </h2>
//           <p>
//             Start your hunt for the best, life-changing career opportunities
//             from here in your <br />
//             selected areas conveniently and get hired quickly.
//           </p>
//           <div className="flex w-[40%] shadow-lg border border-gray-300 pl-3 rounded-full  items-center gap-4 mx-auto ">
//             <input
//               type="text"
//               onChange={(e) => setQuery(e.target.value)}
//               placeholder="Find Your Dream Job"
//               className="outline-none border-none w-full"
//             />
//             <Button onClick={searchjobHandler} className=" rounded-r-full">
//               <Search className="h-5 w-5" />
//             </Button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Header;
