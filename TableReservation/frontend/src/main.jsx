import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {RouterProvider, createBrowserRouter} from 'react-router-dom'
import Home from './pages/Home.jsx'
import { Tables } from './pages/Tables.jsx'
import {Provider} from 'react-redux'
import store from './store/tableSlice.js'

const router = createBrowserRouter([
{
  path:"/", 
  element:<App/>,
  children:[
    {path:"/", element: <Tables/>}
  ]
}
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    </Provider>
 </StrictMode>,
)
