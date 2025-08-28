import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true // removes leading/trailing spaces
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    stock: {
        type: Number,
        required: true,
        min: 0
    },
    category: {
        type: String,
        required: true
    },
    images: {
        type: [String], // array of image URLs
        validate: [arrayLimit, '{PATH} exceeds the limit of 10']
    },
    tags: {
        type: [String], // optional for search/filtering
        default: []
    },
    isFeatured: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// custom validator for image array length
function arrayLimit(val: any) {
    return val.length <= 10;
}

// update `updatedAt` automatically on save
productSchema.pre('save', function(next) {
    this.updatedAt = new Date();
    next();
});

const ProductModel =
    mongoose.models.ProductModel || mongoose.model('ProductModel', productSchema);

export default ProductModel;
