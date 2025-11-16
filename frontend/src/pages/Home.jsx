import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";

function Home() {
  const [flows, setFlows] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [flowName, setFlowName] = useState("");

  const navigate = useNavigate();

  async function getData() {
    const res = await axios.get("http://localhost:8080/api/flow");
    return res.data;
  }

  async function createFlow() {
    const res = await axios.post("http://localhost:8080/api/flow", {
      name: flowName,
    });
  }

  useEffect(() => {
    getData()
      .then((data) => setFlows(data))
      .catch((err) => console.error("Error fetching flows:", err));
  }, []);

  async function handleCreateFlow() {
    await createFlow();

    const updatedFlows = await getData();
    setFlows(updatedFlows);

    setFlowName("");
    setShowModal(false);
  }

  function handleCardCick(id){
    navigate(`/flow/${id}`);
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-4 space-y-4">
      {/* Website Title */}
      <h1 className="text-3xl font-bold text-center mb-6">Auto</h1>

      {/* Add Flow Button */}
      <div className="w-full flex justify-end">
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl shadow bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          + Add Flow
        </button>
      </div>

      {/* Flow Cards */}
      <div className="space-y-4">
        {flows.map((flow, index) => (
          <div
            key={index}
            className="w-full rounded-xl shadow p-4 bg-white cursor-pointer hover:shadow-md transition"
            onClick={() => handleCardCick(flow._id)}
          >
            <h2 className="text-xl font-semibold">{flow.name}</h2>
            <p className="text-gray-600 text-sm mt-1">{flow.triggerTypes}</p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center ">
          <div className="bg-white p-6 rounded-xl shadow-xl w-80 space-y-4">
            <h2 className="text-xl font-semibold">Create New Flow</h2>

            <input
              type="text"
              placeholder="Enter flow name"
              value={flowName}
              onChange={(e) => setFlowName(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>

              <button
                onClick={handleCreateFlow}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
