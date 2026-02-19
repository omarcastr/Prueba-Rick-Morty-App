import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux' // Importante
import { store } from './app/store'    // Tu store configurado
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
)

