require('../utils/MongooseUtil');
const Models = require('./Models');

const CategoryDAO = {
  async selectAll() {
    return await Models.Category.find().exec();
  }
};
module.exports = CategoryDAO;