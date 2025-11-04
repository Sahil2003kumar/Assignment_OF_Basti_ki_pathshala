import express from "express";

import { form } from "../controller/volunteer.controller.js";

const router = express.Router();

router.post('/form', form);

export default router;