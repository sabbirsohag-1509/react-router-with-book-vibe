// PagesToRead.jsx
import React from 'react';
import { useLoaderData } from 'react-router';
import PageToRead from './PageToRead/PageToRead';

const PagesToRead = () => {
  const datas = useLoaderData();

  return (
    <div className='max-w-6xl mx-auto mt-20'>
      <h1 className='text-2xl font-bold text-center mb-10'>
        Number of Pages per Book
      </h1>
      <PageToRead data={datas} />
    </div>
  );
};

export default PagesToRead;
