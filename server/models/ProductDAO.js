require('../utils/MongooseUtil');
const Models = require('./Models');

const ProductDAO = {
  // Hàm lấy sản phẩm mới nhất
  async selectTopNew(top) {
    try {
      const products = await Models.Product.find().sort({ _id: -1 }).limit(top).exec();
      return products;
    } catch (err) {
      console.error("Lỗi selectTopNew:", err);
      return [];
    }
  },

  // Hàm lấy sản phẩm Hot (Dựa trên trường 'show: true' trong DB bác gửi)
  async selectTopHot(top) {
    try {
      const products = await Models.Product.find({ show: true }).limit(top).exec();
      return products;
    } catch (err) {
      console.error("Lỗi selectTopHot:", err);
      return [];
    }
  },

  // Hàm lấy chi tiết sản phẩm theo ID
  async selectByID(_id) {
    try {
      const product = await Models.Product.findById(_id).exec();
      return product;
    } catch (err) {
      console.error("Lỗi selectByID:", err);
      return null;
    }
  }
};

// CỰC KỲ QUAN TRỌNG: Phải có dòng này thì các file khác mới dùng được hàm
module.exports = ProductDAO;