import React from "react";
import Hero from "../components/Hero";
import HomeCards from "../components/HomeCards";
import JobListings from "../components/JobListings";
import ViewAll from "../components/ViewAll";

const HomePage = () => {
  return (
    <>
      <Hero
        title="React Jobs"
        subtitle="Find your job here which fits your skill sets"
      />
      <HomeCards />
      <JobListings isHome={true} />
      <ViewAll />
    </>
  );
};

export default HomePage;
