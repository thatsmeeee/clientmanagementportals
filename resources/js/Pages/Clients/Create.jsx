import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Create({ staffUsers, services, statuses }) {
    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        phone: '',
        company_name: '',
        status: 'Lead',
        staff_user_id: '',
        services: [],
    });

    const [errors, setErrors] = useState({});

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form data being submitted:', formData);
        
        router.post(route('clients.store'), formData, {
            onError: (errors) => {
                console.log('Form errors:', errors);
                setErrors(errors);
            },
            onSuccess: (response) => {
                console.log('Form submitted successfully:', response);
            }
        });
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        
        // If status changes to Inactive, clear services
        if (name === 'status' && value === 'Inactive') {
            setFormData(prev => ({ ...prev, [name]: value, services: [] }));
        }
    };

    const handleServiceChange = (serviceId) => {
        console.log('Service clicked:', serviceId);
        console.log('Current services before change:', formData.services);
        
        setFormData(prev => {
            const newServices = prev.services.includes(serviceId)
                ? prev.services.filter(id => id !== serviceId)
                : [...prev.services, serviceId];
            
            console.log('New services after change:', newServices);
            
            return {
                ...prev,
                services: newServices
            };
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Add New Client
                    </h2>
                    <Link
                        href={route('clients.index')}
                        className="bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded transition-colors duration-200"
                    >
                        Back to Clients
                    </Link>
                </div>
            }
        >
            <Head title="Add Client" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-lg sm:rounded-lg">
                        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6">
                            <h3 className="text-lg font-semibold text-white flex items-center">
                                <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path>
                                </svg>
                                New Client Information
                            </h3>
                        </div>
                        <div className="p-6">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Client Information */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Full Name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="full_name"
                                            value={formData.full_name}
                                            onChange={handleChange}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2"
                                            placeholder="Enter client's full name"
                                            required
                                        />
                                        {errors.full_name && (
                                            <div className="text-red-500 text-sm mt-1">{errors.full_name}</div>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Email <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2"
                                            placeholder="client@example.com"
                                            required
                                        />
                                        {errors.email && (
                                            <div className="text-red-500 text-sm mt-1">{errors.email}</div>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Phone
                                        </label>
                                        <input
                                            type="text"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2"
                                            placeholder="+1 (555) 123-4567"
                                        />
                                        {errors.phone && (
                                            <div className="text-red-500 text-sm mt-1">{errors.phone}</div>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Company Name
                                        </label>
                                        <input
                                            type="text"
                                            name="company_name"
                                            value={formData.company_name}
                                            onChange={handleChange}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2"
                                            placeholder="Acme Corporation"
                                        />
                                        {errors.company_name && (
                                            <div className="text-red-500 text-sm mt-1">{errors.company_name}</div>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Status <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            name="status"
                                            value={formData.status}
                                            onChange={handleChange}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2"
                                            required
                                        >
                                            {statuses.map((status) => (
                                                <option key={status} value={status}>{status}</option>
                                            ))}
                                        </select>
                                        {errors.status && (
                                            <div className="text-red-500 text-sm mt-1">{errors.status}</div>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Assigned Staff
                                        </label>
                                        <select
                                            name="staff_user_id"
                                            value={formData.staff_user_id}
                                            onChange={handleChange}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2"
                                        >
                                            <option value="">Select Staff Member</option>
                                            {staffUsers.map((user) => (
                                                <option key={user.id} value={user.id}>
                                                    {user.name} - {user.email}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.staff_user_id && (
                                            <div className="text-red-500 text-sm mt-1">{errors.staff_user_id}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Services */}
                                <div className={`border-t pt-6 ${formData.status === 'Inactive' ? 'opacity-50 pointer-events-none' : ''}`}>
                                    <label className="block text-sm font-medium text-gray-700 mb-4">
                                        Assign Services
                                        {formData.status === 'Inactive' && (
                                            <span className="ml-2 text-red-500 text-xs">(Cannot assign services to inactive clients)</span>
                                        )}
                                    </label>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {services.map((service) => (
                                            <label key={service.id} className={`flex items-start p-4 border rounded-lg transition-colors duration-200 ${
                                                formData.status === 'Inactive' 
                                                    ? 'cursor-not-allowed bg-gray-50' 
                                                    : 'hover:bg-gray-50 cursor-pointer'
                                            }`}>
                                                <input
                                                    type="checkbox"
                                                    checked={formData.services.includes(service.id)}
                                                    onChange={() => handleServiceChange(service.id)}
                                                    disabled={formData.status === 'Inactive'}
                                                    className={`rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-500 focus:ring-blue-500 mt-1 ${
                                                        formData.status === 'Inactive' ? 'cursor-not-allowed bg-gray-100' : ''
                                                    }`}
                                                />
                                                <div className={`ml-3 ${formData.status === 'Inactive' ? 'text-gray-400' : ''}`}>
                                                    <div className={`font-medium text-gray-900 ${formData.status === 'Inactive' ? 'text-gray-400' : ''}`}>{service.name}</div>
                                                    <div className={`text-sm text-gray-600 mt-1 ${formData.status === 'Inactive' ? 'text-gray-400' : ''}`}>{service.description}</div>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                    {errors.services && (
                                        <div className="text-red-500 text-sm mt-2">{errors.services}</div>
                                    )}
                                    {formData.status === 'Inactive' && (
                                        <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3 mt-3">
                                            <div className="flex items-center">
                                                <svg className="h-4 w-4 text-yellow-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                                                </svg>
                                                <span className="text-yellow-700 text-sm">Inactive clients cannot have services assigned to them. Change the client status to Active or Lead to enable service assignment.</span>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Form Actions */}
                                <div className="border-t pt-6 flex flex-col sm:flex-row gap-4">
                                    <button
                                        type="submit"
                                        className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105"
                                    >
                                        <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                                        </svg>
                                        Create Client
                                    </button>
                                    <Link
                                        href={route('clients.index')}
                                        className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white font-semibold rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105"
                                    >
                                        <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                        </svg>
                                        Cancel
                                    </Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
