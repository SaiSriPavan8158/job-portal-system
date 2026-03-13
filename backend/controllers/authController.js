const db = require("../config/db");
const bcrypt = require("bcryptjs");

exports.register = (req, res) => {

const { name, email, password, role } = req.body;

const hashedPassword = bcrypt.hashSync(password, 10);

const sql = "INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)";

db.query(sql, [name, email, hashedPassword, role], (err, result) => {

if (err) {
return res.status(500).json(err);
}

res.json({
message: "User Registered Successfully"
});

});

};
const jwt = require("jsonwebtoken");

exports.login = (req, res) => {

const { email, password } = req.body;

const sql = "SELECT * FROM users WHERE email=?";

db.query(sql, [email], (err, result) => {

if (err) {
return res.status(500).json(err);
}

if (result.length === 0) {
return res.json({ message: "User not found" });
}

const user = result[0];

let validPassword = false;

// if password is hashed
if(user.password.startsWith("$2")){
validPassword = bcrypt.compareSync(password, user.password);
}
else{
// if password stored as plain text
validPassword = password === user.password;
}

if(!validPassword){
return res.json({ message: "Invalid password" });
}

const token = jwt.sign(
{ id: user.id, email: user.email },
"secretkey",
{ expiresIn: "1d" }
);

res.json({
message: "Login successful",
token: token,
user: {
id: user.id,
name: user.name,
email: user.email,
role: user.role
}
});
});

};
