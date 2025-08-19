import React from "react";
import SearchForm from "../components/searchform";
const Page = () => {
  return (
    <>
      <section className="w-full bg-pink-700 min-h-[530px] pattern flex justify-center items-center flex-col py-10 px-6;">
     
        <div className="uppercase bg-black px-6 py-3 font-work-sans font-extrabold text-white sm:text-[54px] sm:leading-[64px] text-[36px] leading-[46px] max-w-5xl text-center my-5;
    }
">    PITCH YOUR STARTUP, CONNECT WITH ENTREPRENEURS
      </div>
      <p className="font-medium text-[20px] text-white max-w-2xl text-center break-words;">
        Submit Ideas, Vote on Pitches, and Get Noticed in Virtual Competitions.
      </p>
        <SearchForm />
      </section>

      
    </>
  );
};

export default Page;
