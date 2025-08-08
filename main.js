require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const homeController = require('./controllers/homeController');
const tSchema = require('./models/toDo');
const app = express();
const bodyParser=require("body-parser");
app.use(bodyParser.urlencoded({extended:true}));

const cookieParser=require("cookie-parser");
const {requireAuth, checkUser}=require('./auth.js');
const jSchema = require('./models/DailyEntry.js');



app.use(express.urlencoded({ extended: false}));
app.use(cookieParser());
app.use(express.json());
app.use(express.static("views"));
app.set("view engine","ejs");


const uri = process.env.MONGO_URI;
mongoose.connect(uri,{})
    .then(() => {
        console.log('Connected to MongoDB successfully');

        
        const PORT = 3000;
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error('MongoDB connection error:', err);
    });


app.get("*",checkUser);
app.get("/", homeController.showHome);
app.get("/register", homeController.showRegistration);
app.get("/login", homeController.showLogin);
app.get("/forgot", homeController.showForgot);
app.get("/journal",requireAuth, homeController.getJournalEntries);
app.get("/todo",requireAuth, homeController.getToDoList);
app.get("/add",homeController.showAdd);
app.get("/view",homeController.showView);
app.get("/logout",requireAuth,homeController.performLogOut);
app.get("/addToDo",homeController.showAddToDo);

app.post("/register", homeController.createUser);
app.post("/login", homeController.login);
app.post("/add",homeController.saveJournalEntry);
app.post("/addToDo",homeController.addToDo);
app.post('/update', homeController.updateJournal);

app.delete('/deleteTask/:id', (req, res) => {
    const taskId = req.params.id;
    tSchema.findByIdAndDelete(taskId)
        .then(() => {
            res.sendStatus(200); 
        })
        .catch((err) => {
            
            console.error('Error deleting task:', err);
            res.status(500).send('Error deleting task');
        });
});

app.delete('/deleteEntry/:id', async (req, res) => {
    const taskId = req.params.id;
    try{
        const dEntry= await jSchema.findByIdAndDelete(taskId);
        if(!dEntry)
        {
            return res.status(404).send('Entry not found');
        }
        res.sendStatus(200);
    }catch(err){            
            console.error('Error deleting entry:', err);
            res.status(500).send('Error deleting entry');
        }
});







