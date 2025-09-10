import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-gray-800">MyPortfolio</div>
            <div className="space-x-6">
              <a href="/" className="text-gray-600 hover:text-blue-600">
                Home
              </a>
              <a href="/about" className="text-blue-600 font-semibold">
                About
              </a>
              <a href="/services" className="text-gray-600 hover:text-blue-600">
                Services
              </a>
              <a href="/contact" className="text-gray-600 hover:text-blue-600">
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-12">About Me</h1>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="w-64 h-64 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-8"></div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">Frontend Developer</h2>
            <p className="text-gray-600 mb-6">
              I'm a passionate frontend developer with expertise in modern web
              technologies. I love creating user-friendly interfaces and
              bringing designs to life.
            </p>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-800">Skills</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    React
                  </span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    JavaScript
                  </span>
                  <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                    CSS
                  </span>
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
                    HTML
                  </span>
                  <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm">
                    Gatsby
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

export const Head = () => <title>About - MyPortfolio</title>;
