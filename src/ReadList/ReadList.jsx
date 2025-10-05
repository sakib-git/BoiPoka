import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook } from '../Utility/AddToDB';
import Book from '../Pages/Book/Book';

const ReadList = () => {
  const data = useLoaderData();
  const [readList, setReadList] = useState([]);
  const [sort, setsort] = useState('');

  useEffect(() => {
    const storedBookData = getStoredBook();
    // console.log(storedBookData);
    const ConvertedStoredBook = storedBookData.map((id) => parseInt(id));
    const myReadList = data.filter((book) => ConvertedStoredBook.includes(book.bookId));
    setReadList(myReadList);
  }, []);
  const handleSort = (type) => {
    setsort(type);
    if (type === 'pages') {
      const sortedBypage = [...readList].sort((a, b) => a.totalPages - b.totalPages);
      setReadList(sortedBypage);
    }
    if (type === 'rating') {
      const sortByRating = [...readList].sort((a, b) => a.rating - b.rating);
      setReadList(sortByRating);
    }
  };
  return (
    <div>
      <details className="dropdown">
        <summary className="btn m-1">sort by {sort ? sort : ''}</summary>
        <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
          <li>
            <a onClick={() => handleSort('pages')}>pages</a>
          </li>
          <li>
            <a onClick={() => handleSort('rating')}>ratings</a>
          </li>
        </ul>
      </details>
      <Tabs>
        <TabList>
          <Tab>Read Book List</Tab>
          <Tab>My Wish Book</Tab>
        </TabList>

        <TabPanel>
          <h2>i read Book {readList.length}</h2>
          <div className="grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ">
            {readList.map((b, i) => (
              <Book key={i} singleBook={b}></Book>
            ))}
          </div>
        </TabPanel>
        <TabPanel>
          <h2>My wish book</h2>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ReadList;
