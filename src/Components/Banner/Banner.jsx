import React from 'react';

const Banner = () => {
    return (
        <div className='max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center justify-around gap-8 md:gap-14 bg-gradient-to-r from-green-50 to-green-100 rounded-2xl shadow-sm pt-10'>
            <div className='text-center'> 
                <h1 className='text-4xl font-semibold leading-15'>Books to freshen up<br />your bookshelf</h1>

                <button className='btn bg-[#23BE0A] text-white rounded-xl mt-3 '>View The List</button>
            </div>
            <div> 
                <img className='w-72 h-80' src="/banner-book.png" alt="" />
            </div>
        </div>
    );
};

export default Banner;