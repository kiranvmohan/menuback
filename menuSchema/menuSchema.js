const mongoose = require("mongoose")
const menuSchema = new mongoose.Schema({
    name:{
        type:String,
    required :true,
},
description:{
    type:String,
    required:true,

},
    parentId:{
    type:mongoose.Schema.Types.ObjectId,
        ref:"Menu",
        default:null,

    
    }

});
module.exports = mongoose.model("Menu",menuSchema);

