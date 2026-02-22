const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name :{
        type : String,
        required:true
    },
    profile:{
        type: String,
        require: true
    },
    company:{
        type: String,
        required: true
    },
    role:{
        type:String,
        enum: ["admin", "user"],
        default: "user"
    }
}, {
    timestamps :true
})

module.exports = mongoose.model('User',userSchema);