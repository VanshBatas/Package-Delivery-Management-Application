const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
    package_id: { 
        type: String, 
        required: true, 
        unique: true 
    },
    package_title: { 
        type: String, 
        required: true,
        validator: function(value) {
          return value >= 3 && value <= 15;
        },
        message: 'Title must be between 3 and 15 characters long.',  
    },
    package_weight: { 
        type: Number, 
        required: true, 
        min: 0 
    },
    package_destination: { 
        type: String, 
        required: true,
        validator: function(value) {
          return value >= 5 && value <= 15;
      },
      message: 'Destination must be between 5 and 15 alphabets long.',  
    },
    description: {
        type: String,
        required: false,
        validator: function(value) {
          return value >= 0 && value <= 30;
      },
      message: 'Description must be between 0 and 30 characters long.',
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    },
    isAllocated: { 
        type: Boolean, 
        required: true 
    },
    driver: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Driver' 
    }
});

packageSchema.methods.generatePackageId = function() {
    const prefix = 'P';
    const randomLetters = Array(2).fill().map(() => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join('');
    const initials = 'VB';
    const randomDigits = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `${prefix}${randomLetters}-${initials}-${randomDigits}`;
};

const Package = mongoose.model("Package", packageSchema);
module.exports = Package;