import React from 'react';
import Banner from '../Banner/Banner';
import Books from '../../Pages/Books/Books';
import { useLoaderData } from 'react-router';

const Home = () => {
    const books = useLoaderData();
    // console.log(books)
    return (
        <div>
            <main className='min-h-[calc(100vh-287px)]'> 
                <Banner></Banner>
                <Books books={books}></Books>

            </main> 
        </div>
    );
};

export default Home;