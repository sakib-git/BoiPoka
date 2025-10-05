// import React, { useEffect, useState } from 'react';
import Book from '../Book/Book';

const Books = ({ data }) => {
  // const [allBooks, setAllBooks] = useState([]);

  // useEffect(() => {
  //   fetch('bookData.json')
  //     .then((res) => res.json())
  //     .then((data) => {
  //       // console.log(data);
  //       setAllBooks(data);
  //     });
  // }, []);
  return (
    <div>
      <h1 className="text-3xl text-center font-bold py-3"> books</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {data.map((singleBook) => (
          <Book key={singleBook.bookId} singleBook={singleBook}></Book>
        ))}
      </div>
    </div>
  );
};

export default Books;
