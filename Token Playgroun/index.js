const jwt = require("jsonwebtoken")

const SECRET = "12344"
const SECRET2 = '2233'
const token = jwt.sign(
    {
        userId:'123'
    },
    SECRET
)

const payload = (token,secret)=>{
    try{
        return jwt.verify(token,secret)

    }catch(error){
        console.log(error.message);
    }
    
}
console.log(token);
console.log(payload(token,SECRET));
//JWT auto adds the iat which means issued at
//THE TIMESTAMP WHEN THE TOKEN WAS CREATED 
