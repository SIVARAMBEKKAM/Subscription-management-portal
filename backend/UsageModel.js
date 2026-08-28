const mongoose = require("mongoose");

const usageSchema = new mongoose.Schema(
{
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    subscriptionId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Subscription",
        required:true
    },weeklyUsage: {
    monday: Boolean,
    tuesday: Boolean,
    wednesday: Boolean,
    thursday: Boolean,
    friday: Boolean,
    saturday: Boolean,
    sunday: Boolean
},



    weekStart:{
        type:Date,
        required:true
    },

    weekEnd:{
        type:Date,
        required:true
    },

    daysUsed:{
        type:Number,
        required:true,
        min:0,
        max:7
    },

    daysNotUsed:{
        type:Number,
        default:0
    },

    usagePercentage:{
        type:Number,
        default:0
    },

    submittedAt:{
        type:Date,
        default:Date.now
    }
});

module.exports =
mongoose.models.Usage ||
mongoose.model("Usage",usageSchema);