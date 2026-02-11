const express = require('express');
app = express();
app.use(express.urlencoded({extended : true}));
app.get('/',(req,res) => res.sendFile(__dirname + '/index.html'));
app.post('/menu',(req,res) => res.sendFile(__dirname + '/menu.html'));
app.post('/order',(req,res) => {
    let items = [].concat(req.body.items || []);
    const menu = {1:['Burger',100],2:['Pizza',250]};
    const html = items.map(i => `<li>${menu[i][0]} - ₹${menu[i][1]}</li>`).join('');
    const total = items.reduce((sum,i) => sum+menu[i][1],0);
    res.send(`<h1> Your order</h1><ul> ${html}</ul><h3> Total : ${total}</h3><a href ="/">Back</a>`);

});
 app.listen(3000,() => console.log("server running on http://localhost:3000"));
