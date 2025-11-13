import './App.css'
import Users from './pages/Users'
import { Provider } from 'react-redux'
import store from './controller/redux/store'

function App() {
  return (
    <>
      <Provider store={store}>
        <Users />
      </Provider>
    </>
  )
}

export default App
