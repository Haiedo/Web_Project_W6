const jwt = require('jsonwebtoken');
const MySecretKey = 'KHOA_BI_MAT';
const JwtUtil = {
  genToken(username, password) {
    return jwt.sign({ username, password }, MySecretKey, { expiresIn: '1d' });
  }
};
module.exports = JwtUtil;