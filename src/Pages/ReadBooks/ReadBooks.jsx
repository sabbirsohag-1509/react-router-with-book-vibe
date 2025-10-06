import React from 'react';
import { FaBookOpenReader } from 'react-icons/fa6';
import { IoLocationOutline } from 'react-icons/io5';
import { LuBookOpenText } from 'react-icons/lu';
import { Link } from 'react-router';

const ReadBooks = ({book}) => {
    // console.log(book)
    return (
        <div className="flex flex-col md:flex-row gap-6 md:gap-10 mt-8 p-4 shadow-lg rounded-2xl hover:shadow-md transition-all duration-300 bg-white">
            <div className="flex justify-center md:justify-start"> 
                <img  className="shadow w-32 h-48 md:w-40 md:h-56 rounded-md object-cover"  src={book.image} alt="" />
            </div>

            <div className="flex flex-col justify-between space-y-3"> 
                <h1 className="text-xl md:text-2xl font-semibold">{book.bookName}</h1>
                <p className="text-base md:text-lg font-medium text-gray-600">By: {book.author}</p>
                <div className="flex flex-wrap items-center gap-3 md:gap-6"> 
                    <div> 
                        <p className='text-xl font-semibold'>Tags:</p>
                    </div>
                    <div className='flex gap-6'> 
                        {
                         book.tags.map (tag => <p className='text-green-700 '>#{tag}</p>)
                        }
                    </div>
                    <div className="flex items-center gap-1 text-sm md:text-base"> 
                       <IoLocationOutline /> 
                       <p className='font-semibold'> Year of Publishing: {book.yearOfPublishing}</p>
                    </div>
                </div>
                <div className='flex gap-10'> 
                    <div className="flex flex-wrap gap-6 text-sm md:text-base"> 
                    <FaBookOpenReader />
                    <p className='text-gray-500'>Publisher: {book.publisher}</p>
                  </div>
                  <div className='flex items-center gap-2'> 
                    <LuBookOpenText />
                    <p>Page: {book.totalPages}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 md:gap-6 items-center mt-3"> 
                    <div className="bg-[#a5eacc] rounded-full py-1 px-3 text-green-700 font-medium text-sm md:text-base"> 
                        <p>Category: {book.category}</p>
                    </div>
                    <div className="bg-[#a5eacc] rounded-full py-1 px-3 text-green-700 font-medium text-sm md:text-base"> 
                        <p>Rating: {book.rating}</p>
                    </div>
                    <div> 
                        <Link to={`/bookDetails/${book.bookId}`}> 
                            <button className="btn py-1 px-4 rounded-full bg-[#23BE0A] text-white hover:bg-[#1b8f08] transition">View Details</button>
                        </Link>
                    </div>
                    <div> 
                        <Link to='/'> 
                            <button className="btn py-1 px-4 rounded-full bg-[#59C6D2] text-white hover:bg-[#3aa6b1] transition">Visit Home</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReadBooks;