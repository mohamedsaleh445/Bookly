import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout'
import Home from './components/Home'
import Bookdetails from './components/Bookdetails'
import Authordetails from './components/Authordetails'
import BookApiProvider from './context/books'
import FavouriteProvider from './context/favourite'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import UserProvider from './context/user'
import Login from './components/Login'
import Signup from './components/Signup'
import MyFavourite from './components/MyFavourite'







export default function App() {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [{
        index: true,
        element: <Home />
      }, {
        path: '/bookdetails/*',
        element: <Bookdetails />
      }, {
        path: '/authordetails/*',
        element: <Authordetails />
      }, {
        path: '/login',
        element: <Login />
      }, {
        path: '/signup',
        element: <Signup />

      }, {
        path: '/myfavourite',
        element: <MyFavourite />
      }
      ]
    }])







  return (
    <>
      <UserProvider>
        <FavouriteProvider>
          <BookApiProvider>
            <RouterProvider router={router} />
          </BookApiProvider>
        </FavouriteProvider>
      </UserProvider>
    </>
  )
}

