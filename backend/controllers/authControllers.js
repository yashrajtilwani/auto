import Slack from "../models/slackIntegration.js";


const slackCallback = async function(req, res) {
    // console.log(req.query);

    const { code } = req.query;
    const { state } = req.query;

    if(!code){
        return res.status(400).send("code not found");
    }

    const response = await fetch("https://slack.com/api/oauth.v2.access", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          client_id: process.env.SLACK_CLIENT_ID,
          client_secret: process.env.SLACK_CLIENT_SECRET,
          code,
          redirect_uri: process.env.SLACK_REDIRECT_URL
        })
    });

    const data = await response.json();

    // console.log(data);
    
    if(data.authed_user){
        const slackId = data.authed_user.id;
        const accessToken = data.authed_user.access_token;

        const slackData = await Slack.findOne({autoId: state});

        if(slackData){
            await Slack.findByIdAndUpdate(slackData._id, {
                autoId : state,
                slackUserID: slackId,
                accessToken
            });
        } else {
            await Slack.create({
                autoId : state,
                slackUserID: slackId,
                accessToken
            });
        }
           
        return res.send("Connection successful please close the tab");
    }

    res.send("some error occured");
}

export { slackCallback };