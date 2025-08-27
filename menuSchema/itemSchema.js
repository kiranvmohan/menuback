const mongoose = require("mongoose")
const itemSchema = new mongoose.Schema({
    name:String,
    description:String,
    price:Number,
    menuId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Menu"
    }

});

module.exports = mongoose.model("Item",itemSchema)