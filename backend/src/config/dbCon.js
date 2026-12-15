const mongoose = require('mongoose')

const dbConnect = async()=>{
    try {
        const connection = await mongoose.connect(process.env.MONGO_URL)
        if(connection){
            console.log('MongoDB connected successfully!')
        }else{
            console.log('MongoDB not connected')
        }
        
    } catch (error) {
        console.log("error comes from mongoDB",error)
        
    }

}

module.exports = dbConnect