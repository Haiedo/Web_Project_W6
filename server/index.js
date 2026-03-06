const express = require('express');
const app = express();
const PORT = 3000;

// Kết nối Database
require('./utils/MongooseUtil');

// Cấu hình đọc dữ liệu JSON và giới hạn dung lượng ảnh Base64
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Khai báo các API cho phía Customer (Người dùng)
// Bác cần đảm bảo file ./api/customer.js đã tồn tại
app.use('/api/customer', require('./api/customer.js'));

// API bổ sung phục vụ trang Detail (Lấy 1 sản phẩm theo ID)
const ProductDAO = require('./models/ProductDAO');
app.get('/api/customer/products/:id', async (req, res) => {
  const id = req.params.id;
  const product = await ProductDAO.selectByID(id);
  res.json(product);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});