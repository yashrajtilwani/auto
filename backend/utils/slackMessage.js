import axios from "axios";
import Slack from "../models/slackIntegration.js"

const sendMessage = async function(flowId, channelId, text){
    const slackData = await Slack.findOne({autoId: flowId});
    // console.log(slackData);

    const response = await axios.post("https://slack.com/api/chat.postMessage", {
        channel: channelId,
        text
    }, {
        headers: {
            Authorization:`Bearer ${slackData.accessToken}`,
            "Content-Type": "application/json"
        }
    });

    return response;
}

export { sendMessage };