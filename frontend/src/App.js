
import './App.css';
import {Switch,Route,BrowserRouter} from 'react-router-dom'

import Register from './components/Resgister'

import Login from './components/Login';
import Home from './components/Home';
import Protected from './components/Protected'


function App() {
  return (
    <BrowserRouter>
      <Switch>
      <Route path="/register" component={Register}/>
      <Route path='/login' component={Login}/>
       <Protected exact path="/" component={Home}/>
    </Switch>
    </BrowserRouter>
  )
}

export default App;
