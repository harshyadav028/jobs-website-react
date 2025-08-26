import React from "react";
import JobListing from "./JobListing";
import { useState, useEffect } from "react";

const JobListings = ({ isHome = false }) => {
  const apiUrl = isHome ? "/api/jobs?_limit=3" : "/api/jobs";
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch(apiUrl);
        const data = await res.json();
        setJobs(data);
      } catch (error) {
        console.log("Error fetchind data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  return (
    <section class="bg-blue-50 px-4 py-10">
      <div class="container-xl lg:container m-auto">
        <h2 class="text-3xl font-bold text-indigo-500 mb-6 text-center">
          {isHome ? "Recents Jobs" : "Browse Jobs"}
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <JobListing job={job} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default JobListings;
