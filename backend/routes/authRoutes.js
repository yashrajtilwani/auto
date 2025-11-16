import { Router } from 'express'
import { slackCallback } from '../controllers/authControllers.js';

const router = Router();

router.get("/slack/callback", slackCallback);

export default router;