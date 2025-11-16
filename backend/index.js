import './config/envConfig.js'
import connectDB from './config/connectDB.js';
import express from 'express'
import cors from 'cors'

import flowRoutes from './routes/flowRoutes.js';
import authRoutes from './routes/authRoutes.js';

const app = express();
connectDB();

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cors());

app.get("/", (req, res) => {
    res.json({
        greet: "Hello World"
    })
})

app.use("/api", flowRoutes);
app.use("/auth", authRoutes);

app.listen(8080, () => {
    console.log('Server started at port 8080');
})