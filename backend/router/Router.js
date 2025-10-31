const express = require('express')
const { appOrder, appOrders1 } = require('../controller/AppoinmentController')


const route = express.Router()

route.post('/endpoint',appOrder)
route.get('/showdata',appOrders1)


module.exports = route