import mongoose from 'mongoose'

async function connectDB(){
    try{
        mongoose.connect(process.env.MONGOATLAS).then(() => {
            console.log("DB Connected");
        }).catch((err) => {
            console.log("Mongo DB connection error", err);
        })
    } catch(e){
        console.log(e)
    }
}

export default connectDB;