const mongoose = require("mongoose");
const profileSchema = new mongoose.Schema({
User:{
    type:mongoose.Types.Schema.ObjectID,
    ref:"User"
},
shipping_address:{
    type:mongoose.Schema.Types.ObjectID,
    ref:"Shipping_address"
},
cart:{
    type:mongoose.Schema.Types.ObjectID,
    ref:"Cart"
}
})

const Profile=new mongoose.model("Profile",profileSchema);
module.exports=Profile;

// const newUser=new User({
//     user_name:"maaz",
//     email:"text@gmail.com",
//     password:"12341234",
//     cpassword:"12341234",
//     contact:"320343934",
// })
// newUser.save()
// console.log("data inserted in Users model...")

