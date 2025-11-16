import { Router } from "express";
import { createFlow, getFlows, getFlow, updateTrigger, flowExecute, getChannels, executeWebhook } from "../controllers/flowControllers.js";

const router = Router();

router.get("/flow", getFlows);
router.post("/flow", createFlow);
router.get("/flow/:id", getFlow);
router.patch("/flow/trigger/:id", updateTrigger);
router.get("/flow/channels/:id", getChannels);
router.post("/flow/execute/:id", flowExecute);
router.get("/webhook/:id", executeWebhook);

export default router;