import mongoose from 'mongoose'

const flowSchema = new mongoose.Schema({
    name:{
        type: String
    },
    triggerTypes:{
        type: String,
        Enumerator: ['cron', 'webhook', 'dbDash']
    },
    cronTimer: {
        type: Number
    },
    databaseId:{
        type: String
    },
    tableId:{
        type: String,
    },
    authtoken:{
        type: String
    },
    action:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Action'
    }
}, {timestamps: true});

const Flow = new mongoose.model('Action', flowSchema);

export default Flow;