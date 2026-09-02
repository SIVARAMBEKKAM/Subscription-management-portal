import React, { useEffect, useState } from "react";
import "./subscriptionDetails.css";
import Sidebar from "./sidebar";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

import {
    FiArrowLeft,
    FiBell,
    FiHelpCircle,
    FiEdit2,
    FiTrash2,
    FiSearch,
    FiCalendar,
    FiDollarSign,
    FiClock,
} from "react-icons/fi";

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";


function SubscriptionDetails() {

    const navigate = useNavigate();

    const { id } = useParams();


    // ==========================================
    // STATES
    // ==========================================

    const [subscription, setSubscription] = useState(null);

    const [chartData, setChartData] = useState([]);

    const [loading, setLoading] = useState(true);

    const [usageLoading, setUsageLoading] = useState(true);


    // ==========================================
    // LOAD DATA
    // ==========================================

    useEffect(() => {

        getSubscription();

        getUsageHistory();

    }, [id]);


    // ==========================================
    // GET SUBSCRIPTION DETAILS
    // ==========================================

    const getSubscription = async () => {

        try {

            const res = await axios.get(
                `https://subscription-management-portal.onrender.com/api/subscription/details/${id}`
            );

            console.log(
                "Subscription Details:",
                res.data
            );

            setSubscription(
                res.data.subscription
            );

        }

        catch (err) {

            console.log(
                "Subscription Error:",
                err
            );

        }

        finally {

            setLoading(false);

        }

    };


    // ==========================================
    // GET USAGE HISTORY
    // ==========================================

    const getUsageHistory = async () => {

        if (!id) {

            return;

        }

        try {

            setUsageLoading(true);


            const res = await axios.get(
                `https://subscription-management-portal.onrender.com/api/usage/history/${id}`
            );


            console.log(
                "Subscription Usage Response:",
                res.data
            );


            const usage = res.data.usage || [];


            const data = usage
                .sort(
                    (a, b) =>
                        new Date(a.weekStart) -
                        new Date(b.weekStart)
                )
                .map((item) => ({

                    week: new Date(
                        item.weekStart
                    ).toLocaleDateString(
                        "en-US",
                        {
                            month: "short",
                            day: "numeric"
                        }
                    ),

                    days:
                        Number(item.daysUsed) || 0

                }));


            console.log(
                "Subscription Chart Data:",
                data
            );


            setChartData(data);

        }

        catch (err) {

            console.log(
                "Usage History Error:",
                err
            );

            setChartData([]);

        }

        finally {

            setUsageLoading(false);

        }

    };


    // ==========================================
    // DELETE SUBSCRIPTION
    // ==========================================

    const deleteSubscription = async () => {

        const confirmDelete = window.confirm(
            "Delete this subscription?"
        );


        if (!confirmDelete) {

            return;

        }


        try {

            await axios.delete(
                `https://subscription-management-portal.onrender.com/api/subscription/delete/${id}`
            );


            navigate("/Subscriptions");

        }

        catch (err) {

            console.log(err);

            alert(
                "Unable to delete subscription."
            );

        }

    };


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (
            <h2>Loading...</h2>
        );

    }


    // ==========================================
    // NOT FOUND
    // ==========================================

    if (!subscription) {

        return (
            <h2>
                Subscription Not Found
            </h2>
        );

    }


    // ==========================================
    // PAGE
    // ==========================================

    return (

        <div className="details-layout">


            {/* =====================================
                SIDEBAR
            ===================================== */}

            <Sidebar />


            <div className="details-content">


                {/* =====================================
                    DESKTOP HEADER
                ===================================== */}

                <header className="details-header">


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


                        <div className="profile-circle">

                            S

                        </div>

                    </div>

                </header>


                {/* =====================================
                    MOBILE HEADER
                ===================================== */}

                <div className="mobile-header">


                    <button
                        className="back-btn"
                        onClick={() =>
                            navigate("/Subscriptions")
                        }
                    >

                        <FiArrowLeft />

                    </button>


                    <h2>
                        SubOptimize
                    </h2>


                    <div className="profile-circle">
                        S
                    </div>

                </div>


                {/* =====================================
                    SUBSCRIPTION TOP
                ===================================== */}

                <div className="subscription-top">


                    <div className="subscription-info">


                        <img
                            src={
                                subscription.logo ||
                                "/logos/default.png"
                            }
                            alt="logo"
                            className="subscription-logo"
                        />


                        <div>

                            <h1>
                                {subscription.vendor}
                            </h1>


                            <span className="plan-badge">

                                {subscription.category}

                            </span>


                            <p className="status">

                                ● {subscription.status}

                            </p>

                        </div>

                    </div>


                    <div className="action-buttons">


                        <button
                            className="edit-btn"
                            onClick={() =>
                                navigate(
                                    `/editSubscription/${id}`
                                )
                            }
                        >

                            <FiEdit2 />

                            Edit

                        </button>


                        <button
                            className="delete-btn"
                            onClick={deleteSubscription}
                        >

                            <FiTrash2 />

                            Delete

                        </button>

                    </div>

                </div>


                {/* =====================================
                    SUMMARY
                ===================================== */}

                <div className="summary-grid">


                    <div className="summary-card">

                        <FiDollarSign />

                        <span>
                            Monthly Cost
                        </span>

                        <h2>
                            ₹{subscription.amount}
                        </h2>

                    </div>


                    <div className="summary-card">

                        <FiCalendar />

                        <span>
                            Next Billing
                        </span>

                        <h2>

                            {
                                new Date(
                                    subscription.renewalDate
                                ).toLocaleDateString()
                            }

                        </h2>

                    </div>


                    <div className="summary-card">

                        <FiClock />

                        <span>
                            Billing Cycle
                        </span>

                        <h2>
                            {subscription.billingCycle}
                        </h2>

                    </div>


                    <div className="summary-card">

                        <FiDollarSign />

                        <span>
                            Status
                        </span>

                        <h2>
                            {subscription.status}
                        </h2>

                    </div>

                </div>


                {/* =====================================
                    MAIN
                ===================================== */}

                <div className="details-main">


                    {/* =================================
                        LEFT SIDE
                    ================================= */}

                    <div className="details-left">


                        {/* =================================
                            USAGE ACTIVITY
                        ================================= */}

                        <div className="usage-card">


                            <div className="card-header">


                                <div>

                                    <h3>
                                        Usage Activity
                                    </h3>

                                    <p>
                                        Weekly subscription usage
                                    </p>

                                </div>


                                <button>
                                    Last 4 weeks
                                </button>

                            </div>


                            {/* =================================
                                USAGE GRAPH
                            ================================= */}

                            <div className="chart-placeholder">


                                {usageLoading ? (

                                    <div className="no-data">

                                        Loading usage...

                                    </div>

                                ) : chartData.length === 0 ? (

                                    <div className="no-data">

                                        No usage data available yet.

                                    </div>

                                ) : (

                                    <ResponsiveContainer
                                        width="100%"
                                        height={280}
                                    >

                                        <BarChart
                                            data={chartData}
                                            margin={{
                                                top: 10,
                                                right: 20,
                                                left: 0,
                                                bottom: 10
                                            }}
                                        >


                                            <CartesianGrid
                                                strokeDasharray="3 3"
                                            />


                                            <XAxis
                                                dataKey="week"
                                            />


                                            <YAxis
                                                domain={[0, 7]}
                                                allowDecimals={false}
                                                ticks={[
                                                    0,
                                                    1,
                                                    2,
                                                    3,
                                                    4,
                                                    5,
                                                    6,
                                                    7
                                                ]}
                                            />


                                            <Tooltip
                                                formatter={(value) => [
                                                    `${value}/7 days`,
                                                    "Usage"
                                                ]}
                                            />


                                            <Bar
                                                dataKey="days"
                                                fill="#6C63FF"
                                                barSize={45}
                                                radius={[
                                                    6,
                                                    6,
                                                    0,
                                                    0
                                                ]}
                                            />


                                        </BarChart>

                                    </ResponsiveContainer>

                                )}

                            </div>

                        </div>


                        {/* =================================
                            ACTIVITY TIMELINE
                        ================================= */}

                        <div className="timeline-card">


                            <h3>
                                Activity Timeline
                            </h3>


                            <div className="timeline">


                                <div className="timeline-item">

                                    <div className="timeline-dot active"></div>


                                    <div>

                                        <h4>
                                            Subscription Created
                                        </h4>

                                        <p>

                                            {
                                                new Date(
                                                    subscription.createdAt
                                                ).toLocaleDateString()
                                            }

                                        </p>

                                    </div>

                                </div>


                                <div className="timeline-item">

                                    <div className="timeline-dot"></div>


                                    <div>

                                        <h4>
                                            Current Plan
                                        </h4>

                                        <p>
                                            {subscription.category}
                                        </p>

                                    </div>

                                </div>


                                <div className="timeline-item">

                                    <div className="timeline-dot"></div>


                                    <div>

                                        <h4>
                                            Renewal Date
                                        </h4>

                                        <p>

                                            {
                                                new Date(
                                                    subscription.renewalDate
                                                ).toLocaleDateString()
                                            }

                                        </p>

                                    </div>

                                </div>


                                <div className="timeline-item">

                                    <div className="timeline-dot"></div>


                                    <div>

                                        <h4>
                                            Notes
                                        </h4>

                                        <p>

                                            {
                                                subscription.notes ||
                                                "No Notes Added"
                                            }

                                        </p>

                                    </div>

                                </div>


                            </div>

                        </div>

                    </div>


                    {/* =================================
                        RIGHT SIDE
                    ================================= */}

                    <div className="details-right">


                        {/* =================================
                            VENDOR INFORMATION
                        ================================= */}

                        <div className="info-card">


                            <h3>
                                Vendor Information
                            </h3>


                            <div className="info-row">

                                <span>
                                    Vendor
                                </span>

                                <strong>
                                    {subscription.vendor}
                                </strong>

                            </div>


                            <div className="info-row">

                                <span>
                                    Category
                                </span>

                                <strong>
                                    {subscription.category}
                                </strong>

                            </div>


                            <div className="info-row">

                                <span>
                                    Status
                                </span>

                                <strong>
                                    {subscription.status}
                                </strong>

                            </div>


                            <div className="info-row">

                                <span>
                                    Notes
                                </span>

                                <strong>
                                    {subscription.notes || "--"}
                                </strong>

                            </div>


                        </div>


                        {/* =================================
                            CONTRACT DETAILS
                        ================================= */}

                        <div className="info-card">


                            <h3>
                                Contract Details
                            </h3>


                            <div className="info-row">

                                <span>
                                    Billing
                                </span>

                                <strong>
                                    {subscription.billingCycle}
                                </strong>

                            </div>


                            <div className="info-row">

                                <span>
                                    Monthly Cost
                                </span>

                                <strong>
                                    ₹{subscription.amount}
                                </strong>

                            </div>


                            <div className="info-row">

                                <span>
                                    Renewal
                                </span>

                                <strong>

                                    {
                                        new Date(
                                            subscription.renewalDate
                                        ).toLocaleDateString()
                                    }

                                </strong>

                            </div>


                        </div>


                        {/* =================================
                            AI SUGGESTION
                        ================================= */}

                        <div className="tip-card">


                            <h3>
                                💡 Optimization Tip
                            </h3>


                            <p>

                                Switching to yearly billing could
                                reduce your overall subscription
                                cost.

                            </p>


                        </div>


                    </div>

                </div>


                {/* =====================================
                    MOBILE BUTTONS
                ===================================== */}

                <div className="mobile-actions">


                    <button
                        className="mobile-edit"
                        onClick={() =>
                            navigate(
                                `/editSubscription/${id}`
                            )
                        }
                    >

                        <FiEdit2 />

                        Edit Plan

                    </button>


                    <button
                        className="mobile-delete"
                        onClick={deleteSubscription}
                    >

                        <FiTrash2 />

                        Cancel

                    </button>


                </div>


            </div>

        </div>

    );

}


export default SubscriptionDetails;