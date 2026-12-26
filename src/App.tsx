import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import AccountPlaceholder from './pages/Account/AccountPlaceholder'
import Login from './pages/Account/Login/Login'
import './App.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Login /> },
      { path: 'about', element: <About /> },
      { path: 'home', element: <Home /> },
      {
        path: 'register',
        element: (
          <AccountPlaceholder
            title="Create your account"
            message="Account registration is not available yet."
          />
        ),
      },
      {
        path: 'forgot-password',
        element: (
          <AccountPlaceholder
            title="Reset your password"
            message="Password reset is not available yet."
          />
        ),
      },
      { path: 'contact', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
