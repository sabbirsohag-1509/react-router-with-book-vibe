import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook } from '../../Utilities/AddToDB/AddToDB';
import ReadBooks from '../ReadBooks/ReadBooks';
 
const ReadList = () => {
  const data = useLoaderData();
  const [readList, setReadList] = useState([]);
  const [sort, setSort] = useState('');

  useEffect(() => {
    const storedBookData = getStoredBook();
    const convertedStoreBooks = storedBookData.map(id => parseInt(id));
    const myReadList = data.filter(book => convertedStoreBooks.includes(book.bookId));
    setReadList(myReadList);
  }, [data]);

  // ✅ Sorting Function
  const handleSort = (event) => {
    const type = event.target.value;
    setSort(type);

    let sortedBooks = [...readList];

    if (type === 'Pages') {
      sortedBooks.sort((a, b) => b.totalPages - a.totalPages); // descending
    } 
    else if (type === 'Rating') {
      sortedBooks.sort((a, b) => b.rating - a.rating);
    } 
    else if (type === 'PublisherYear') {
      sortedBooks.sort((a, b) => b.yearOfPublishing - a.yearOfPublishing);
    }

    setReadList(sortedBooks);
  };

  return (
    <div>
      {/* ======= Sort Dropdown ======= */}
      <div className="flex flex-col items-center justify-center mt-10">
        <select
          onChange={handleSort}
          value={sort}
          className="select select-primary w-48 bg-[#23BE0A] text-white font-semibold"
        >
          <option value="">Sort By</option>
          <option value="Rating">Rating</option>
          <option value="Pages">Number of Pages</option>
          <option value="PublisherYear">Publisher Year</option>
        </select>
      </div>

      {/* ======= Tabs ======= */}
      <div className="max-w-6xl mx-auto mt-6">
        <Tabs>
          <TabList>
            <Tab>Read Books</Tab>
            <Tab>Wishlist Books</Tab>
          </TabList>

          <TabPanel>
            <h2 className="text-center text-xl text-gray-600 mb-4">
              Books You Read - {readList.length}
            </h2>

            {readList.length > 0 ? (
              readList.map((book) => (
                <ReadBooks key={book.bookId} book={book} />
              ))
            ) : (
              <p className="text-center text-gray-500">No books added yet.</p>
            )}
          </TabPanel>

          <TabPanel>
            <h2 className="text-center text-gray-600">Wishlist coming soon...</h2>
          </TabPanel>
        </Tabs>
      </div>
    </div>
  );
};

export default ReadList;
