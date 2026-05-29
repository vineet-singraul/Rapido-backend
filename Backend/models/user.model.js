const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");    

const userSchema = new mongoose.Schema({
    fullname: {
        firstname: {
            type: String,
            required: [true, "First name is required"],
            minlength: [3, "First name must be at least 3 characters long"]
        },

        lastname: {
            type: String,
        }
    },

    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        minlength: [5, "Email must be at least 5 characters long"]
    },

    password: {
        type: String,
        required: [true, "Password is required"],
        select: false
    },

    socketId: {
        type: String
    }
});



userSchema.methods.genratedAuthToken =  function(){
    const token = jwt.sign({ _id: this._id}, process.env.JWT_SECRET)
    return token;
}

userSchema.methods.comparePassword = async function(password){
    return await bcrypt.compare(password, this.password)
}

userSchema.statics.hashPassword = async function(password) {
  return await bcrypt.hash(password, 10)    
}

const userModel =  mongoose.model("user", userSchema);

module.exports = userModel;
