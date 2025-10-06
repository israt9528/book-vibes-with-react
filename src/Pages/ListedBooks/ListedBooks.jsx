import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { getStoredData } from '../../Utility/StoredDataInLS';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import Book from '../Book/Book';

const ListedBooks = () => {
    const books = useLoaderData()
    const [readList, setReadList] = useState([])
    const [sort, setSort] = useState('')

    console.log(books);
    useEffect(()=>{
       const storedData = getStoredData()
    const data = storedData.map(id => parseInt(id))

    const myReadList = books.filter(book => data.includes(book.bookId))
    setReadList(myReadList)    
    },[])
    
    const handleSort = type => {
        setSort(type)
        if(type === 'rating') {
            const sortedByRating = [...readList].sort((a,b) => a.rating - b.rating)
            setReadList(sortedByRating)
        }
        if(type === 'pages') {
            const sortedByPages = [...readList].sort((a,b) => a.totalPages - b.totalPages)
            setReadList(sortedByPages)
        }


    }
    
    return (
        <div>
            <div className='bg-[#1313130d] py-10 rounded-2xl my-10'>
                <p className='text-3xl font-bold text-center'>Books</p>
            </div>

            <div className='text-center my-10'>
                <div className="dropdown dropdown-start">
                <div tabIndex={0} role="button" className="btn m-1">Sort By ⬇️</div>
                 <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                    <li onClick={()=>handleSort('rating')}><a>Rating</a></li>
                    <li onClick={()=>handleSort('pages')}><a>Number of pages</a></li>
                 </ul>
                </div>
            </div>

            <Tabs>
    <TabList>
      <Tab>Read Books</Tab>
      <Tab>Whishlist Books</Tab>
    </TabList>

    <TabPanel>
     <div className='my-10 grid grid-cols-3 gap-5'>
         {
        readList.map(book => <Book book={book}></Book>)
      }
     </div>
    </TabPanel>
    <TabPanel>
      <h2>Any content 2</h2>
    </TabPanel>
  </Tabs>
        </div>
    );
};

export default ListedBooks;