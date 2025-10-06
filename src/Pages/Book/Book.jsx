import React from 'react';
import '../../index.css'
import starImg from '../../assets/star.png'
import { useNavigate } from 'react-router';

const Book = ({book}) => {
    const {image,bookName,category,author,rating,tags,bookId} = book;

    let navigate = useNavigate()

    return (
        <div onClick={() => navigate(`/bookDetails/${bookId}`)} className='p-6 rounded-2xl border border-[#13131326]'>
            <div className='bg-[#1313130d] py-5 rounded-2xl mb-6'>
                <img className='w-[130px] h-[180px] mx-auto' src={image} alt="" />
            </div>
            <div className='flex justify-between mb-4'>
                <span className='text-[#23BE0A] bg-[#23BE0A0D] px-4 py-2 rounded-4xl fontStyle2 font-medium'>{tags[0]}</span>
                <span className='text-[#23BE0A] bg-[#23BE0A0D] px-4 py-2 rounded-4xl fontStyle2 font-medium'>{tags[1]}</span>
            </div>
            <div className='border-b border-dashed border-[#13131326]'>
                <h1 className='text-2xl font-bold fontStyle1 mb-4'>{bookName}</h1>
                <p className='text-[#131313cc] font-medium fontStyle2 mb-4'>By: {author}</p>
            </div>
            <div className='flex justify-between mt-5 fontStyle2 font-medium text-[#131313cc]'>
                <span>{category}</span>
                <span className='flex items-center gap-2'>{rating} 
                    <img src={starImg} alt="" />
                </span>
            </div>
        </div>
    );
};

export default Book;