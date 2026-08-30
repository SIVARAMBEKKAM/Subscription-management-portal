import React, { useEffect, useState } from "react";
import "./usage.css";
import Sidebar from "./sidebar";
import axios from "axios";

import {
    FiSearch,
    FiBell,
    FiChevronDown,
    FiCalendar,
    FiTrendingUp,
    FiActivity,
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


function Usage() {

    const user = JSON.parse(localStorage.getItem("user"));

    // ==========================================
    // STATE
    // ==========================================

    const [subscriptions, setSubscriptions] = useState([]);

    const [selectedSubscription, setSelectedSubscription] = useState("");

    const [subscription, setSubscription] = useState(null);

    const [chartData, setChartData] = useState([]);

    const [summary, setSummary] = useState({

        daysUsed: 0,

        averageUsage: 0,

        trend: 0

    });


    const [weeklyUsage, setWeeklyUsage] = useState({

        monday: false,

        tuesday: false,

        wednesday: false,

        thursday: false,

        friday: false,

        saturday: false,

        sunday: false

    });


    // ==========================================
    // LOAD SUBSCRIPTIONS
    // ==========================================

    useEffect(() => {

        loadSubscriptions();

    }, []);


    // ==========================================
    // LOAD HISTORY WHEN SUBSCRIPTION CHANGES
    // ==========================================

    useEffect(() => {

        if (selectedSubscription) {

            getHistory();

            loadUsageSummary();

            loadCurrentWeekUsage();

        }

    }, [selectedSubscription]);


    // ==========================================
    // GET SUBSCRIPTIONS
    // ==========================================

    const loadSubscriptions = async () => {

        try {

            const res = await axios.get(

                `https://subscription-management-portal.onrender.com/api/subscription/${user._id}`

            );

            const subs = res.data.subscriptions || [];

            setSubscriptions(subs);

            if (subs.length > 0) {

                setSelectedSubscription(subs[0]._id);

                setSubscription(subs[0]);

            }

        }

        catch (err) {

            console.log("Subscription Error:", err);

        }

    };


    // ==========================================
    // GET USAGE HISTORY
    // ==========================================

    const getHistory = async () => {

        if (!selectedSubscription) {

            return;

        }

        try {

            const res = await axios.get(

                `https://subscription-management-portal.onrender.com/api/usage/history/${selectedSubscription}`

            );

            console.log("Usage History Response:", res.data);

            const usage = res.data.usage || [];

            const data = usage.map((item) => ({

                week: new Date(item.weekStart).toLocaleDateString(

                    "en-US",

                    {

                        month: "short",

                        day: "numeric"

                    }

                ),

                days: Number(item.daysUsed) || 0

            }));

            console.log("Chart Data:", data);

            setChartData(data);

        }

        catch (err) {

            console.log("History Error:", err);

            setChartData([]);

        }

    };


    // ==========================================
    // LOAD CURRENT WEEK USAGE
    // ==========================================

    const loadCurrentWeekUsage = async () => {

        if (!selectedSubscription) {

            return;

        }

        try {

            const res = await axios.get(

                `https://subscription-management-portal.onrender.com/api/usage/current/${selectedSubscription}`

            );

            console.log("Current Week Usage:", res.data);

            if (res.data.usage) {

                const savedUsage = res.data.usage;

                if (savedUsage.weeklyUsage) {

                    setWeeklyUsage({

                        monday: Boolean(
                            savedUsage.weeklyUsage.monday
                        ),

                        tuesday: Boolean(
                            savedUsage.weeklyUsage.tuesday
                        ),

                        wednesday: Boolean(
                            savedUsage.weeklyUsage.wednesday
                        ),

                        thursday: Boolean(
                            savedUsage.weeklyUsage.thursday
                        ),

                        friday: Boolean(
                            savedUsage.weeklyUsage.friday
                        ),

                        saturday: Boolean(
                            savedUsage.weeklyUsage.saturday
                        ),

                        sunday: Boolean(
                            savedUsage.weeklyUsage.sunday
                        )

                    });

                }

            }

            else {

                resetWeek();

            }

        }

        catch (err) {

            console.log("Current Usage Error:", err);

        }

    };


    // ==========================================
    // LOAD USAGE SUMMARY
    // ==========================================

    const loadUsageSummary = async () => {

        if (!selectedSubscription) {

            return;

        }

        try {

            const res = await axios.get(

                `https://subscription-management-portal.onrender.com/api/usage/current/${selectedSubscription}`

            );

            console.log("Summary Response:", res.data);

            if (res.data.usage) {

                setSummary({

                    daysUsed: Number(
                        res.data.usage.daysUsed
                    ) || 0,

                    averageUsage: 4.2,

                    trend: 12

                });

            }

            else {

                setSummary({

                    daysUsed: 0,

                    averageUsage: 0,

                    trend: 0

                });

            }

        }

        catch (err) {

            console.log("Summary Error:", err);

        }

    };


    // ==========================================
    // TOGGLE DAY
    // ==========================================

    const toggleDay = (day) => {

        setWeeklyUsage((prev) => ({

            ...prev,

            [day]: !prev[day]

        }));

    };


    // ==========================================
    // RESET CURRENT WEEK
    // ==========================================

    const resetWeek = () => {

        setWeeklyUsage({

            monday: false,

            tuesday: false,

            wednesday: false,

            thursday: false,

            friday: false,

            saturday: false,

            sunday: false

        });

    };


    // ==========================================
    // SAVE WEEKLY USAGE
    // ==========================================

    const saveUsage = async () => {

        if (!selectedSubscription) {

            alert("Please select a subscription");

            return;

        }

        try {

            const today = new Date();

            /*
             * Monday = first day of week
             */

            const day = today.getDay();

            const diff = day === 0 ? -6 : 1 - day;

            const firstDay = new Date(today);

            firstDay.setDate(today.getDate() + diff);

            firstDay.setHours(0, 0, 0, 0);


            /*
             * Sunday = last day of week
             */

            const lastDay = new Date(firstDay);

            lastDay.setDate(firstDay.getDate() + 6);

            lastDay.setHours(23, 59, 59, 999);


            await axios.post(

                "https://subscription-management-portal.onrender.com/api/usage/save",

                {

                    userId: user._id,

                    subscriptionId: selectedSubscription,

                    weekStart: firstDay,

                    weekEnd: lastDay,

                    weeklyUsage: weeklyUsage

                }

            );


            alert("Weekly Usage Saved Successfully");


            /*
             * Reload everything after saving
             */

            await loadUsageSummary();

            await getHistory();

            await loadCurrentWeekUsage();

        }

        catch (err) {

            console.log("Save Usage Error:", err);

            alert("Unable to Save Usage");

        }

    };


    // ==========================================
    // GET CURRENT WEEK DATES
    // ==========================================

    const getCurrentWeek = () => {

        const today = new Date();

        const day = today.getDay();

        const diff = day === 0 ? -6 : 1 - day;

        const monday = new Date(today);

        monday.setDate(today.getDate() + diff);

        monday.setHours(0, 0, 0, 0);


        const subscriptionEnd = subscription

            ? new Date(subscription.renewalDate)

            : null;


        const week = [];


        const dayNames = [

            "MON",

            "TUE",

            "WED",

            "THU",

            "FRI",

            "SAT",

            "SUN"

        ];


        const keys = [

            "monday",

            "tuesday",

            "wednesday",

            "thursday",

            "friday",

            "saturday",

            "sunday"

        ];


        for (let i = 0; i < 7; i++) {

            const current = new Date(monday);

            current.setDate(monday.getDate() + i);

            current.setHours(0, 0, 0, 0);


            week.push({

                key: keys[i],

                short: dayNames[i],

                date: current.getDate(),

                fullDate: current,

                disabled:

                    subscriptionEnd

                        ? current > subscriptionEnd

                        : false

            });

        }


        return week;

    };


    const weekDays = getCurrentWeek();


    const firstDate = weekDays[0].fullDate;

    const lastDate = weekDays[6].fullDate;


    const options = {

        month: "short"

    };


    const weekRange =

        `${firstDate.toLocaleDateString(

            "en-US",

            options

        )} ${firstDate.getDate()} - ${lastDate.toLocaleDateString(

            "en-US",

            options

        )} ${lastDate.getDate()}`;


    // ==========================================
    // RENDER
    // ==========================================

    return (

        <div className="usage-layout">

            <Sidebar />


            <div className="main-content">

                <div className="usage-content">


                    {/* ================= HEADER ================= */}

                    <div className="usage-header">

                        <div className="search-box">

                            <FiSearch />

                            <input

                                type="text"

                                placeholder="Search activity or apps..."

                            />

                        </div>


                        <div className="header-icons">

                            <FiBell className="icon" />

                            <img

                                src="https://i.pravatar.cc/40"

                                alt="profile"

                                className="profile"

                            />

                        </div>

                    </div>


                    {/* ================= PAGE HEADER ================= */}

                    <div className="page-top">

                        <div>

                            <h1>

                                Usage Activity

                            </h1>

                            <p>

                                Monitor and log your subscription interactions to optimize your plan spend.

                            </p>

                        </div>


                        <div className="tracking-box">

                            <span>

                                Tracking:

                            </span>


                            <select

                                value={selectedSubscription}

                                onChange={(e) => {

                                    const id = e.target.value;

                                    setSelectedSubscription(id);

                                    const selected = subscriptions.find(

                                        sub => sub._id === id

                                    );

                                    setSubscription(selected);

                                }}

                            >

                                {

                                    subscriptions.map((sub) => (

                                        <option

                                            key={sub._id}

                                            value={sub._id}

                                        >

                                            {sub.vendor}

                                        </option>

                                    ))

                                }

                            </select>


                            <FiChevronDown />

                        </div>

                    </div>


                    {/* ================= STATS ================= */}

                    <div className="stats-grid">


                        <div className="stat-card">

                            <div className="stat-top">

                                <span>

                                    Days Used This Week

                                </span>

                                <FiCalendar />

                            </div>


                            <h2>

                                {summary.daysUsed}

                                <span>

                                    / 7 days

                                </span>

                            </h2>


                            <div className="progress">

                                <div

                                    className="progress-fill"

                                    style={{

                                        width:

                                            `${(summary.daysUsed / 7) * 100}%`

                                    }}

                                ></div>

                            </div>

                        </div>


                        <div className="stat-card">

                            <div className="stat-top">

                                <span>

                                    Average Weekly Usage

                                </span>

                                <FiActivity />

                            </div>


                            <h2>

                                {summary.averageUsage}

                                <span>

                                    days/week

                                </span>

                            </h2>


                            <p className="positive">

                                Stable Growth

                            </p>

                        </div>


                        <div className="stat-card">

                            <div className="stat-top">

                                <span>

                                    Usage Trend

                                </span>

                                <FiTrendingUp />

                            </div>


                            <h2>

                                +{summary.trend}%

                            </h2>


                            <p className="positive">

                                vs last week

                            </p>

                        </div>

                    </div>


                    {/* ================= WEEKLY LOG ================= */}

                    <div className="weekly-section">


                        <div className="weekly-card">


                            <div className="weekly-header">

                                <div>

                                    <h2>

                                        Weekly Log

                                    </h2>

                                    <p>

                                        {weekRange}

                                    </p>

                                </div>


                                <div className="weekly-buttons">

                                    <button

                                        className="reset-btn"

                                        onClick={resetWeek}

                                    >

                                        Reset Week

                                    </button>


                                    <button

                                        className="save-btn"

                                        onClick={saveUsage}

                                    >

                                        Save Usage

                                    </button>

                                </div>

                            </div>


                            <div className="days-grid">

                                {

                                    weekDays.map((day) => (

                                        <div

                                            key={day.key}

                                            className="day-item"

                                        >

                                            <span className="day-name">

                                                {day.short}

                                            </span>


                                            <div

                                                className={

                                                    day.disabled

                                                        ?

                                                        "day-circle disabled"

                                                        :

                                                        weeklyUsage[day.key]

                                                            ?

                                                            "day-circle active"

                                                            :

                                                            "day-circle"

                                                }


                                                onClick={() => {

                                                    if (day.disabled) {

                                                        return;

                                                    }

                                                    toggleDay(day.key);

                                                }}

                                            >

                                                {

                                                    weeklyUsage[day.key]

                                                        ?

                                                        "✓"

                                                        :

                                                        "+"

                                                }

                                            </div>


                                            <span className="day-date">

                                                {day.date}

                                            </span>

                                        </div>

                                    ))

                                }

                            </div>


                            <div className="usage-tip">

                                <div className="tip-icon">

                                    ℹ

                                </div>

                                <p>

                                    Tip: Logging your weekly activity helps SubOptimize recommend whether you should keep, downgrade, or cancel your subscription.

                                </p>

                            </div>

                        </div>


                        {/* ================= RECENT CARD ================= */}

                        <div className="recent-card">

                            <h3>

                                RECENT ADJUSTMENTS

                            </h3>


                            <div className="recent-item">

                                <div className="recent-icon success">

                                    ✓

                                </div>

                                <div>

                                    <h4>

                                        Log Confirmed

                                    </h4>

                                    <p>

                                        Weekly usage updated

                                    </p>

                                </div>

                            </div>


                            <div className="recent-item">

                                <div className="recent-icon purple">

                                    ↺

                                </div>

                                <div>

                                    <h4>

                                        Plan Switch Suggestion

                                    </h4>

                                    <p>

                                        Based on the last 4 weeks

                                    </p>

                                </div>

                            </div>


                            <div className="optimization-card">

                                <div className="overlay">

                                    <h4>

                                        Optimization Hint

                                    </h4>

                                    <h2>

                                        Save ₹120/month

                                    </h2>

                                    <p>

                                        Based on your weekly activity

                                    </p>

                                    <button>

                                        Apply Suggestion

                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* ================= BOTTOM ANALYTICS ================= */}

                    <div className="bottom-grid">


                        {/* ================= HISTORY ================= */}

                        <div className="history-card">

                            <div className="card-header">

                                <div>

                                    <h2>

                                        Historical Frequency

                                    </h2>

                                    <p>

                                        Saved usage by week

                                    </p>

                                </div>


                                <button className="view-btn">

                                    View Report

                                </button>

                            </div>


                            <div className="history-chart">

                                {

                                    chartData.length === 0

                                        ?

                                        (

                                            <div className="no-data">

                                                No usage data available yet.

                                            </div>

                                        )

                                        :

                                        (

                                            <ResponsiveContainer

                                                width="100%"

                                                height={300}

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

                                                    <Tooltip />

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

                                        )

                                }

                            </div>

                        </div>


                        {/* ================= WEEKLY TREND ================= */}

                        <div className="trend-card">

                            <div className="card-header">

                                <div>

                                    <h2>

                                        Weekly Usage Trend

                                    </h2>

                                    <p>

                                        Previous four weeks

                                    </p>

                                </div>

                            </div>


                            <div className="trend-list">


                                <div className="trend-row">

                                    <span>

                                        Week 1

                                    </span>

                                    <div className="progress-line">

                                        <div

                                            style={{

                                                width: "80%"

                                            }}

                                            className="line-fill"

                                        ></div>

                                    </div>

                                    <strong>

                                        6/7

                                    </strong>

                                </div>


                                <div className="trend-row">

                                    <span>

                                        Week 2

                                    </span>

                                    <div className="progress-line">

                                        <div

                                            style={{

                                                width: "60%"

                                            }}

                                            className="line-fill"

                                        ></div>

                                    </div>

                                    <strong>

                                        4/7

                                    </strong>

                                </div>


                                <div className="trend-row">

                                    <span>

                                        Week 3

                                    </span>

                                    <div className="progress-line">

                                        <div

                                            style={{

                                                width: "100%"

                                            }}

                                            className="line-fill"

                                        ></div>

                                    </div>

                                    <strong>

                                        7/7

                                    </strong>

                                </div>


                                <div className="trend-row">

                                    <span>

                                        Week 4

                                    </span>

                                    <div className="progress-line">

                                        <div

                                            style={{

                                                width: "45%"

                                            }}

                                            className="line-fill"

                                        ></div>

                                    </div>

                                    <strong>

                                        3/7

                                    </strong>

                                </div>


                            </div>

                        </div>

                    </div>


                    {/* ================= RECOMMENDATION ================= */}

                    <div className="recommendation-grid">


                        <div className="recommendation-card">

                            <div className="recommendation-top">

                                <h3>

                                    AI Recommendation

                                </h3>


                                <span className="badge">

                                    Moderate Usage

                                </span>

                            </div>


                            <h2>

                                Keep Subscription

                            </h2>


                            <p>

                                You have used this subscription 5 out of 7 days this week.

                                Your engagement has remained consistent for the last month.

                            </p>


                            <div className="recommendation-footer">

                                <div>

                                    <strong>

                                        71%

                                    </strong>

                                    <p>

                                        Usage Score

                                    </p>

                                </div>


                                <div>

                                    <strong>

                                        ₹129/hr

                                    </strong>

                                    <p>

                                        Estimated Value

                                    </p>

                                </div>

                            </div>

                        </div>


                        <div className="help-card">

                            <h3>

                                Need Help?

                            </h3>


                            <p>

                                Your weekly logs help us recommend whether to keep, downgrade or cancel subscriptions.

                            </p>


                            <button>

                                Learn More

                            </button>

                        </div>


                    </div>


                </div>

            </div>

        </div>

    );

}


export default Usage;