import mongoose from 'mongoose'

const slackIntegrationSchema = new mongoose.Schema({
    autoId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Flow'
    },
    slackUserID:{
        type: String
    },
    accessToken:{
        type: String
    }
});

const Slack = mongoose.model("Slack", slackIntegrationSchema);

export default Slack;