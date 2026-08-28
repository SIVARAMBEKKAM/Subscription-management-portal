const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    vendor: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    amount: {
        type: Number,
        required: true
    },

    billingCycle: {
        type: String,
        required: true
    },

    renewalDate: {
        type: Date,
        required: true
    },

    status: {
        type: String,
        default: "Active"
    },

    notes: {
        type: String,
        default: ""
    },remindersSent: {
  sevenDay: { type: Boolean, default: false },
  twoDay: { type: Boolean, default: false },
  oneDay: { type: Boolean, default: false }
}

}, { timestamps: true });

module.exports = mongoose.model("Subscription", subscriptionSchema);