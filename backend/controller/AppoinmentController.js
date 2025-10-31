const { appOrder1, appOrder2 } = require("../services/AppoinmentServices")


const appOrder = async (req,res) => {
    try {
        let typeUpdate = await appOrder1(req.body)
        console.log("apporderr errror",typeUpdate)
    }
    catch (error) {
        console.log("===",error)
    }
}

const appOrders1 = async (req,res) => {
    try {
        let typeUpdate = await appOrder2()
        console.log("apporderr errror",typeUpdate)
        return res.status(200).json({data:typeUpdate})
    }
    catch (error) {
        console.log("===",error)
    }
}

module.exports = {appOrder,appOrders1}

