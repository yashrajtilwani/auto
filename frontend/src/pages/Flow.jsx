import React, { useState } from "react";
import { useParams } from "react-router";
import axios from "axios";

function Flow() {
  const { id } = useParams();

  const [actionType, setActionType] = useState("cron");
  const [cronValue, setCronValue] = useState("");

  const [selectedAction, setSelectedAction] = useState("");
  const [selectedChannel, setSelectedChannel] = useState("");
  const [messageText, setMessageText] = useState("");

  const [showChannelOptions, setShowChannelOptions] = useState(false);
  const [channels, setChannels] = useState([]);

  async function addTrigger() {
    let payload = {};
    if (actionType === "cron") {
      payload = { type: actionType, cronTimer: cronValue };
    } else if (actionType === "webhook"){
        payload = { type: actionType }
    }
    await axios.patch(`http://localhost:8080/api/flow/trigger/${id}`, payload);
  }

  async function handleSave() {
    await addTrigger();
    console.log("Saving flow");
  }

  async function handleSetLive() {
    const actionPayload = {
      type: selectedAction,
      channel: selectedChannel,
      text: messageText,
    };

    await axios.post(`http://localhost:8080/api/flow/execute/${id}`, actionPayload);

    console.log("Action settings saved:", actionPayload);
  }

  function handleConnection() {
    window.open(`${import.meta.env.VITE_SLACK_LINK + id}`, "_blank");
  }

  async function getChannels() {
    const response = await axios.get(
      `http://localhost:8080/api/flow/channels/${id}`
    );
    return response.data.data;
  }

  async function handleGetChannels() {
    const data = await getChannels();

    //   console.log(data);

    setChannels(data); // <-- FIXED
    setShowChannelOptions(true);
  }

  return (
    <div className="w-full max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Flow Settings</h1>

      {/* Trigger Section */}
      <div className="p-4 rounded-xl shadow bg-white space-y-4">
        <h2 className="text-lg font-semibold">Trigger</h2>

        <select
          value={actionType}
          onChange={(e) => setActionType(e.target.value)}
          className="border rounded-lg px-3 py-2 w-full"
        >
          <option value="cron">Cron</option>
          <option value="webhook">Webhook</option>
        </select>

        {actionType === "cron" && (
          <div>
            <label className="block text-sm mb-1 font-medium">
              Cron Interval (in mins)
            </label>
            <input
              type="number"
              placeholder="Enter cron number"
              value={cronValue}
              onChange={(e) => setCronValue(e.target.value)}
              className="border w-full rounded-lg px-3 py-2"
            />
          </div>
        )}

        {actionType === "webhook" && (
          <div>
            <label className="block text-sm mb-1 font-medium">
              Webhook URL
            </label>
            <a
              href={`${import.meta.env.VITE_BACKEND_LINK}/api/webhook/${id}`}
              target="_blank"
              className="text-blue-600 underline break-all"
            >
              {import.meta.env.VITE_BACKEND_LINK}/api/webhook/{id}
            </a>
          </div>
        )}
      </div>

      <button
        onClick={handleSave}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
      >
        Save
      </button>

      {/* ---------------- ACTION SECTION ---------------- */}
      <div className="p-4 rounded-xl shadow bg-white space-y-4">
        <h2 className="text-lg font-semibold">Action</h2>

        <select
          value={selectedAction}
          onChange={(e) => setSelectedAction(e.target.value)}
          className="border rounded-lg px-3 py-2 w-full"
        >
          <option value="">Select Action</option>
          <option value="slack">Slack</option>
        </select>

        {selectedAction === "slack" && (
          <div className="space-y-4 mt-2">
            <div className="flex gap-4">
              <button
                className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700"
                onClick={handleConnection}
              >
                Add Connection
              </button>

              <button
                className="px-4 py-2 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700"
                onClick={handleGetChannels}
              >
                Get Channels
              </button>
            </div>

            {/* Show only AFTER clicking Get Channels */}
            {showChannelOptions && (
              <>
                {/* Channel Dropdown */}
                <div>
                  <label className="block text-sm mb-1 font-medium">
                    Select Channel
                  </label>

                  <select
                    value={selectedChannel}
                    onChange={(e) => setSelectedChannel(e.target.value)} // Save channelId
                    className="border rounded-lg px-3 py-2 w-full"
                  >
                    <option value="">Choose Channel</option>

                    {channels.map((ch) => (
                      <option key={ch.id} value={ch.id} >
                        {ch.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message text */}
                <div>
                  <label className="block text-sm mb-1 font-medium">
                    Message Text
                  </label>
                  <input
                    type="text"
                    placeholder="Enter message"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    className="border w-full rounded-lg px-3 py-2"
                  />
                </div>

                <button
                  onClick={handleSetLive}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
                >
                  Set Live
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Flow;
