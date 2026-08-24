import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login";
import "./App.css";
import Dashboard from "./dashboard";
import Register from "./register";
import Addsubscription from "./Addsubscription";
import Subscriptions from "./Subscriptions";
import SubscriptionDetails from "./SubscriptionDetails";
import EditSubscription from "./EditSubscription";
import Usage from "./usage";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path='/Register' element={<Register/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/Addsubscription' element={<Addsubscription/>}></Route>
        <Route path="/Subscriptions" element={<Subscriptions/>}></Route>
        <Route
    path="/editSubscription/:id"
    element={<EditSubscription/>}
    
/>


<Route
    path="/usage"
    element={<Usage/>}
/>

<Route
  path="/subscription/:id"
  element={<SubscriptionDetails />}
/>
        
        
      </Routes>
    </Router>
  );
}

export default App;