import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Pages/Root/Root';
import Home from '../Pages/Home/Home';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import BookDetails from '../Pages/BookDetails/BookDetails';
import About from '../Pages/About/About';
import ListedBooks from '../Pages/ListedBooks/ListedBooks';


export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
        {
            index: true,
            path: '/',
            loader: () => fetch('booksData.json'),
            Component: Home,
        },
        {
          path: '/bookDetails/:id',
          loader: () => fetch('booksData.json'),
          Component: BookDetails
        },
        {
          path: 'listedBooks',
          loader: () => fetch('booksData.json'),
          Component: ListedBooks
        },
        {
          path: 'about',
          Component: About
        }
    ]
  }
]);