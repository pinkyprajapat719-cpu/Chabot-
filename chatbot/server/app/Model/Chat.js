const  mongoose =  require('mongoose');

let ChatSchema  = new  mongoose.Schema({
    
    title : {
        type : String,
        default : "New Chat"
    },

    message : [
        {
            role : {
                type : String,
                enum : ["user", "assistant"],
                required : true
            },

            message: {

                type: String,
                required: true
            },

            CreatedAt : {
                type :  Date,
                default : Date.now
            }
        }
    ]

})

let ChatModel = mongoose.model('chatbot', ChatSchema);

module.exports = {ChatModel};