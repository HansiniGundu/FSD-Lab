const express = require('express');
app = express();
app.use(express.json());

let users = [];
app.post('/register', (req,res) => {
    let{username,password} = req.body;
    if(!username || !password) return res.send("All fields are required");
    if(users.find(u => u.username == username)) return res.send("user already exists");
    users.push({username,password});
    res.send("registered");
});

app.post("/login", (req,res) => {
    let{username,password} = req.body;
    const user = users.find(u => u.username == username && u.password == password);
    if(user)
        res.send(`Login successful. Welcome ${user.username}!`);
    
    res.send("Invalid user credentials");
});

app.listen(3000,() => console.log("Server running on http://localhost:3000"));
