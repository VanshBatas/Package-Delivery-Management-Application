const mongoose = require('mongoose');

const driverSchema = new mongoose.Schema({
    driver_id: { 
        type: String,
        required: true,
        unique: true,
    },
    driver_name: {
        type: String, 
        required: true,
        validator: function(value) {
            return value >= 3 && value <= 20;
        },
        message: 'Name must be between 3 and 20 alphabets long.',
    },
    driver_department: { 
        type: String, 
        required: true,
        enum: ['Food', 'Furniture', 'Electronic']
    },
    driver_license: {
        type: String, 
        required: true,
        validator: function(value) {
            return value == 5;
        },
        message: 'License must be exactly 5 characters long.', 
    },
    driver_isActive: { 
        type: Boolean, 
        required: true 
    },
    driver_createdAt: { 
        type: Date, 
        default: Date.now 
    },
    assigned_packages: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Package' }]
});

driverSchema.methods.generateDriverId = function() {
    const prefix = 'D';
    const randomDigits = Math.floor(Math.random() * 100).toString().padStart(2, '0');
    const studentIdPrefix = '32';
    const randomLetters = Array(3).fill().map(() => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join('');
    return `${prefix}${randomDigits}-${studentIdPrefix}-${randomLetters}`;
};

const Driver = mongoose.model("Driver", driverSchema);
module.exports = Driver;