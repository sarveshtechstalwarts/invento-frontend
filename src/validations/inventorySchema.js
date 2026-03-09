import * as yup from 'yup';

const inventorySchema = yup.object().shape({
    name: yup.string().required('Product name is required'),
    category: yup.string().required('Category is required'),
    sku: yup.string().required('SKU is required'),
    price: yup
        .number()
        .typeError('Price must be a number')
        .positive('Price must be positive')
        .required('Price is required'),
    stockLevel: yup
        .number()
        .typeError('Stock level must be a number')
        .integer('Stock level must be a whole number')
        .min(0, 'Stock level cannot be negative')
        .required('Stock level is required'),
    supplier: yup.string().nullable(),
});

export default inventorySchema;
