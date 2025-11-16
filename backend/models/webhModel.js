import mongoose from 'mongoose';

const actionSchema = new mongoose.Schema({
    autoId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Flow'
    },
    channelId:{
        type: String
    },
    text:{
        type: String
    }
}, { timestamps: true});

const Webh = new mongoose.model('Webh', actionSchema);

export default Webh;