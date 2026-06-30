const mongoose = require('mongoose');

const URI = 'mongodb+srv://matvic_db_user:n5jXmMNNLUQYVxq9@gastos.6fhoabh.mongodb.net/?appName=gastos';

mongoose.connect(URI)
    .then(db => console.log('BD conectada a Atlas'))
    .catch(err => console.error(err));

module.exports = mongoose;  