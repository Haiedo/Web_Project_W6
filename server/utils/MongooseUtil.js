const mongoose = require('mongoose');
// Bác thay <password> và <database> bằng thông tin của bác nhé
const uri = 'mongodb+srv://haiedo105_db_user:Haiedo45@Cl.kmu70ca.mongodb.net/test';

mongoose.connect(uri)
  .then(() => console.log('Connected to MongoDB Atlas thành công bác nhé!'))
  .catch((err) => console.error('Lỗi kết nối MongoDB:', err));