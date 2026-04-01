import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import App from './App'
import Home from './components/pages/home'
import Login from './components/pages/login'
import Register from './components/pages/register'
import Feed from './components/pages/feed'
import CreateTwit from './components/pages/createtwit'
import TwitDetail from './components/pages/twitdetail'
import Profile from './components/pages/profile'
import ProtectedRoute from './components/auth/protectedroutes'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: 'feed', element: <ProtectedRoute><Feed /></ProtectedRoute> },
      { path: 'twit/new', element: <ProtectedRoute><CreateTwit /></ProtectedRoute> },
      { path: 'twit/:id', element: <TwitDetail /> },
      { path: 'profile/:id', element: <ProtectedRoute><Profile /></ProtectedRoute> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
