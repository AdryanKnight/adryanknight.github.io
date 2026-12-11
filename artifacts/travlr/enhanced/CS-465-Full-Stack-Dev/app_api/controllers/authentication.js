const mongoose = require('mongoose');
const User = mongoose.model('users');

const register = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'All fields are required.' });
  }
  try {
    const existing = await User.findOne({ email: email.toLowerCase() }).exec();
    if (existing) return res.status(409).json({ message: 'A user with that email already exists.' });
    const user = new User({ name, email });
    user.setPassword(password);
    await user.save();
    return res.status(201).json({ token: user.generateJwt() });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email and password are required.' });
  try {
    const user = await User.findOne({ email: email.toLowerCase() }).exec();
    if (!user || !user.validPassword(password)) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }
    return res.status(200).json({ token: user.generateJwt() });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.exports = { register, login };
