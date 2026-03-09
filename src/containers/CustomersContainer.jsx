import React, { useState } from 'react';
import { useCustomers } from '../hooks/useCustomers';
import CustomersView from '../components/Customers/CustomersView';

const CustomersContainer = () => {
    const { customers, isLoading } = useCustomers();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCustomers = customers.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <CustomersView
            customers={customers}
            filteredCustomers={filteredCustomers}
            isLoading={isLoading}
            searchTerm={searchTerm}
            onSearchChange={(e) => setSearchTerm(e.target.value)}
        />
    );
};

export default CustomersContainer;
