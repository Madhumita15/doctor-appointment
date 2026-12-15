
const mongoose = require('mongoose')
const Schema = mongoose.Schema
const bcryptjs = require('bcryptjs')


const userSchema = new Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true

    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        trim: true

    },
    password: {
        type: String,
        required: [true, "Password is required"],
        trim: true
    },
    isEmailVerified: {
        type: Boolean,
        default: false
    },
    role: {
        type: String,
        enum: ["admin", "user"],
        default: "user"
    }

},
{
    timestamps: true
})

userSchema.pre("save", async function(){
    if(this.isModified("password")){
    this.password = await bcryptjs.hash(this.password, 10)

    }

})

userSchema.methods.comparePassword = async function(password){
    return await bcryptjs.compare(password, this.password)

}


const userModel = mongoose.model('user', userSchema)
module.exports = userModel