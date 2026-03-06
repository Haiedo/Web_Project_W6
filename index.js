const express = require('express');
const app = express();
const PORT = 3000;

// Cấu hình để server đọc được JSON và ảnh Base64 dung lượng lớn
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Khai báo API
app.use('/api/customer', require('./api/customer'));

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});