const mongoose = require('mongoose');
mongoose.connect("mongodb://127.0.0.1:27017/EcommerceDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log("DB connected successfully...");
}).catch((err) => {
    console.log(`some error occurs ${e}`);
})