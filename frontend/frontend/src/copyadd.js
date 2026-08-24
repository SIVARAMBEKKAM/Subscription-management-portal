import React, { useState } from "react";
import "./addSubscription.css";
import Sidebar from "./sidebar";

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


function AddSubscription() {
  const [billingCycle, setBillingCycle] = useState("Monthly");
  const [category, setCategory] = useState("");
const [customCategory, setCustomCategory] = useState("");

  return (
    <div className="subscription-layout">

      {/* ===========================
            SIDEBAR
      ============================ */}
      <Sidebar/>


      {/* ===========================
              MAIN
      ============================ */}

      <div className="main-content">
        <div className="name">
          <span>SubOptimize</span>
        </div>

        {/* Header */}

        <header className="top-header">

          <div className="search-box">

            <FiSearch />

            <input
              type="text"
              placeholder="Search subscriptions..."
            />

          </div>

          <div className="header-right">

            <FiBell />

            <FiHelpCircle />

            {/* <div className="profile">

              <div>

                <strong>Alex Rivera</strong>

                <small>Admin</small>

              </div>

              <div className="avatar"></div>

            </div> */}

          </div>

        </header>

        {/* TITLE */}

        <section className="page-title">

          <h1>Add New Subscription</h1>

          <p>
            Track your organizational tools and recurring
            expenses in one place.
          </p>

        </section>

        {/* FORM CARD */}

        <div className="form-card">

          {/* =======================
             SECTION 1
          ======================== */}

          <section className="form-section">

            <div className="section-title">

              <div className="step-circle">1</div>

              <h3>Vendor Information</h3>

            </div>

            <div className="grid-2">

              <div className="input-group">

                <label>Vendor Name</label>

                <input
                  placeholder="e.g. Netflix, AWS, Slack"
                />

              </div>

           <div className="input-group">
    <label>Category</label>

    <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
    >
        <option value="">Select Category</option>

        <option>Software</option>
        <option>Cloud Services</option>
        <option>Streaming</option>
        <option>Productivity</option>
        <option>Communication</option>
        <option>Development Tools</option>
        <option>Design</option>
        <option>Marketing</option>
        <option>Finance</option>
        <option>Education</option>
        <option>Security</option>
        <option>Storage</option>
        <option>Hosting</option>
        <option>AI Tools</option>
        <option>HR & Payroll</option>
        <option>CRM</option>
        <option>Analytics</option>
        <option>Other</option>

        <option value="Custom">+ Add Custom Category</option>

    </select>
</div>

{category === "Custom" && (
    <div className="input-group">
        <label>Custom Category</label>

        <input
            type="text"
            placeholder="Enter category name"
            value={customCategory}
            onChange={(e) =>
                setCustomCategory(e.target.value)
            }
        />
    </div>
)}

            </div>

          </section>

          {/* =======================
             SECTION 2
          ======================== */}

          <section className="form-section">

            <div className="section-title">

              <div className="step-circle">2</div>

              <h3>Billing Details</h3>

            </div>

            <div className="billing-grid">

              <div className="input-group">

                <label>Amount</label>

                <input placeholder="$ 0.00" />

              </div>

              <div className="input-group">

                <label>Billing Cycle</label>

                <div className="toggle-group">

                  <button
                    className={
                      billingCycle === "Monthly"
                        ? "active"
                        : ""
                    }
                    onClick={() =>
                      setBillingCycle("Monthly")
                    }
                  >
                    Monthly
                  </button>

                  <button
                    className={
                      billingCycle === "Yearly"
                        ? "active"
                        : ""
                    }
                    onClick={() =>
                      setBillingCycle("Yearly")
                    }
                  >
                    Yearly
                  </button>

                </div>

              </div>

              <div className="input-group">

                <label>Renewal Date</label>

                <div className="date-box">

                  <FiCalendar />

                  <input
                    placeholder="mm/dd/yyyy"
                  />

                </div>

              </div>

            </div>

          </section>

          {/* =======================
             SECTION 3
          ======================== */}

          <section className="form-section">

            <div className="section-title">

              <div className="step-circle">3</div>

              <h3>Additional Info</h3>

            </div>

            <div className="input-group">

              <label>Notes</label>

              <textarea
                rows={5}
                placeholder="Internal justification, department allocation, or seat limits..."
              ></textarea>

            </div>

            <div className="input-group">

              <label>Attachment for receipts</label>

              <div className="upload-box">

                <FiUploadCloud size={34}  />

                <p>Click to upload or drag and drop</p>

                <span>PDF, JPG, or PNG up to 10MB</span>

              </div>

            </div>

          </section>

          {/* BUTTONS */}

          <div className="action-buttons">

            <button className="cancel-btn">
              Cancel
            </button>

            <button className="save-btn">

              Save Subscription

              <FiCheckCircle />

            </button>

          </div>

        </div>

        {/* INFO CARDS */}

        <div className="tips">

          <div className="tip-card">

            <h4>💡 Pro Tip</h4>

            <p>
              Subscriptions with yearly billing cycles
              often offer a 15-20% discount.
            </p>

          </div>

          <div className="tip-card green">

            <h4>🛡 Secure Storage</h4>

            <p>
              All uploaded receipts are encrypted and
              securely stored.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddSubscription;