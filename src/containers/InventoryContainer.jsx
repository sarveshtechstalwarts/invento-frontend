import React, { useState } from 'react';
import {
    useGetProductsQuery,
    useAddProductMutation,
    useUpdateProductMutation,
    useDeleteProductMutation,
} from '../slices/inventoryApiSlice';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import inventorySchema from '../validations/inventorySchema';
import InventoryView from '../components/Inventory/InventoryView';
import { extractErrorMessage } from '../utils/apiError';

const InventoryContainer = () => {
    const { data: products = [], isLoading } = useGetProductsQuery();
    const [addProduct, { isLoading: isAdding }] = useAddProductMutation();
    const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
    const [deleteProduct] = useDeleteProductMutation();

    const [open, setOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [deleteConfirm, setDeleteConfirm] = useState(null);
    const [deleteError, setDeleteError] = useState(null);

    const {
        control,
        handleSubmit,
        reset,
        setValue,
        setError,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(inventorySchema),
        defaultValues: {
            name: '',
            category: '',
            sku: '',
            price: '',
            stockLevel: '',
            supplier: '',
        },
    });

    const handleOpen = (product = null) => {
        if (product) {
            setEditingProduct(product);
            setValue('name', product.name);
            setValue('category', product.category);
            setValue('sku', product.sku);
            setValue('price', product.price);
            setValue('stockLevel', product.stockLevel);
            setValue('supplier', product.supplier || '');
        } else {
            setEditingProduct(null);
            reset({ name: '', category: '', sku: '', price: '', stockLevel: '', supplier: '' });
        }
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setEditingProduct(null);
        reset();
    };

    const onSubmit = async (data) => {
        try {
            if (editingProduct) {
                await updateProduct({ id: editingProduct.id, ...data }).unwrap();
            } else {
                await addProduct(data).unwrap();
            }
            handleClose();
        } catch (err) {
            // Surface backend error in the form
            const message = extractErrorMessage(err, 'Failed to save product. Please try again.');
            setError('root.serverError', { message });
        }
    };

    const handleDelete = async () => {
        if (!deleteConfirm) return;
        setDeleteError(null);
        try {
            await deleteProduct(deleteConfirm.id).unwrap();
            setDeleteConfirm(null);
        } catch (err) {
            const message = extractErrorMessage(err, 'Failed to delete product.');
            setDeleteError(message);
        }
    };

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <InventoryView
            products={products}
            filteredProducts={filteredProducts}
            isLoading={isLoading}
            open={open}
            editingProduct={editingProduct}
            searchTerm={searchTerm}
            deleteConfirm={deleteConfirm}
            deleteError={deleteError}
            isAdding={isAdding}
            isUpdating={isUpdating}
            control={control}
            errors={errors}
            handleSubmit={handleSubmit}
            onSearchChange={(e) => setSearchTerm(e.target.value)}
            onOpen={handleOpen}
            onClose={handleClose}
            onSubmit={onSubmit}
            onDeleteRequest={(row) => { setDeleteError(null); setDeleteConfirm(row); }}
            onDeleteConfirm={handleDelete}
            onDeleteCancel={() => { setDeleteConfirm(null); setDeleteError(null); }}
        />
    );
};

export default InventoryContainer;
