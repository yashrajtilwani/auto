import axios from "axios";
import Flow from "../models/flowModel.js"
import Slack from "../models/slackIntegration.js";
import { sendMessage } from "../utils/slackMessage.js";
import Webh from "../models/webhModel.js";


const getFlows = async function(req, res) {
    const flows = await Flow.find();

    // console.log(flows);

    res.json(flows);
}

const getFlow = async function(req, res){
    const { id } = req.params;

    const flow = await Flow.findById(id);

    // if(!flow){
    //     res.json({
    //         success: false,
    //         message: "flow not found"
    //     })
    // }

    res.json({
        success: true,
        message: "flow found",
        flow
    })
} 

const createFlow = async function(req, res){
    let { name } = req.body;

    const newFlow = await Flow.create({
        name
    });
    
    res.json({
        success: true,
        message: "Flow created successfully",
        newFlow
    })
}

const updateTrigger = async function(req, res){
    const { id } = req.params;
    const { type } = req.body;

    console.log(type);

    if(type === "cron"){
        const { cronTimer } = req.body;

        const updated = await Flow.findByIdAndUpdate(id, {triggerTypes: "cron", cronTimer}, {new: true});

        res.json({
            success: true,
            message: "trigger updated successfully",
            updated
        })
    } else if (type === "webhook"){
        const updated = await Flow.findByIdAndUpdate(id, {triggerTypes: "webhook"}, {new: true});

        res.json({
            success: true,
            message: "trigger updated successfully",
            updated
        });
    }
}

const getChannels = async function(req, res){
    const { id } = req.params;
    const slackData = await Slack.findOne({autoId: id});

    const response = await axios.get("https://slack.com/api/conversations.list", {
        headers: {
            Authorization: `Bearer ${slackData.accessToken}`,
            "Content-Type": "application/json"
        }
    });

    // console.log(response.data.channels[0].id);

    let channels = [];

    for(let i = 0; i < response.data.channels.length; i++){
        channels[i] = {id : response.data.channels[i].id, name : response.data.channels[i].name_normalized};
    }

    // console.log(channels);

    res.json({success: true, data: channels});
}

const flowExecute = async function(req, res){
    const { id } = req.params;
    const { channel, text } = req.body;

    let flow = await Flow.findById(id);

    // console.log(id, channel, text, flow);

    if(flow.triggerTypes === 'cron'){
        setInterval(() => {
            sendMessage(id, channel, text);
        }, 60 * 1000 * flow.cronTimer);
        // const response = await sendMessage(id, "C09SMDX841L", "yoyo");
        // console.log(response);
        res.json({
            success: true,
            message: "cron started"
        })
    } 
    else if (flow.triggerTypes === 'webhook'){
        console.log("check");
        await Webh.create({
            autoId: id,
            channelId: channel,
            text
        });
    }
}

const executeWebhook = async function(req, res) {
    const { id } = req.params;

    const data = await Webh.findOne({autoId: id});
    // console.log(data);

    sendMessage(id, data.channelId, data.text);

    res.json({
        success: true,
        message: "Action executed"
    })
}


export {getFlows, createFlow, getFlow, updateTrigger, flowExecute, getChannels, executeWebhook};