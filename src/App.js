import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './pages/Login';
import RootLayout from './layout/RootLayout';
import Counter from './pages/Counter';
import Form from './pages/Form';
import GridPage from './pages/GridPage/gridPage';
import DataRender from './pages/DataRender'
import Graph from './pages/Graph';
const router = createBrowserRouter([
  {
    path: '/', element: <Login />,
  },
  {
    path: '/dashboard', element: <RootLayout />,
    children: [
      { path: 'grid', element: <GridPage /> },
      { path:'counter', element: <Counter />},
      { path:'form', element:<Form/>},
      { path:'list', element:<DataRender/>},
      { path:'graphs', element:<Graph/>}
    ]
  }
])

export default function App() {
  return(
    <RouterProvider router={router}/>
  )
}

