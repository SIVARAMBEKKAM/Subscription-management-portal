import React from 'react'
import "./addSubscription.css";

import { useNavigate } from "react-router-dom";

import {
  FiSearch,
  FiBell,
  FiHelpCircle,
  FiGrid,
  FiBarChart2,
  FiCreditCard,
  FiSettings,
  FiPieChart,
  FiUploadCloud,
  FiCalendar,
  FiX,
  FiCheckCircle,
} from "react-icons/fi";

function Sidebar() {
  const navigate = useNavigate();
  return (
  
    <>  <aside className="sidebar">
  
  <div className="sidebar-logo">
      <h2>SubOptimize</h2>
      <span>Enterprise Plan</span>
  </div>
          <nav className='side'>
  
            <div className="menu-item"           onClick={() => navigate("/dashboard")}
>
              <FiGrid />
              Dashboard
            </div>
  
            <div className="menu-item" onClick={()=>navigate("/Subscriptions")}>
              <FiBarChart2 />
              Subscriptions
            </div>
  
            <div className="menu-item" onClick={()=>navigate("/usage")}>
              <FiPieChart />
              Usage
            </div>
  
            <div className="menu-item">
              <FiCreditCard />
              Billing
            </div>
             <div className="menu-item" onClick={() => navigate("/Addsubscription")}>
              <FiCreditCard />
AddSubscriptions           </div>
  
  
            <div className="menu-item">
              <FiSearch />
              Insights
            </div>
  
            <div className="menu-item">
              <FiSettings />
              Settings
            </div>
  
          </nav>
         
          <div className="upgrade-card">
  
            Upgrade Plan
  
          </div>
  
          <div className="bottom-links">
  
            <span>Support</span>
  
            <span>Documentation</span>
  
          </div>
  
        </aside>
         <div className="mobile-bottom-nav">

   <div
  className="mobile-nav-item"
  onClick={() => {
    console.log("Dashboard clicked");
    navigate("/dashboard");
  }}
>
  <FiGrid />
  <span>Dashboard</span>
</div>

<div
    className="mobile-nav-item"
    onClick={() => navigate("/Subscriptions")}
>
    <FiBarChart2 />
    <span>Subscriptions</span>
</div>

    <div className="mobile-nav-item">
        <FiSearch />
        <span>Insights</span>
    </div>

    <div className="mobile-nav-item">
        <FiSettings />
        <span>Settings</span>
    </div>

</div></>
  
  )
}

export default Sidebar