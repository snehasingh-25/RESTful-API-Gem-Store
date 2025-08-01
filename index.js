const express = require('express');
const app = express();
app.use(express.json());

let gemstore = [
    {
        username: 'sneha',
        gems: [{
            name: 'ruby',
            price: 100,
            quantity: 10
        }, {
            name: 'sapphire',
            price: 200,
            quantity: 5
        }]
    }, {
        username: 'john',
        gems: [{
            name: 'diamond',
            price: 500,
            quantity: 2
        }, {
            name: 'emerald',
            price: 300,
            quantity: 1
        }]
    }
];

app.get('/', (req, res) => {
    res.status(200).json(gemstore);
})

app.get('/:username', (req, res) => {
    const username= req.params.username;
    const user = gemstore.find(user => user.username === username);
    if (user) {
        res.status(200).json(user);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
}) 

app.post('/',(req,res)=>{
    const {username, name,price,quantity}=req.body;
    const user=gemstore.find(user=>user.username===username);
    const gem={
        name: name,
        price: price,
        quantity: quantity
    }
    if(user){
        const existingGem=user.gems.find(gem=>gem.name===name);
        if(existingGem){
            return res.status(409).json({message: "Gem already exists for this user. Use PUT to update"} );
        
        }
        else{
            user.gems.push(gem);
            return res.status(201).json({message:"gemAdded", gem});
        }
    }
    else{ 
        gemstore.push({
            username: username,
            gems: [gem]
        });
        return res.status(201).json(gem);
    }
    
})

app.put('/', (req, res) => {
    const {username, name, price, quantity} = req.body;
    const user = gemstore.find(user => user.username === username);
    if (user) {
        const gem = user.gems.find(gem => gem.name === name);
        if (gem) {
            gem.price = price;
            gem.quantity = quantity;
            return res.status(200).json({message: "Gem updated", gem});
        } else {
            return res.status(404).json({message: "Gem not found for this user"});
        }
    } else {
        return res.status(404).json({message: "User not found"});
    }
})

app.delete('/:username', (req, res) => {
    const {username, name} = req.body;
    const user = gemstore.find(user => user.username === username);
    if (user) {
        const gemIndex = user.gems.findIndex(gem => gem.name === name);
        if (gemIndex !== -1) {
            user.gems.splice(gemIndex, 1);
            return res.status(204).send();
        } else {
            return res.status(404).json({message: "Gem not found for this user"});
        }
    } else {
        return res.status(404).json({message: "User not found"});
    }
})

app.delete('/', (req, res) => {
    const {username} = req.body;
    const userIndex = gemstore.findIndex(user => user.username === username);
    if (userIndex !== -1) {
        gemstore.splice(userIndex, 1);
        return res.status(204).send();
    } else {
        return res.status(404).json({message: "User not found"});
    }
})

app.listen(3000);  