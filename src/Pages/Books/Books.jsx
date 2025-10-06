import React, { Suspense, useEffect, useState } from 'react';
import Book from '../Book/Book';
import '../../index.css'

const Books = ({books}) => {
    

    // const [allBooks, setAllBooks] = useState([])

    // useEffect(() => {
    //     fetch('booksData.json')
    //     .then(res => res.json())
    //     .then(data => setAllBooks(data))
    // }, [])

    // const booksPromise = fetch('booksData.json').then(res => res.json())

    return (
        <div className='mb-20'>
            <h2 className='text-4xl font-bold fontStyle1 text-center'>Books</h2>
            <Suspense fallback={<span>Loading....</span>}>
                <div className='grid grid-cols-3 gap-6 mt-9'>
                {
                    books.map(book => <Book key={book.bookId} book={book}></Book>)
                }
            </div>
            </Suspense>
        </div>
    );
};

export default Books;