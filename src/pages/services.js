import React from "react";

const Services = () => {
  const services = [
    {
      title: "Web Development",
      description: "Building responsive and modern websites using latest technologies",
      icon: "🌐"
    },
    {
      title: "UI/UX Design",
      description: "Creating beautiful and user-friendly interface designs",
      icon: "🎨"
    },
    {
      title: "Mobile Apps",
      description: "Developing cross-platform mobile applications",
      icon: "📱"
    },
    {
      title: "Performance Optimization",
      description: "Optimizing websites for speed and better user experience",
      icon: "⚡"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-gray-800">MyPortfolio</div>
            <div className="space-x-6">
              <a href="/" className="text-gray-600 hover:text-blue-600">Home</a>
              <a href="/about" className="text-gray-600 hover:text-blue-600">About</a>
              <a href="/services" className="text-blue-600 font-semibold">Services</a>
              <a href="/contact" className="text-gray-600 hover:text-blue-600">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-12">My Services</h1>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a href="/contact" className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700">
            Get Started
          </a>
        </div>
      </div>
    </div>
  );
};

export default Services;

export const Head = () => <title>Services - MyPortfolio</title>;