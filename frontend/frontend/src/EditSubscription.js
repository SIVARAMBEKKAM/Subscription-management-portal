import React, { useEffect, useState } from "react";
import "./addSubscription.css";
import Sidebar from "./sidebar";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

import {
  FiSearch,
  FiBell,
  FiHelpCircle,
  FiCalendar,
  FiUploadCloud,
  FiCheckCircle,
} from "react-icons/fi";

function EditSubscription() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [loading, setLoading] = useState(true);

    const [vendor, setVendor] = useState("");

    const [category, setCategory] = useState("");

    const [customCategory, setCustomCategory] = useState("");

    const [amount, setAmount] = useState("");

    const [billingCycle, setBillingCycle] = useState("Monthly");

    const [renewalDate, setRenewalDate] = useState("");

    const [status, setStatus] = useState("Active");

    const [notes, setNotes] = useState("");



    useEffect(() => {

        getSubscription();

    }, []);



    const getSubscription = async () => {

        try {

            const res = await axios.get(

                `https://subscription-management-portal.onrender.com/api/subscription/details/${id}`

            );

            const sub = res.data.subscription;

            setVendor(sub.vendor);

            setCategory(sub.category);

            setAmount(sub.amount);

            setBillingCycle(sub.billingCycle);

            setRenewalDate(

                sub.renewalDate.substring(0,10)

            );

            setStatus(sub.status);

            setNotes(sub.notes);

        }

        catch(err){

            console.log(err);

        }

        finally{

            setLoading(false);

        }

    };



    const updateSubscription = async () => {

        try{

            await axios.put(

                `http://localhost:8000/api/subscription/update/${id}`,

                {

                    vendor,

                    category:

                        category==="Custom"

                        ?

                        customCategory

                        :

                        category,

                    amount,

                    billingCycle,

                    renewalDate,

                    status,

                    notes

                }

            );

            alert("Subscription Updated Successfully");

            navigate("/Subscriptions");

        }

        catch(err){

            console.log(err);

            alert("Unable to Update Subscription");

        }

    };



    if(loading){

        return <h2>Loading...</h2>;

    }



    return(

<div className="subscription-layout">

<Sidebar/>

<div className="main-content">

<div className="name">

<span>

SubOptimize

</span>

</div>

<header className="top-header">

<div className="search-box">

<FiSearch/>

<input

type="text"

placeholder="Search subscriptions..."

/>

</div>

<div className="header-right">

<FiBell/>

<FiHelpCircle/>

</div>

</header>

<section className="page-title">

<h1>

Edit Subscription

</h1>

<p>

Update your subscription information.

</p>

</section>

<div className="form-card">

{/* ==========================
        SECTION 1
========================== */}

<section className="form-section">

<div className="section-title">

<div className="step-circle">

1

</div>

<h3>

Vendor Information

</h3>

</div>

<div className="grid-2">

<div className="input-group">

<label>

Vendor Name

</label>

<input

value={vendor}

onChange={(e)=>

setVendor(e.target.value)

}

/>

</div>

<div className="input-group">

<label>

Category

</label>

<select

value={category}

onChange={(e)=>

setCategory(e.target.value)

}

>

<option value="Software">Software</option>

<option value="Cloud Services">Cloud Services</option>

<option value="Streaming">Streaming</option>

<option value="Productivity">Productivity</option>

<option value="Communication">Communication</option>

<option value="Development Tools">Development Tools</option>

<option value="Design">Design</option>

<option value="Marketing">Marketing</option>

<option value="Finance">Finance</option>

<option value="Education">Education</option>

<option value="Security">Security</option>

<option value="Storage">Storage</option>

<option value="Hosting">Hosting</option>

<option value="AI Tools">AI Tools</option>

<option value="CRM">CRM</option>

<option value="Analytics">Analytics</option>

<option value="Custom">

Custom

</option>

</select>

</div>

{category==="Custom" && (

<div className="input-group">

<label>

Custom Category

</label>

<input

value={customCategory}

onChange={(e)=>

setCustomCategory(

e.target.value

)

}

/>

</div>

)}

</div>

</section>{/* ==========================
        SECTION 2
========================== */}

<section className="form-section">

    <div className="section-title">

        <div className="step-circle">

            2

        </div>

        <h3>

            Billing Details

        </h3>

    </div>

    <div className="billing-grid">

        <div className="input-group">

            <label>

                Amount

            </label>

            <input

                type="number"

                value={amount}

                onChange={(e)=>setAmount(e.target.value)}

            />

        </div>

        <div className="input-group">

            <label>

                Billing Cycle

            </label>

            <div className="toggle-group">

                <button

                    type="button"

                    className={billingCycle==="Monthly" ? "active" : ""}

                    onClick={()=>setBillingCycle("Monthly")}

                >

                    Monthly

                </button>

                <button

                    type="button"

                    className={billingCycle==="Yearly" ? "active" : ""}

                    onClick={()=>setBillingCycle("Yearly")}

                >

                    Yearly

                </button>

            </div>

        </div>

        <div className="input-group">

            <label>

                Renewal Date

            </label>

            <div className="date-box">

                <FiCalendar />

                <input

                    type="date"

                    value={renewalDate}

                    onChange={(e)=>setRenewalDate(e.target.value)}

                />

            </div>

        </div>

        <div className="input-group">

            <label>

                Status

            </label>

            <select

                value={status}

                onChange={(e)=>setStatus(e.target.value)}

            >

                <option value="Active">

                    Active

                </option>

                <option value="Paused">

                    Paused

                </option>

                <option value="Expired">

                    Expired

                </option>

            </select>

        </div>

    </div>

</section>



{/* ==========================
        SECTION 3
========================== */}

<section className="form-section">

    <div className="section-title">

        <div className="step-circle">

            3

        </div>

        <h3>

            Additional Information

        </h3>

    </div>

    <div className="input-group">

        <label>

            Notes

        </label>

        <textarea

            rows={5}

            value={notes}

            onChange={(e)=>setNotes(e.target.value)}

            placeholder="Enter notes..."

        />

    </div>

    <div className="input-group">

        <label>

            Attachment

        </label>

        <div className="upload-box">

            <FiUploadCloud size={35} />

            <p>

                Click to upload or drag files

            </p>

            <span>

                PDF, JPG or PNG (Coming Soon)

            </span>

        </div>

    </div>

</section>



{/* ==========================
        ACTION BUTTONS
========================== */}

<div className="action-buttons">

    <button

        className="cancel-btn"

        type="button"

        onClick={()=>navigate("/Subscriptions")}

    >

        Cancel

    </button>

    <button

        className="save-btn"

        type="button"

        onClick={updateSubscription}

    >

        Update Subscription

        <FiCheckCircle />

    </button>

</div>

</div>



{/* ==========================
        TIPS
========================== */}

<div className="tips">

    <div className="tip-card">

        <h4>

            💡 Pro Tip

        </h4>

        <p>

            Review subscriptions regularly to remove services that are no longer needed.

        </p>

    </div>

    <div className="tip-card green">

        <h4>

            🛡 Secure Storage

        </h4>

        <p>

            Your subscription information is securely stored and can be updated anytime.

        </p>

    </div>

</div>

</div>

</div>

);

}

export default EditSubscription;