import React from 'react';
import '../../index.css'
import bannerImg from '../../assets/books.jpg'

const Banner = () => {
    return (
        <div className='flex justify-center items-center gap-24 px-24 py-20 bg-[#1313130d] rounded-3xl my-20'>
            <div>
                <h1 className='text-6xl font-bold fontStyle1'>Books to freshen up <br />
                     your bookshelf</h1>
                <button className="btn bg-[#23BE0A] text-white rounded mt-12 fontStyle2">View The List</button>
            </div>
            <div>
                <img className='w-[320px]' src={bannerImg} alt="" />
            </div>
        </div>
    );
};

export default Banner;