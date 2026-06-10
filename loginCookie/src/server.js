const express = require('express')
const jwt = require('jsonwebtoken')
const cookieParser = require('cookie-parser')
const app = express()

app.use(express.json()); //The express receives the json then it puts into the req.body with the help of this middleware
app.use(cookieParser()); //This uses the cookie parser middle ware and enable req.cookies and res.cookies to be send in json format
app.get('/',(req,res)=>{
    res.json(
        {
            "message":'hello',
        }
    )
})

const SECRET = '1234';

function jwtcreater(data){
        const token = jwt.sign({
            email: data.email,
        },SECRET,{
            expiresIn:'1h'
        })
        return token;
}

function jwtchecker(cookie){
        try{
            const token = cookie.session;
            return jwt.verify(token,SECRET)
        }catch(error){
            return null;
        }
}

app.post('/login',(req,res)=>{
    const data = req.body;
    const token = jwtcreater(data)
    res.cookie("session",token).json(
    {
        'success' :true,
        'token':token
    }
   )
})

app.get('/me',(req,res)=>{
    const cookie=req.cookies;
    const response=jwtchecker(cookie);

    if(!response){
        return res.status(401).json({
            success:false,
            message:"Unauthorized"
        });
    }

    res.json({
        success:true,
        payload:response
    });
});









app.listen(5000,()=>{
    console.log(`App listening on port 5000`);
})
