import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Components/Root/Root';
import Home from '../Components/Home/Home';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import BookDetails from '../Pages/BookDetails/BookDetails';
import ReadList from '../Pages/ReadList/ReadList';
import PagesToRead from '../Pages/PagesToRead/PagesToRead';
import About from '../Pages/About/About';


export const router = createBrowserRouter([
  {
    path:'/',
    Component: Root,
    errorElement:<ErrorPage/>,
    children: [ 
      {
        index: true, 
        loader:()=> fetch(`/booksData.json`),
        Component: Home
      },
      {
        path:'/bookDetails/:bookId',
        loader:() => fetch(`/booksData.json`),
        Component: BookDetails
      },
      {
        path:'readList',
        loader:() => fetch(`/booksData.json`),
        Component: ReadList
      },
      {
        path:'/pagesToRead',
        loader:()=> fetch(`/booksData.json`),
        Component: PagesToRead
      },
      {
        path:'/about',
        Component: About
      }
    ]
  }
]);