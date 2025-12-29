const fs = require('fs');
const express = require('express');
const bodyParser = require('body-parser');
const fortunes = require('./data/fortunes');
const app = express();

app.use(bodyParser.json())
app.get('/fortunes', (req, res) => {
    // res.send('Requesting fortunes')
    res.json(fortunes)
});

app.get('/fortunes/random', (req, res) => {
    console.log('Requesting random from fortunes');
    const randm = Math.floor(Math.random() * fortunes.length);
    res.json(fortunes[randm])
});

app.get('/fortunes/:id', (req, res) => {
    res.json(fortunes.find(x => x.id == req.params.id))
});

app.post('/fortunes', (req, res) => {
    console.log("Post Requested Has Been Initiated");
    console.log(req.body);
    const fortune_ids = fortunes.map(fortune => fortune.id);
    const { message, lucky_number, spirit_animal } = req.body;
    const newFortune = {
        id: fortune_ids.length > 0 ? Math.max(...fortune_ids) + 1 : 1,
        message,
        lucky_number,
        spirit_animal
    };
    const new_Fortunes = fortunes.concat(newFortune);
    fs.writeFileSync('./data/fortunes.json', JSON.stringify(new_Fortunes, null, 2));
    res.json(new_Fortunes);
    fortunes.push(newFortune);
    res.status(201).json(newFortune);
});

app.put('/fortunes/:id', (req, res) => {
    const fortune = fortunes.find(x => x.id == req.params.id);
    if (fortune) {
        const { message, lucky_number, spirit_animal } = req.body;
        fortune.message = message || fortune.message;
        fortune.lucky_number = lucky_number || fortune.lucky_number;
        fortune.spirit_animal = spirit_animal || fortune.spirit_animal;
        fs.writeFileSync('./data/fortunes.json', JSON.stringify(fortunes, null, 2));
        res.json(fortune);
    } else {
        res.status(404).send('Fortune not found');
    }
});

app.patch('/fortunes/:id', (req, res) => {
    const fortune = fortunes.find(x => x.id == req.params.id);
    if (fortune) {
        const { message, lucky_number, spirit_animal } = req.body;
        if (message !== undefined) fortune.message = message;
        if (lucky_number !== undefined) fortune.lucky_number = lucky_number;
        if (spirit_animal !== undefined) fortune.spirit_animal = spirit_animal;
        fs.writeFileSync('./data/fortunes.json', JSON.stringify(fortunes, null, 2));
        res.json(fortune);
    } else {
        res.status(404).send('Fortune not found');
    }
});

app.delete('/fortunes/:id', (req, res) => {
    const fortuneIndex = fortunes.findIndex(x => x.id == req.params.id);
    if (fortuneIndex !== -1) {
        fortunes.splice(fortuneIndex, 1);
        fs.writeFileSync('./data/fortunes.json', JSON.stringify(fortunes, null, 2));
        res.status(204).send();
    } else {
        res.status(404).send('Fortune not found');
    }
});

module.exports = app;