import React from "react";

const FrontendDeveloper = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-8">
          Role of a Frontend Developer
        </h1>
        
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">What is Frontend Development?</h2>
          <p className="text-gray-600 leading-relaxed">
            Frontend development is the practice of creating the user-facing part of websites and web applications. 
            It involves building everything users see and interact with in their web browsers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-blue-600 mb-3">Key Responsibilities</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Building responsive user interfaces</li>
              <li>• Implementing interactive features</li>
              <li>• Optimizing website performance</li>
              <li>• Ensuring cross-browser compatibility</li>
              <li>• Collaborating with designers and backend developers</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-green-600 mb-3">Essential Skills</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• HTML, CSS, JavaScript</li>
              <li>• React, Vue, or Angular</li>
              <li>• Version control (Git)</li>
              <li>• Responsive design principles</li>
              <li>• Testing and debugging</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Technologies We Use</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-orange-100 rounded-lg">
              <div className="text-2xl mb-2">🌐</div>
              <span className="text-sm font-medium">HTML/CSS</span>
            </div>
            <div className="text-center p-4 bg-yellow-100 rounded-lg">
              <div className="text-2xl mb-2">⚡</div>
              <span className="text-sm font-medium">JavaScript</span>
            </div>
            <div className="text-center p-4 bg-blue-100 rounded-lg">
              <div className="text-2xl mb-2">⚛️</div>
              <span className="text-sm font-medium">React</span>
            </div>
            <div className="text-center p-4 bg-purple-100 rounded-lg">
              <div className="text-2xl mb-2">🚀</div>
              <span className="text-sm font-medium">Gatsby</span>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <a 
            href="/" 
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Home
          </a>
        </div>
      </div>
    </div>
  );
};

export default FrontendDeveloper;

export const Head = () => <title>Frontend Developer Role</title>;