
import { useLoaderData, useNavigate, useParams } from 'react-router';
import { addToStoreDB } from '../../Utilities/AddToDB/AddToDB';


const BookDetails = () => {
    const books = useLoaderData()
    const {bookId } = useParams()
    // console.log(bookId)

    const bookDetail = books.find(book => book.bookId == bookId )
    // console.log(bookDetail)

    const handleMarkAsRead = (id) => {
        //Utilities
        //store with Id
        //where to store
        //array or collection 
        //if book is already exist then show a alert
        //if book is not exist then push in the collection or array
        
        addToStoreDB(id)
    }
    
    const navigate = useNavigate();

    return (
        <div className='max-w-4xl mx-auto mt-8 shadow-lg rounded-2xl p-5'>
            <div className='flex flex-col lg:flex-row gap-10 items-start'> 

                <div className='w-full lg:w-1/2 flex justify-center rounded-xl shadow-[0_0_20px_rgba(0,0,0,0.4)] object-cover'> 
                    <img src={bookDetail.image} alt="" />
                </div> 

                <div className='w-full lg:w-full space-y-2'> 
                    <h1 className='text-3xl font-semibold'>{bookDetail.bookName}</h1>
                    <p className='mt-3 text-lg font-semibold text-gray-600'>By: {bookDetail.author}</p>

                     <p className='text-xl text-gray-700 font-semibold mt-5'>{bookDetail.category}</p>
                     <hr />

                    <p className='mt-6'><span className='text-lg font-bold'>Review</span> <span className='text-sm text-gray-600'>: {bookDetail.review}</span></p>


                    <div className='mt-5 flex gap-10'> 
                            <div> 
                                <p className='text-lg font-bold'>Tags</p>
                            </div>
                            <div className='flex gap-5 items-center'> 
                                {
                                    bookDetail.tags.map(tag => <p className='text-green-700 '>#{tag}</p>)
                                }
                            </div>
                    </div>  
                    <div className='mt-5 flex gap-14 items-center'> 
                        <p className='text-gray-600'>Name Of Pages: </p>
                        <p className='font-bold'>{bookDetail.totalPages}</p>
                    </div>
                    <div className='mt-5 flex gap-14 items-center'> 
                        <p className='text-gray-600'>Publisher: </p>
                        <p className='font-bold'>{bookDetail.publisher}</p>
                    </div>
                    <div className='mt-5 flex gap-14 items-center'> 
                        <p className='text-gray-600'>Year of Publishing: </p>
                        <p className='font-bold'>{bookDetail.yearOfPublishing}</p>
                    </div>
                    <div className='mt-5 flex gap-14 items-center'> 
                        <p className='text-gray-600 text-justify'>Book Rating: </p>
                        <p className='font-bold text-justify'>{bookDetail.rating}</p>
                    </div>
                </div>
            </div>
              <div className='flex justify-center items-center gap-5 mt-7'> 

                    <button onClick={()=>handleMarkAsRead(parseInt(bookId))} className='btn rounded-xl py-2 px-10'>Mark as Read</button> 

                    <button className='btn bg-[#59C6D2] rounded-xl py-2 px-10 text-white'>Add to Wishlist</button>

                    <button onClick={()=>navigate(-1)} className='btn rounded-xl py-2 px-10'>Back</button>

                </div>
        </div>
    );
};

export default BookDetails;