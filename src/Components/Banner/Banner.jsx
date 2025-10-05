import React from 'react';
import bookimg from '../../Components/../assets/books.jpg';

const Banner = () => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center px-8 md:px-16 py-20 bg-gradient-to-r from-teal-400 to-green-400 text-white rounded-2xl shadow-lg ">
      <div className="max-w-md space-y-6">
        <h1 className="text-4xl font-bold leading-tight">
          Discover the power of knowledge with our <span className="text-yellow-300">Digital Library</span>
        </h1>
        <p className="text-lg text-white/90">Explore thousands of books, learn new skills, and open your mind to endless possibilities.</p>
        <button className="bg-white text-teal-600 font-semibold px-6 py-3 rounded-full shadow hover:bg-yellow-300 hover:text-teal-800 transition duration-300">Get Started</button>
      </div>

      <div className="mt-10 md:mt-0">
        <img className="w-64 md:w-80 drop-shadow-2xl" src={bookimg} alt="Books" />
      </div>
    </div>
  );
};

export default Banner;
