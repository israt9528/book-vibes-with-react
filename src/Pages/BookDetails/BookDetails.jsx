import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToLS } from '../../Utility/StoredDataInLS';

const BookDetails = () => {
    const {id} = useParams()
    const bookId = parseInt(id)
    const books = useLoaderData()
    const details = books.find(book => book.bookId === bookId)
    const {image,bookName,category,author,rating,tags,publisher,review,totalPages,yearOfPublishing} = details;
    
    const handleReadList = (id) => {
       addToLS(id)
    }
    return (
        <div className='flex my-10 gap-14'>
            <div className='bg-[#1313130d] py-20 rounded-2xl mb-6 flex-1'>
                <img className='mx-auto rounded-2xl h-[500px]' src={image} alt="" />
            </div>
            <div className='flex-1'>
                <div className='border-b border-[#13131326]'>
                   <h1 className='text-2xl font-bold fontStyle1 mb-4'>{bookName}</h1>
                   <p className='text-[#131313cc] font-medium fontStyle2 mb-4'>By: {author}</p>
                </div>
                <div className='border-b border-[#13131326] py-4'>
                   <span className='text-[#131313cc] font-medium fontStyle2'>{category}</span>
                </div>
                <div className='my-5 fontStyle2'>
                    <p className='font-bold'>Review: <span className='text-[#131313cc] font-normal'>{review}</span></p>
                </div>
                <div className='space-x-4 pb-5 border-b border-[#13131326]'>
                    <span className='font-bold fontStyle2'>Tag</span>
                    <span className='text-[#23BE0A] bg-[#23BE0A0D] px-4 py-2 rounded-4xl fontStyle2 font-medium'>#{tags[0]}</span>
                    <span className='text-[#23BE0A] bg-[#23BE0A0D] px-4 py-2 rounded-4xl fontStyle2 font-medium'>#{tags[1]}</span>
                </div>
                <div className='flex gap-10 my-5'>
                    <div>
                        <ul className='space-y-3 fontStyle2 text-[#131313cc]'>
                            <li>Number of Pages</li>
                            <li>Publishers</li>
                            <li>Year of Publishing</li>
                            <li>Rating</li>
                        </ul>
                    </div>
                    <div>
                         <ul className='space-y-3 fontStyle2 font-bold'>
                            <li>{totalPages}</li>
                            <li>{publisher}</li>
                            <li>{yearOfPublishing}</li>
                            <li>{rating}</li>
                        </ul>
                    </div>
                </div>
                <div className='space-x-3'>
                    <a onClick={()=>handleReadList(id)} className="btn rounded">Read</a>
                    <a className="btn bg-[#59C6D2] text-white rounded">Wishlist</a>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;