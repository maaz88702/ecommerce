const mongoose=require("mongoose");
// const User=require("./User.js")

const shipping_address_Schema=new mongoose.Schema({
user:{
    type:mongoose.Schema.ObjectId,
    ref:"User"
},
city:{
    type:String,
    required:true
},
street:{
    type:String,
    required:true
},
mobile_no:{
    type:String,
    required:true
}    

})

const Shipping_address=new mongoose.model("Shipping_address",shipping_address_Schema);
module.exports=Shipping_address;

// const newaddress=new Shipping_address({
//     city:"bbbtk",
//     street:"gumbat",
//     mobile_no:"12341234",
    
// })
// newaddress.save();


// console.log(Shipping_address.find({}))

