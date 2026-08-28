const Subscription = require("./subscriptionmodel");

const getDashboard = async (req, res) => {

    try {

        const userId = req.params.userId;

        // ==========================================
        // GET USER SUBSCRIPTIONS
        // ==========================================

        const subscriptions = await Subscription.find({
            userId
        });


        // ==========================================
        // TOTAL SUBSCRIPTIONS
        // ==========================================

        const totalSubscriptions =
            subscriptions.length;


        // ==========================================
        // MONTHLY SPENDING
        // ==========================================

        let monthlySpend = 0;

        subscriptions.forEach((item) => {

            const amount =
                Number(item.amount) || 0;

            if (item.billingCycle === "Monthly") {

                monthlySpend += amount;

            }

            else if (item.billingCycle === "Yearly") {

                monthlySpend += amount / 12;

            }

        });


        // ==========================================
        // ANNUAL SPENDING
        // ==========================================

        let annualSpend = 0;

        subscriptions.forEach((item) => {

            const amount =
                Number(item.amount) || 0;

            if (item.billingCycle === "Yearly") {

                annualSpend += amount;

            }

            else if (item.billingCycle === "Monthly") {

                annualSpend += amount * 12;

            }

        });


        // ==========================================
        // LAST 6 MONTHS GRAPH
        // ==========================================

        const monthlySpending = [];

        const today = new Date();


        for (let i = 5; i >= 0; i--) {

            const date = new Date(

                today.getFullYear(),

                today.getMonth() - i,

                1

            );


            const year =
                date.getFullYear();

            const month =
                date.getMonth();


            let amount = 0;


            subscriptions.forEach((item) => {

                const createdDate =
                    new Date(item.createdAt);


                const renewalDate =
                    new Date(item.renewalDate);


                /*
                 * Check whether the subscription
                 * was active during this month.
                 */

                const subscriptionStart =
                    new Date(createdDate);

                const subscriptionEnd =
                    new Date(renewalDate);


                const monthStart =
                    new Date(year, month, 1);


                const monthEnd =
                    new Date(year, month + 1, 0);


                const isActive =

                    subscriptionStart <= monthEnd &&

                    subscriptionEnd >= monthStart;


                if (!isActive) {

                    return;

                }


                const price =
                    Number(item.amount) || 0;


                if (item.billingCycle === "Monthly") {

                    amount += price;

                }

                else if (item.billingCycle === "Yearly") {

                    amount += price / 12;

                }

            });


            monthlySpending.push({

                month: date.toLocaleString(
                    "en-US",
                    {
                        month: "short"
                    }
                ),

                amount: Number(
                    amount.toFixed(2)
                )

            });

        }


        // ==========================================
        // YEARLY GRAPH
        // ==========================================

        const yearlyMap = {};


        subscriptions.forEach((item) => {

            const createdDate =
                new Date(item.createdAt);


            const startYear =
                createdDate.getFullYear();


            const currentYear =
                today.getFullYear();


            const price =
                Number(item.amount) || 0;


            /*
             * Calculate yearly cost based
             * on billing cycle.
             */

            let yearlyAmount = 0;


            if (item.billingCycle === "Monthly") {

                yearlyAmount =
                    price * 12;

            }

            else if (item.billingCycle === "Yearly") {

                yearlyAmount =
                    price;

            }


            /*
             * Add the subscription to the
             * year it belongs to.
             */

            if (!yearlyMap[startYear]) {

                yearlyMap[startYear] = 0;

            }


            yearlyMap[startYear] +=
                yearlyAmount;

        });


        /*
         * Convert object into array
         */

        const yearlySpending = Object.keys(
            yearlyMap
        )

            .map((year) => ({

                year: year,

                amount: Number(
                    yearlyMap[year].toFixed(2)
                )

            }))

            .sort(
                (a, b) =>
                    Number(a.year) -
                    Number(b.year)
            );


        // ==========================================
        // UPCOMING RENEWALS
        // ==========================================

        const startDate = new Date();

        startDate.setHours(
            0,
            0,
            0,
            0
        );


        const nextWeek = new Date(
            startDate
        );

        nextWeek.setDate(
            startDate.getDate() + 7
        );

        nextWeek.setHours(
            23,
            59,
            59,
            999
        );


        const upcomingRenewals =
            subscriptions.filter((item) => {

                if (!item.renewalDate) {

                    return false;

                }


                const renewal =
                    new Date(
                        item.renewalDate
                    );


                return (

                    renewal >= startDate &&

                    renewal <= nextWeek

                );

            });


        // ==========================================
        // RECENT ACTIVITY
        // ==========================================

        const recentActivity =
            await Subscription.find({

                userId

            })

                .sort({
                    createdAt: -1
                })

                .limit(5);


        // ==========================================
        // RESPONSE
        // ==========================================

        res.status(200).json({

            success: true,

            summary: {

                totalSubscriptions,

                monthlySpend:
                    Number(
                        monthlySpend.toFixed(2)
                    ),

                annualSpend:
                    Number(
                        annualSpend.toFixed(2)
                    ),

                upcomingRenewals:
                    upcomingRenewals.length

            },

            monthlySpending,

            yearlySpending,

            recentActivity

        });

    }

    catch (err) {

        console.log(
            "Dashboard Error:",
            err
        );


        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};


module.exports = {

    getDashboard

};