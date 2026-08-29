import React, { useEffect, useState } from "react";
import "./subscriptions.css";
import Sidebar from "./sidebar";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  FiSearch,
  FiPlus,
  FiFilter,
  FiMoreVertical,
  FiChevronRight,
} from "react-icons/fi";

function Subscriptions() {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [subscriptions, setSubscriptions] = useState([]);

  const [filteredSubscriptions, setFilteredSubscriptions] = useState([]);

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  const [status, setStatus] = useState("All");

  const [monthlySpend, setMonthlySpend] = useState(0);

  useEffect(() => {

    getSubscriptions();

  }, []);

  useEffect(() => {

    filterSubscriptions();

  }, [subscriptions, search, category, status]);



  // ===========================
  // Fetch Subscriptions
  // ===========================

  const getSubscriptions = async () => {

    try {

      const res = await axios.get(

        `hhttps://subscription-management-portal.onrender.com/api/subscription/${user._id}`

      );
      console.log(user);
console.log(user._id);

      setSubscriptions(res.data.subscriptions);

      calculateMonthlySpend(res.data.subscriptions);

    }

    catch (err) {

      console.log(err);

    }

  };



  // ===========================
  // Monthly Spend
  // ===========================

  const calculateMonthlySpend = (data) => {

    let total = 0;

    data.forEach((item) => {

      total += Number(item.amount);

    });

    setMonthlySpend(total);

  };



  // ===========================
  // Search & Filter
  // ===========================

  const filterSubscriptions = () => {

    let data = [...subscriptions];



    if (search !== "") {

      data = data.filter((item) =>

        item.vendor

          .toLowerCase()

          .includes(search.toLowerCase())

      );

    }



    if (category !== "All") {

      data = data.filter(

        (item) => item.category === category

      );

    }



    if (status !== "All") {

      data = data.filter(

        (item) => item.status === status

      );

    }



    setFilteredSubscriptions(data);

  };



  return (

    <>

      <Sidebar />



      <div className="subscriptions-page">

        {/* HEADER */}

        <div className="subscriptions-header">

          <div>

            <h1>My Subscriptions</h1>

            <p>

              Manage and optimize all your subscriptions in one place.

            </p>

          </div>



          <button

            className="add-subscription-btn"

            onClick={() => navigate("/Addsubscription")}

          >

            <FiPlus />

            Add Subscription

          </button>

        </div>



        {/* SEARCH */}

        <div className="subscription-toolbar">

          <div className="search-bar">

            <FiSearch />

            <input

              type="text"

              placeholder="Search subscriptions..."

              value={search}

              onChange={(e) =>

                setSearch(e.target.value)

              }

            />

          </div>



          <button className="filter-btn">

            <FiFilter />

            Filters

          </button>

        </div>



        {/* FILTERS */}

        <div className="filters">

          <select

            value={category}

            onChange={(e) =>

              setCategory(e.target.value)

            }

          >

            <option>All</option>

            <option>Streaming</option>

            <option>Hosting</option>

            <option>Development</option>

            <option>Design</option>

            <option>Software</option>

            <option>Cloud Services</option>

            <option>Marketing</option>

          </select>



          <select

            value={status}

            onChange={(e) =>

              setStatus(e.target.value)

            }

          >

            <option>All</option>

            <option>Active</option>

            <option>Paused</option>

            <option>Expired</option>

          </select>



          <div className="burn-card">

            <span>Monthly Spend</span>

            <h2>

             ₹{monthlySpend.toFixed(2)}

            </h2>

          </div>

        </div>        {/* ================= TABLE ================= */}

        <div className="subscriptions-table">

          <div className="table-head">

            <span>Vendor</span>

            <span>Category</span>

            <span>Billing</span>

            <span>Renewal</span>

            <span>Status</span>

            <span></span>

          </div>

          {filteredSubscriptions.length === 0 ? (

            <div className="no-data">

              No subscriptions found.

            </div>

          ) : (

            filteredSubscriptions.map((item) => (

              <div
                className="table-row"
                key={item._id}
                    onClick={() => navigate(`/subscription/${item._id}`)}

              >

                <div className="vendor">

                  <img

                    src={
                      item.logo ||
                      "/logos/default.png"
                    }

                    alt={item.vendor}

                  />

                  <div>

                    <h4>{item.vendor}</h4>

                    <p>{item.billingCycle}</p>

                  </div>

                </div>

                <span>

                  {item.category}

                </span>

                <span>

                  ₹{item.amount}

                </span>

                <span>

                  {new Date(
                    item.renewalDate
                  ).toLocaleDateString()}

                </span>

                <span
                  className={`status ${item.status.toLowerCase()}`}
                >

                  {item.status}

                </span>

                <button className="action">

                  <FiMoreVertical />

                </button>

              </div>

            ))

          )}

        </div>





        {/* ================= MOBILE ================= */}

        <div className="mobile-cards">

          {filteredSubscriptions.map((item) => (

            <div
              className="subscription-card"
              key={item._id}
              onClick={() => navigate(`/subscription/${item._id}`)}

            >

              <div className="card-top">

                <div className="vendor">

                  <img

                    src={
                      item.logo ||
                      "/logos/default.png"
                    }

                    alt={item.vendor}

                  />

                  <div>

                    <h3>

                      {item.vendor}

                    </h3>

                    <p>

                      {item.category}

                    </p>

                  </div>

                </div>

                <FiChevronRight />

              </div>

              <div className="card-middle">

                <span>

                  ₹{item.amount}

                </span>

                <span>

                  {item.billingCycle}

                </span>

              </div>

              <div className="card-bottom">

                <span>

                  Renewal :

                  {" "}

                  {new Date(
                    item.renewalDate
                  ).toLocaleDateString()}

                </span>

                <span
                  className={`status ${item.status.toLowerCase()}`}
                >

                  {item.status}

                </span>

              </div>

            </div>

          ))}

        </div>





        {/* ================= INFO ================= */}

        <div className="optimization-card">

          <div>

            <h2>

              💡 Optimization Opportunity

            </h2>

            <p>

              Review subscriptions with yearly plans to

              identify opportunities for savings.

            </p>

          </div>

          <button>

            View Details

          </button>

        </div>

      </div>



      {/* Floating Button */}

      <button

        className="floating-btn"

        onClick={() =>

          navigate("/Addsubscription")

        }

      >

        <FiPlus />

      </button>

    </>

  );

}

export default Subscriptions;