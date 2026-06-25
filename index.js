import express from 'express'
import 'dotenv/config'

const app = express() 

const port = process.env.PORT || 3000 

app.use(express.json())

let array = []
let id = 1

app.post('/data',(req,res)=> {
    const {firstName,lastName} = req.body
    const object = {
        'id': id++,
        'fullname': firstName + lastName
    }

    array.push(object)

    res
    .status(200)
    .json(object)
})

app.get('/data',(req,res)=>{
    res.send(array)
})

app.get('/data/:id',(req,res)=>{
    const id = req.params.id
    let requestObject = {}

    array.forEach((object)=>{
        if (Number(id) === object.id){
            requestObject = object
        }
    })

    if (requestObject === {}){
        res.send('object not found')
    }
    else{
        res.send(requestObject)
    }
})

app.put('/data/:id',(req,res)=>{
    const id = req.params.id 
    const {firstName,lastName} = req.body

    let requestObject = {}

    array.forEach((object)=>{
        if (Number(id) === object.id){
            object.fullname = `${firstName} ${lastName}`

            requestObject = object
        }
    })

    if (requestObject === {}){
        res.send('object not found')
    }
    else{
        res.send(requestObject)
    }

})

app.delete('/data/:id',(req,res)=>{
    const id = Number(req.params.id)
    const arrayId = array.findIndex((object)=> object.id === id)

    if(arrayId === -1){
        res.send('object not found')
    }
    else{
        array.splice(arrayId,1)
        res.send(array)
    }
})

app.listen(port,()=> {
    console.log('app is running on port: 3000')
})
