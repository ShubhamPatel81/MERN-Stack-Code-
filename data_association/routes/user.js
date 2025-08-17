const mongoose = require('mongoose');

mongoose.connect("mongodb://127.0.0.1:27017/data_association");
const userSchema = new mongoose.Schema({
    user_name: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    posts: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'post'
    }],
    dp: {
        type: String, // Assuming a URL or file path for the profile picture
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    full_name: {
        type: String,
        required: true,
    },
});

const UserModel = mongoose.model('User', userSchema);

module.exports = UserModel;
