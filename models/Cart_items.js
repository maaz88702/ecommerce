const mongoose=require("mongoose");

const Cart_items_Schema=new mongoose.Schema({
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Products"
    },
    quantity:{
        type:Number,
        min:1,
        default:1,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    total_price:{
        type:Number,

    },
user_id:{
 type:mongoose.Schema.Types.ObjectId,
        ref:"User",
 required:true
    },

})

const Cart_items=new mongoose.model("Cart_items",Cart_items_Schema);
module.exports=Cart_items;