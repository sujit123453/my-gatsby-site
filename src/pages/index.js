import React from "react";

const index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-800 mb-8">Welcome to My Gatsby Site</h1>
        <p className="text-xl text-gray-600 mb-8">Exploring Frontend Development</p>
        <a 
          href="/frontend-developer" 
          className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
        >
          Learn About Frontend Development
        </a>
      </div>
    </div>
  );
};

export default index;
