const mongoose = require('mongoose');
const crypto = require('crypto');

const tripSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true, index: true },
  length: { type: String, required: true },
  start: { type: Date, required: true },
  resort: { type: String, required: true },
  perPerson: { type: String, required: true },
  image: { type: String, required: true },
  description: { type: String, required: true }
});

const base64url = (value) => Buffer.from(value).toString('base64url');

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true, required: true, lowercase: true, trim: true },
  name: { type: String, required: true, trim: true },
  hash: { type: String, required: true },
  salt: { type: String, required: true }
});

userSchema.methods.setPassword = function(password) {
  this.salt = crypto.randomBytes(16).toString('hex');
  this.hash = crypto.pbkdf2Sync(password, this.salt, 100000, 64, 'sha512').toString('hex');
};

userSchema.methods.validPassword = function(password) {
  const candidate = crypto.pbkdf2Sync(password, this.salt, 100000, 64, 'sha512').toString('hex');
  const a = Buffer.from(this.hash, 'hex');
  const b = Buffer.from(candidate, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};

userSchema.methods.generateJwt = function() {
  const header = base64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = base64url(JSON.stringify({
    _id: this._id.toString(),
    email: this.email,
    name: this.name,
    exp: Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60)
  }));
  const data = `${header}.${payload}`;
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET must be configured');
  const signature = crypto.createHmac('sha256', secret).update(data).digest('base64url');
  return `${data}.${signature}`;
};

mongoose.model('trips', tripSchema);
mongoose.model('users', userSchema);
