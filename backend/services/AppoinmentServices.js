 const Appointment = require('../schema/schema')

const appOrder1 = async ( orders) =>{
    try {
        const result = new Appointment(orders)

        const sanjeev = result.save()
        console.log('service', orders,sanjeev);
        
    }
    catch (error) {
        console.log('service:',error)
    }
}


const appOrder2 = async () =>{
    try {
    return await Appointment.find()
        
    }
    catch (error) {
        console.log('service:',error)
    }
}
module.exports = {appOrder1,appOrder2}