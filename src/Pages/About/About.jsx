import React from 'react';

const About = () => {
    return (
        <div className="max-w-4xl mx-auto mt-12 p-6 md:p-10 bg-white rounded-2xl shadow-xl">
      
      {/* Book Image & Title */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-shrink-0">
          <img 
            src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=500&q=80" 
            alt="Example Book" 
            className="w-48 h-64 md:w-56 md:h-80 rounded-xl shadow-md object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>

        <div className="flex flex-col justify-between">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">The Art of Mindful Living With Books</h1>
          <p className="text-gray-700 text-lg md:text-xl mt-2">
            <span className="font-semibold">Author:</span> Jane Doe
          </p>
          <p className="text-gray-500 text-sm md:text-base mt-1">
            <span className="font-medium">Category:</span> Self-Help, Mindfulness
          </p>
        </div>
      </div>

      {/* Blog-style Review */}
      <div className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800">About this Book</h2>
        <p className="text-gray-700 leading-relaxed">
          "The Art of Mindful Living" guides readers through the journey of self-awareness and conscious living. 
          Jane Doe explores practical techniques to cultivate mindfulness, reduce stress, and improve daily focus. 
          Each chapter provides exercises and reflections designed to integrate mindfulness into every aspect of life.
        </p>
        <p className="text-gray-600 italic">
          Published by Harmony Press in 2023. Total pages: 312. Rating: 4.8/5.
        </p>
      </div>

      {/* Tags */}
      <div className="mt-6 flex flex-wrap gap-3">
        <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium">#Mindfulness</span>
        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">#SelfHelp</span>
        <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">#PersonalGrowth</span>
      </div>
    </div>
    );
};

export default About;