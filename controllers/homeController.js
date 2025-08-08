const path = require('path');
const userModel = require('../models/user');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const jSchema = require('../models/DailyEntry');
const {setUser}=require('../auth.js');
const cookieParser=require('cookie-parser');
const tSchema=require('../models/toDo.js');
const {validate}=require('deep-email-validator')
const nodemailer=require('nodemailer')

exports.showRegistration = (req, res) => {
    res.sendFile(path.join(__dirname, '../views/register.html'));
};

exports.showLogin = (req, res) => {
    res.sendFile(path.join(__dirname, '../views/login.html'));
};

exports.showForgot = (req, res) => {
    res.sendFile(path.join(__dirname, '../views/forgot.html'));
};

exports.showHome = (req, res) => {
    res.sendFile(path.join(__dirname, '../views/index.ejs'));
};

exports.showReset = (req, res) => {
    res.sendFile(path.join(__dirname, '../views/reset.html'));
};

exports.showView=(req,res)=>{
    res.render('view');
}

exports.showAdd = (req, res) => {
    res.sendFile(path.join(__dirname, '../views/dailyEntry.html'));
};

exports.showToDo = (req, res) => {
    res.render('todo');
};
exports.showAddToDo=(req,res)=>{
    res.sendFile(path.join(__dirname,'../views/todoAdd.html'));
}



exports.createUser = async (req, res) => {

    const { name, email, password } = req.body;
    const validationResult=await validate(email);
    if(!validationResult.valid){
        return res.status(400).send({
            status:'Error',
            message:'Invalid email',
            reason:validationResult.reason
        });
    }
    try {
        const existingUser = await userModel.findOne({ email: email });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already exists' });
        }


        const transporter=nodemailer.createTransport({
            hose:secure_configuration.HOST,
            port:secure_configuration.PORT,
            auth:{
                user:secure_configuration.EMAIL_USERNAME,
                pass: secure_configuration.PASSWORD
            }
        });

        const user = await userModel.create({ name, email, password });
        let maxAge= 60*60;
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.cookie('jwt', token, {httpOnly: true});
        const mailConfigurations = { 

            
            from: 'nikv7781@gmail.com', 
        
            to: 'djuric.eth@gmail.com', 
        
           
            subject: 'Email Verification', 
            
             
            text: `Hi there, you have recently entered your 
                email on our website. 
        
                Please follow the given link to verify your email 
                http://localhost:3000/verify/${token} 
        
                Thanks` 
            
        }
        res.status(201).json({ message: 'Creation success! Go to login', token: token });
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: 'Internal Server error' });
    }
};

exports.saveJournalEntry = async (req, res) => {
    try {
        const token = req.cookies.jwt;
        if (token) {
            jwt.verify(token, process.env.JWT_SECRET, async (err, decodedToken) => {
                if (err) {
                    console.log(err);
                    return res.status(401).json({ message: 'Unauthorized' });
                } else {
                    const User = decodedToken.id;
                    const newpost = new jSchema({
                        title: req.body.titlePost,
                        description: req.body.contentPost,
                        date: req.body.datePost,
                        uid: User,
                    });

                    try {
                        await newpost.save();
                        res.redirect("/journal");
                    } catch (err) {
                        console.error("Error saving post:", err);
                        res.status(500).send("Error saving post");
                    }
                }
            });
        } else {
            res.status(401).json({ message: 'No token provided' });
        }
    } catch (err) {
        console.error("Error processing request:", err);
        res.status(500).send("Error processing request");
    }
};



exports.getJournalEntries = async (req, res) => {
    try {
        const token = req.cookies.jwt;
        if (token) {
            jwt.verify(token, process.env.JWT_SECRET, async (err, decodedToken) => {
                if (err) {
                    console.log(err);
                    return res.status(401).json({ message: 'Unauthorized' });
                } else {
                    const User = decodedToken.id;
                    try {
                        const entries = await jSchema.find({ uid: User });
                        res.render('journal', { entryList: entries });
                    } catch (dbError) {
                        console.error(dbError);
                        res.status(500).json({ message: 'Error fetching journal entries' });
                    }
                }
            });
        } else {
            return res.status(401).json({ message: 'No token provided' });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error processing request' });
    }
};


exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await userModel.findOne({ email: email });
        if (!user) {
            return res.status(404).json({ message: "Go to register" });
        }

        const validPass = await user.validPassword(password);
        if (!validPass) {
            return res.status(401).json({ message: "Invalid password" });
        }
        else{
            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
            res.cookie('jwt', token, {httpOnly: true});
            //res.status(200).json({user:user._id});
            res.redirect("/todo");

        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

module.exports.performLogOut=(req,res)=>{
    res.cookie('jwt','',{maxAge:1});
    res.redirect('/');
};

exports.addToDo=async(req,res)=>{
    try {
        const token = req.cookies.jwt;
        if (token) {
            jwt.verify(token, process.env.JWT_SECRET, async (err, decodedToken) => {
                if (err) {
                    console.log(err);
                    return res.status(401).json({ message: 'Unauthorized' });
                } else {
                    const User = decodedToken.id;
                    const newtask = new tSchema({
                        description: req.body.contentPost,
                        date: req.body.datePost,
                        uid: User,
                    });

                    try {
                        await newtask.save();
                        res.redirect("/todo");
                    } catch (err) {
                        console.error("Error saving post:", err);
                        res.status(500).send("Error saving post");
                    }
                }
            });
        } else {
            res.status(401).json({ message: 'No token provided' });
        }
    } catch (err) {
        console.error("Error processing request:", err);
        res.status(500).send("Error processing request");
    }

}

exports.getToDoList = async (req, res) => {
    try {
        const token = req.cookies.jwt;
        if (token) {
            jwt.verify(token, process.env.JWT_SECRET, async (err, decodedToken) => {
                if (err) {
                    console.log(err);
                    return res.status(401).json({ message: 'Unauthorized' });
                } else {
                    const User = decodedToken.id;
                    try {
                        const tasks = await tSchema.find({ uid: User });
                        res.render('todo', { taskList: tasks });
                    } catch (dbError) {
                        console.error(dbError);
                        res.status(500).json({ message: 'Error fetching todo entries' });
                    }
                }
            });
        } else {
            return res.status(401).json({ message: 'No token provided' });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error processing request' });
    }
};

exports.updateJournal = async (req, res) => {
    const { updatedContent, id } = req.body; 

    try {
        console.log(id);
        const updatedEntry = await jSchema.findOneAndUpdate(
            { _id: id }, 
            { description: updatedContent },  
            { new: true }  
        );

        if (!updatedEntry) {
            return res.status(404).send('Journal entry not found');
        }

        res.sendStatus(200);
        
    } catch (err) {
        console.error('Error updating content:', err);
        res.status(500).send('Error updating content');
    }
};


