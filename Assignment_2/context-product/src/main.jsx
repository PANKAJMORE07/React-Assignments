import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

import { RecipeProvider } from './context/RecipeContext.jsx';

import 'bootstrap/dist/css/bootstrap.min.css';


createRoot(document.getElementById('root')).render(
  <RecipeProvider>
    <App />
  </RecipeProvider>,
)
