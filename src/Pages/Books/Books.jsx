import React from 'react';
import Book from '../Book/Book';

const Books = ({books}) => {
    return (
        <div>
            <h1 className='text-center text-3xl font-semibold mt-3'>Books-</h1>
            <div className='grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3'> 
                {
                    books.map(book => <Book key={book.id} book={book}></Book>)
                }
            </div>
        </div>
    );
};

export default Books;