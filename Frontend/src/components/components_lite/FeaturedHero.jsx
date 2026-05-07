import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const FeaturedHero = () => {

 const { allJobs } = useSelector((store)=>store.job);
 const navigate = useNavigate();

 const featuredJobs = allJobs.slice(0,3); // latest 3

 return (
  <section className="max-w-7xl mx-auto py-16 px-6">
    
    <div className="grid md:grid-cols-2 gap-10 items-center">

      <div>
        <span className="bg-red-100 text-red-600 px-4 py-2 rounded-full">
          New Recruiter Openings 🚀
        </span>

        <h1 className="text-6xl font-bold mt-6 leading-tight">
          Find Jobs Posted By
          <span className="text-[#6A38C2]"> Top Recruiters</span>
        </h1>

        <p className="text-gray-600 mt-5 text-lg">
          Fresh openings from verified recruiters updated in real time.
        </p>

        <button
         onClick={()=>navigate('/browse')}
         className="mt-8 bg-[#6A38C2] text-white px-8 py-4 rounded-2xl"
        >
         Browse All Jobs
        </button>
      </div>


      <div className="space-y-6">
        {featuredJobs.map(job=>(
          <div
            key={job._id}
            className="bg-white shadow-xl p-6 rounded-3xl"
          >
            <h2 className="text-2xl font-bold">
              {job.title}
            </h2>

            <p className="text-gray-500">
              {job.company?.name}
            </p>

            <p className="mt-2">
              {job.location}
            </p>
          </div>
        ))}
      </div>

    </div>

  </section>
 )
}

export default FeaturedHero;