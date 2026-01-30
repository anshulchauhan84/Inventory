const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
    productName: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true,
        minlength: [2, 'Product name must be at least 2 characters']
    },
    category: {
        type: String,
        required: [true, 'Category is required'],
        trim: true,
        enum: {
            values: ['Stationery', 'Electronics', 'Clothing', 'Food', 'Furniture', 'Other'],
            message: '{VALUE} is not a valid category'
        }
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price cannot be negative']
    },
    stock: {
        type: Number,
        required: [true, 'Stock is required'],
        min: [0, 'Stock cannot be negative'],
        default: 0
    },
    description: {
        type: String,
        trim: true,
        maxlength: [500, 'Description cannot exceed 500 characters']
    },
    imageUrl: {
        type: String,
        trim: true,
        default: '',
        validate: {
            validator: function (v) {
                if (!v) return true; // Allow empty string
                // Basic URL validation
                return /^https?:\/\/.+/i.test(v);
            },
            message: 'Please provide a valid image URL'
        }
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
}, {
    timestamps: true
});

// Index for better search performance
inventorySchema.index({ productName: 'text', category: 'text' });

module.exports = mongoose.model('Inventory', inventorySchema);