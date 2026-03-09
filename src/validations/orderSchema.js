import * as yup from 'yup';

const orderSchema = yup.object().shape({
    customerName: yup
        .string()
        .trim()
        .min(2, 'Name must be at least 2 characters')
        .required('Customer name is required'),
    items: yup
        .array()
        .of(
            yup.object().shape({
                productId: yup
                    .string()
                    .required('Please select a product'),
                quantity: yup
                    .number()
                    .typeError('Enter a valid number')
                    .min(1, 'Minimum quantity is 1')
                    .integer('Quantity must be a whole number')
                    .required('Quantity is required'),
            })
        )
        .min(1, 'Add at least one item to the order'),
});

export default orderSchema;
