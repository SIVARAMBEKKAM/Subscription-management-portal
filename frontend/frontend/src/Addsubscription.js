import React, { useState } from "react";
import "./addSubscription.css";
import Sidebar from "./sidebar";
import axios from "axios";

import {
  FiSearch,
  FiBell,
  FiHelpCircle,
  FiUploadCloud,
  FiCalendar,
  FiCheckCircle,
} from "react-icons/fi";

function AddSubscription() {

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [formData, setFormData] = useState({
    vendor: "",
    category: "",
    amount: "",
    billingCycle: "Monthly",
    renewalDate: "",
    notes: "",
    status: "Active"
  });

  const [customCategory, setCustomCategory] = useState("");

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  };

  const saveSubscription = async () => {

    if (!user || !user._id) {
      alert("You must be logged in to add a subscription. Please log in and try again.");
      return;
    }

    try {

      const data = {

        userId: user._id,

        vendor: formData.vendor,

        category:
          formData.category === "Custom"
            ? customCategory
            : formData.category,

        amount: Number(formData.amount),

        billingCycle: formData.billingCycle,

        renewalDate: formData.renewalDate,

        status: formData.status,

        notes: formData.notes

      };

      const res = await axios.post(

        "https://subscription-management-portal.onrender.com/api/subscription/add",

        data

      );

      alert(res.data.message);

      setFormData({

        vendor: "",

        category: "",

        amount: "",

        billingCycle: "Monthly",

        renewalDate: "",

        notes: "",

        status: "Active"

      });

      setCustomCategory("");

    }

catch (err) {

    console.log("Complete Error:", err);

    console.log("Response:", err.response);

    console.log("Response Data:", err.response?.data);

    console.log("Message:", err.message);

    alert(err.response?.data?.message || err.message);

}

  };

  return (

    <div className="subscription-layout">

      <Sidebar />

      <div className="main-content">

        <div className="name">
          <span>SubOptimize</span>
        </div>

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

          </div>

        </header>

        <section className="page-title">

          <h1>Add New Subscription</h1>

          <p>

            Track your organizational tools and recurring
            expenses in one place.

          </p>

        </section>

        <div className="form-card">

          {/* Vendor Information */}

          <section className="form-section">

            <div className="section-title">

              <div className="step-circle">1</div>

              <h3>Vendor Information</h3>

            </div>

            <div className="grid-2">

              <div className="input-group">

                <label>Vendor Name</label>

                <input

                  name="vendor"

                  value={formData.vendor}

                  onChange={handleChange}

                  placeholder="e.g. Netflix, AWS, Slack"

                />

              </div>

              <div className="input-group">

                <label>Category</label>

                <select

                  name="category"

                  value={formData.category}

                  onChange={handleChange}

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

                  <option value="Custom">

                    + Add Custom Category

                  </option>

                </select>

              </div>

            </div>

            {formData.category === "Custom" && (

              <div className="input-group">

                <label>Custom Category</label>

                <input

                  type="text"

                  placeholder="Enter category"

                  value={customCategory}

                  onChange={(e) =>
                    setCustomCategory(e.target.value)
                  }

                />

              </div>

            )}

          </section>

          {/* Billing */}

          <section className="form-section">

            <div className="section-title">

              <div className="step-circle">2</div>

              <h3>Billing Details</h3>

            </div>

            <div className="billing-grid">

              <div className="input-group">

                <label>Amount</label>

                <input

                  type="number"

                  name="amount"

                  value={formData.amount}

                  onChange={handleChange}

                  placeholder="$0.00"

                />

              </div>

              <div className="input-group">

                <label>Billing Cycle</label>

                <div className="toggle-group">

                  <button

                    type="button"

                    className={
                      formData.billingCycle === "Monthly"
                        ? "active"
                        : ""
                    }

                    onClick={() =>
                      setFormData({
                        ...formData,
                        billingCycle: "Monthly"
                      })
                    }

                  >

                    Monthly

                  </button>

                  <button

                    type="button"

                    className={
                      formData.billingCycle === "Yearly"
                        ? "active"
                        : ""
                    }

                    onClick={() =>
                      setFormData({
                        ...formData,
                        billingCycle: "Yearly"
                      })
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

                    type="date"

                    name="renewalDate"

                    value={formData.renewalDate}

                    onChange={handleChange}

                  />

                </div>

              </div>

            </div>

          </section>
                    {/* =======================
              SECTION 3
          ======================= */}

          <section className="form-section">

            <div className="section-title">

              <div className="step-circle">3</div>

              <h3>Additional Information</h3>

            </div>

            <div className="input-group">

              <label>Notes</label>

              <textarea

                name="notes"

                rows={5}

                value={formData.notes}

                onChange={handleChange}

                placeholder="Internal justification, department allocation, seat limits, renewal instructions..."

              />

            </div>

            <div className="input-group">

              <label>Attachment (Optional)</label>

              <div className="upload-box">

                <FiUploadCloud size={36} />

                <h4>Upload Receipt or Invoice</h4>

                <p>

                  Click to upload or drag and drop your file

                </p>

                <span>

                  PDF, JPG or PNG (Max 10MB)

                </span>

              </div>

            </div>

          </section>



          {/* =======================
                ACTION BUTTONS
          ======================= */}

          <div className="action-buttons">

            <button

              type="button"

              className="cancel-btn"

              onClick={() => {

                setFormData({

                  vendor: "",

                  category: "",

                  amount: "",

                  billingCycle: "Monthly",

                  renewalDate: "",

                  notes: "",

                  status: "Active"

                });

                setCustomCategory("");

              }}

            >

              Cancel

            </button>



            <button

              type="button"

              className="save-btn"

              onClick={saveSubscription}

            >

              Save Subscription

              <FiCheckCircle />

            </button>

          </div>

        </div>



        {/* =======================
              INFORMATION CARDS
        ======================= */}

        <div className="tips">

          <div className="tip-card">

            <h4>💡 Pro Tip</h4>

            <p>

              Organizations can often save money by switching

              monthly subscriptions to yearly plans where appropriate.

            </p>

          </div>



          <div className="tip-card green">

            <h4>🛡 Secure Storage</h4>

            <p>

              Your subscription details are stored securely and

              can be updated anytime.

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default AddSubscription;