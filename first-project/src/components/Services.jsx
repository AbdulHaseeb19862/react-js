import React from "react";

const Services = ({ color }) => {
  return (
    <div className={`${color} w-full max-w-md p-3 flex flex-col gap-2.5 `}>
      <h2 className="text-2xl text-white font-bold text-center">
        Front End Web Development
      </h2>
      <p className="text-white">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem in,
        ratione incidunt unde obcaecati nemo repellat libero aliquam aliquid
        enim similique explicabo voluptatum temporibus voluptates velit dolorum
        eaque architecto sapiente!
      </p>
      <button className="bg-red-400 self-center px-8 py-2 text-xl text-white rounded-md cursor-pointer">
        Click Here
      </button>
    </div>
  );
};

export default Services;
