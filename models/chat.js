const mongoose = require("mongoose");
const chatschema = new mongoose.Schema({
    from:{
        type:String,
        required: true
    },
    to: {
        type: String,
         required: true
    },

    msg: {
        type: string,
        maxLength: 50
    }, 

    created_at: {
        type: Date,
         required: true
    }
    

});

const chat = mangoose.model("chat", chatschema);

module.exports = chat;