import React from 'react';
import { FaStarHalfStroke } from "react-icons/fa6";
import { Link } from 'react-router';

const Book = ({book}) => {
    // console.log(book)
    return (
        <Link to={`/bookDetails/${book.bookId}`}> 
           <div className=' max-w-6xl h-full mx-auto mt-10 '>
            <div className=' w-full h-full shadow-[0_0_15px_rgba(0,0,0,0.2)] p-10 flex flex-col'> 
                <div className='flex flex-col items-center justify-center w-full'> 
                    <img className='w-60 h-72' src={book.image} alt="" />
                </div>
                <div className='flex flex-wrap gap-8 mt-2 ml-3'> 
                    {
                        book.tags.map (tag => <p className='text-green-700 '>{tag}</p>)
                    }
                </div>
               <div className='flex items-center'> 
                 <h1 className='truncate w-64 overflow-hidden text-clip text-xl font-semibold mt-2 text-wrap'>{book.bookName}</h1>
                <p className='bg-yellow-500 text-white px-2 py-0.5 rounded-full w-14 mt-2'>{book.yearOfPublishing}</p>
               </div>
                <p className='text-gray-600 mt-2'>By: {book.author}</p>
                <div className='flex justify-between mt-5'> 
                    <p className='text-[16px] text-gray-800 font-semibold'>{book.category}</p>
                    <div className='flex items-center gap-2'> 
                        <p className='text-[16px] text-gray-800 font-semibold'>{book.rating} </p>
                        <FaStarHalfStroke />
                    </div>
                </div>
            </div>
        </div>
         </Link>
    );
};

export default Book;