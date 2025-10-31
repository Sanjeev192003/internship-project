import axios from 'axios'

let API = axios.create({
    baseURL : "http://localhost:5000/api"
})

export const appoint = (data) => {
    console.log("asdfg",data)
    API.post("point/endpoint",data)
}

export const appointment = async () => {
    try{

        console.log("asdfg")
     const types =  await API.get("point/showdata")
     console.log("jkjhkjh", types)
        return types.data
    }
    catch(err){
        console.log(err)
    }
}