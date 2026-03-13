const db = require("../config/db");


// CREATE JOB (Only Employers Allowed)
exports.createJob = (req, res) => {

const { title, company, location, description, user_id } = req.body;

// Check user role first
const checkUser = "SELECT role FROM users WHERE id=?";

db.query(checkUser, [user_id], (err, userResult) => {

if (err) {
return res.status(500).json(err);
}

if (userResult.length === 0) {
return res.json({ message: "User not found" });
}

if (userResult[0].role !== "employer") {
return res.json({ message: "Only employers can post jobs" });
}

// Insert job if employer
const sql = "INSERT INTO jobs (title, company, location, description, user_id, status) VALUES (?,?,?,?,?,?)";
db.query(sql, [title, company, location, description, user_id, "pending"], (err, result) => {
if (err) {
return res.status(500).json(err);
}

res.json({
message: "Job posted successfully"
});

});

});

};


// GET ALL JOBS
exports.getJobs = (req, res) => {

const sql = "SELECT * FROM jobs ";

db.query(sql, (err, result) => {

if (err) {
return res.status(500).json(err);
}

res.json(result);

});

};


// DELETE JOB
exports.deleteJob = (req, res) => {

const id = req.params.id;

const sql = "DELETE FROM jobs WHERE id=?";

db.query(sql, [id], (err, result) => {

if (err) {
return res.status(500).json(err);
}

res.json({
message: "Job deleted successfully"
});

});

};
// APPROVE JOB (Admin)
exports.approveJob = (req, res) => {

const id = req.params.id;

const sql = "UPDATE jobs SET status='approved' WHERE id=?";

db.query(sql, [id], (err, result) => {

if (err) {
return res.status(500).json(err);
}

res.json({
message: "Job approved successfully"
});

});

};
exports.applyJob = (req, res) => {

const { job_id, user_id } = req.body;

if (!job_id || !user_id) {
return res.status(400).json({ message: "Missing fields" });
}

const sql = "INSERT INTO applications (job_id, user_id) VALUES (?, ?)";

db.query(sql, [job_id, user_id], (err, result) => {

if (err) {
return res.status(500).json(err);
}

res.json({
message: "Application submitted successfully"
});

});

};

