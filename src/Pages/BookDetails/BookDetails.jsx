import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoredDB } from '../../Utility/AddToDB';
import withReactContent from 'sweetalert2-react-content';
import Swal from 'sweetalert2';

const MySwal = withReactContent(Swal);

const BookDetails = () => {
  const { id } = useParams();
  const bookIds = parseInt(id);
  const data = useLoaderData();
  const singleBook = data.find((book) => book.bookId === bookIds);
  // console.log(singleBook);
  // console.log(id, data);
  const { bookName, author, category, image, publisher, tags, yearOfPublishing, bookId, rating, review, totalPages } = singleBook || {};

  const handleMarkasRed = (id) => {
    addToStoredDB(id);
    MySwal.fire({
      title: <p>Done</p>,
      didOpen: () => {
        // `MySwal` is a subclass of `Swal` with all the same instance & static methods
        MySwal.showLoading();
      },
    }).then(() => {
      return MySwal.fire(<p>Shorthand works too</p>);
    });
  };
  return (
    <div className="flex flex-col md:flex-row bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300 max-w-4xl mx-auto py-10">
      {/* Image Section */}
      <div className="md:w-1/3">
        <img src={image} alt={bookName} className="w-full h-full object-cover" />
      </div>

      {/* Text Section */}
      <div className="md:w-2/3 p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            {bookName}
            <span className="badge badge-secondary text-sm">NEW</span>
          </h2>

          <p className="mt-2 text-gray-600">
            <span className="font-semibold">Author:</span> {author}
          </p>
          <p className="text-gray-600">
            <span className="font-semibold">Publisher:</span> {publisher}
          </p>
          <p className="text-gray-600">
            <span className="font-semibold">Category:</span> {category}
          </p>
          <p className="text-gray-600">
            <span className="font-semibold">Published:</span> {yearOfPublishing}
          </p>
          <p className="text-gray-600">
            <span className="font-semibold">Pages:</span> {totalPages}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-3">
            {tags &&
              tags.map((tag, index) => (
                <span key={index} className="badge badge-outline text-sm">
                  {tag}
                </span>
              ))}
          </div>
          <div className="flex gap-4 mt-4">
            <button onClick={() => handleMarkasRed(id)} className="btn btn-primary">
              Mar as Read
            </button>
            <button className="btn btn-info">Add to wishList</button>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between border-t pt-4">
          <div className="flex items-center gap-2">
            <span className="font-semibold">Rating:</span>
            <span className="text-yellow-500">{rating} ★</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
