Cookie are just the small peices of data stored into the browser and sent back to the server when the user vists the website again.


Problem - 
Imagine the express receivs:
cookie: username:Prashant; theme:dark

Without the help, express cannot auto convert it into json data that is 
{
    username: 'game',
    theme: 'dark'
}

So we take the help of the cookie parser it reads the cookie and converts it into :
req.cookies = {
    username:'game',
    theme: 'dark'
}

now we can write 
console.log(req.cookies.username)
