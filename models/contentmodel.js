import mongoose from "mongoose";

const contentschema = mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    content: {
        type: String
    }

})

let contentmodel = mongoose.model('contentdata', contentschema)

export default contentmodel