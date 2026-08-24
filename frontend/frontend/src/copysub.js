import React, { useEffect, useState } from "react";
import "./subscriptions.css";
import Sidebar from "./sidebar";

import {
  FiSearch,
  FiPlus,
  FiFilter,
  FiMoreVertical,
  FiChevronRight,
} from "react-icons/fi";

function Subscriptions() {

  // Dummy data (Replace with backend later)

  const [subscriptions, setSubscriptions] = useState([]);

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  const [status, setStatus] = useState("All");

  useEffect(() => {

    setSubscriptions([
      {
        id: 1,
        vendor: "Netflix",
        logo: "/logos/netflix.png",
        category: "Streaming",
        amount: "$19.99",
        cycle: "Monthly",
        renewal: "Tomorrow",
        status: "Active",
      },
      {
        id: 2,
        vendor: "Hostinger",
        logo: "/logos/hostinger.png",
        category: "Hosting",
        amount: "$9.99",
        cycle: "Monthly",
        renewal: "5 days",
        status: "Active",
      },
      {
        id: 3,
        vendor: "GitHub",
        logo: "/logos/github.png",
        category: "Development",
        amount: "$49",
        cycle: "Monthly",
        renewal: "12 days",
        status: "Paused",
      },
      {
        id: 4,
        vendor: "Canva",
        logo: "/logos/canva.png",
        category: "Design",
        amount: "$14.99",
        cycle: "Monthly",
        renewal: "18 days",
        status: "Active",
      },
    ]);

  }, []);

  return (
    <><Sidebar/>

    <div className="subscriptions-page">

      {/* ================= HEADER ================= */}

      <div className="subscriptions-header">

        <div>

          <h1>My Subscriptions</h1>

          <p>
            Manage and optimize all your subscriptions
            in one place.
          </p>

        </div>

        <button className="add-subscription-btn">

          <FiPlus />

          Add Subscription

        </button>

      </div>

      {/* ================= SEARCH ================= */}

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

      {/* ================= FILTERS ================= */}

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

          <h2>$93.97</h2>

        </div>

      </div>

      {/* ================= TABLE ================= */}

      <div className="subscriptions-table">

        <div className="table-head">

          <span>Vendor</span>

          <span>Category</span>

          <span>Billing</span>

          <span>Renewal</span>

          <span>Status</span>

          <span></span>

        </div>

        {subscriptions.map((item) => (

          <div
            className="table-row"
            key={item.id}
          >

            <div className="vendor">

              <img
                src={item.logo}
                alt={item.vendor}
              />

              <div>

                <h4>{item.vendor}</h4>

                <p>{item.cycle}</p>

              </div>

            </div>

            <span>

              {item.category}

            </span>

            <span>

              {item.amount}

            </span>

            <span>

              {item.renewal}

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

        ))}

      </div>

      {/* ================= MOBILE CARDS ================= */}

      <div className="mobile-cards">

        {subscriptions.map((item) => (

          <div
            className="subscription-card"
            key={item.id}
          >

            <div className="card-top">

              <div className="vendor">

                <img
                  src={item.logo}
                  alt=""
                />

                <div>

                  <h3>{item.vendor}</h3>

                  <p>{item.category}</p>

                </div>

              </div>

              <FiChevronRight />

            </div>

            <div className="card-middle">

              <span>

                {item.amount}

              </span>

              <span>

                {item.cycle}

              </span>

            </div>

            <div className="card-bottom">

              <span>

                Renewal : {item.renewal}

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

      {/* ================= OPTIMIZATION ================= */}

      <div className="optimization-card">

        <div>

          <h2>

            💡 Optimization Opportunity

          </h2>

          <p>

            You can save approximately
            <strong> $20/month </strong>
            by switching annual billing.

          </p>

        </div>

        <button>

          View Details

        </button>

      </div>

      {/* ================= FLOAT BUTTON ================= */}


    </div> 
      <button className="floating-btn">

        <FiPlus />

      </button>
    </>

  );

}

export default Subscriptions;