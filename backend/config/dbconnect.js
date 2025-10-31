const mongoose = require ('mongoose')

const connectDB = () => {
    
    try {
        mongoose.connect('mongodb://localhost:27017/medical')
        console.log("=== connect to mongoose db")
    }
    catch(error) {
        console.log("=== server error:",error)

    }
}

module.exports = connectDB