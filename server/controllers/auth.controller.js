const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "secret";

exports.signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role || "user" },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    // Return token + role so Thunder Client + frontend can use it
    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role || "user" },
    });
  } catch (err) {
    res.status(500).json({ message: "Signin failed", error: err.message });
  }
};

exports.signout = (req, res) => {
  // Stateless JWT signout = client deletes token
  res.json({ message: "Signout successful. Please delete token on client." });
};
