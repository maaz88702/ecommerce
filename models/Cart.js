const mongoose=require("mongoose");

const CartSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    Cart_items:[{
        type:mongoose.Schema.Types.ObjectID,
        ref:"Cart_items"
    }],
    total_items:{
        type:Number,
        required:true,
        defaut:1
    },
    total_price:{
        type:Number,
        required:true
    }
})
const Cart=new mongoose.model("Cart",CartSchema);
module.exports=Cart;