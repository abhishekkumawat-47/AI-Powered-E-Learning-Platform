const express = require('express');

const app = express();
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const courseRoutes = require('./routes/courseRoutes');
const cookieParser = require('cookie-parser')

const dotenv = require('dotenv');
dotenv.config(); // for using dotenv file

const Razorpay = require('razorpay');

const instance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

const cors = require('cors'); // to connect frontend and backend 

const {connectToDB} = require('./config/db');
const  isLoggedIn  = require('./middleware/isLoggedIn');
connectToDB;

app.use(cors({
    origin: "http://localhost:5173",  // Replace with your frontend URL
    credentials: true  // Allow cookies & authentication headers
}));  // for allowing cross-origin requests
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended : true }));

app.use("/uploads",express.static("uploads"))
app.get('/', (req, res) => {
    res.send('Welcome to Home');
})

app.get('/course', isLoggedIn ,(req, res) => {
    res.send('All Course Page');
})
app.use('/user',userRoutes);
app.use('/user',courseRoutes);
app.use('/user',adminRoutes);


// end--------------------------------
const port = process.env.PORT;
app.listen(port , (req, res) => {
    console.log(`Server is running on http://localhost:${port}`);
});

module.exports = instance;