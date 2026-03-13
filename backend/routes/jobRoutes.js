const express = require("express");
const router = express.Router();

const jobController = require("../controllers/jobController");

router.post("/create", jobController.createJob);
router.get("/", jobController.getJobs);
router.delete("/:id", jobController.deleteJob);
router.put("/approve/:id", jobController.approveJob);

// IMPORTANT ROUTE
router.post("/apply", jobController.applyJob);

module.exports = router;