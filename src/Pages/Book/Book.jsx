import React from 'react';
import { Link } from 'react-router';

const Book = ({ singleBook }) => {
  // console.log(singleBook);
  const { bookName, author, category, image, publisher, tags, yearOfPublishing, bookId, rating } = singleBook;
  return (
    <Link to={`/bookDetails/${bookId}`}>
      <div className="card bg-base-100 w-80 md:w-96 shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
        {/* Image */}
        <figure className="overflow-hidden">
          <img src={image} alt={bookName} className="w-full h-60 object-cover hover:scale-105 transition-transform duration-300" />
        </figure>
        <div className="flex gap-5 text-2xl font-medium mt-3 mx-auto">
          {tags.map((tag, i) => (
            <p key={i}>{tag}</p>
          ))}
        </div>

        {/* Card Body */}
        <div className="card-body p-6">
          {/* Title */}
          <h2 className="card-title text-2xl font-bold text-gray-800">
            {bookName}
            <div className="badge badge-secondary ml-2">{yearOfPublishing}</div>
          </h2>

          {/* Author & Publisher */}
          <p className="text-sm text-gray-600">
            <span className="font-semibold">Author:</span> {author}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-semibold">Publisher:</span> {publisher}
          </p>

          {/* Description */}
          <p className="mt-2 text-gray-700">A brief overview of the book goes here. Discover its contents and explore the knowledge within.</p>

          {/* Category Badge */}
          <div className="card-actions justify-end mt-4">
            <div className="badge badge-outline">{category}</div>
          </div>
          <div className="card-actions justify-end mt-4">
            <div className="badge badge-outline">{rating}</div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
