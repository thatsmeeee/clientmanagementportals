import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Edit({ client, staffUsers, services, statuses }) {
    const [formData, setFormData] = useState({
        full_name: client.full_name,
        email: client.email,
        phone: client.phone || '',
        company_name: client.company_name || '',
        status: client.status,
        staff_user_id: client.staff_user_id || '',
        services: client.services?.map(s => s.id) || [],
    });

    const [errors, setErrors] = useState({});

    const handleSubmit = (e) => {
        e.preventDefault();
        router.put(route('clients.update', client.id), formData, {
            onError: (errors) => setErrors(errors),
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
        setFormData(prev => ({
            ...prev,
            services: prev.services.includes(serviceId)
                ? prev.services.filter(id => id !== serviceId)
                : [...prev.services, serviceId]
        }));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Edit Client
                    </h2>
                    <Link
                        href={route('clients.index')}
                        className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
                    >
                        Back to Clients
                    </Link>
                </div>
            }
        >
            <Head title={`Edit Client - ${client.full_name}`} />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Client Information */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            name="full_name"
                                            value={formData.full_name}
                                            onChange={handleChange}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                            required
                                        />
                                        {errors.full_name && (
                                            <div className="text-red-500 text-sm mt-1">{errors.full_name}</div>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                            required
                                        />
                                        {errors.email && (
                                            <div className="text-red-500 text-sm mt-1">{errors.email}</div>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">
                                            Phone
                                        </label>
                                        <input
                                            type="text"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                        />
                                        {errors.phone && (
                                            <div className="text-red-500 text-sm mt-1">{errors.phone}</div>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">
                                            Company Name
                                        </label>
                                        <input
                                            type="text"
                                            name="company_name"
                                            value={formData.company_name}
                                            onChange={handleChange}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                        />
                                        {errors.company_name && (
                                            <div className="text-red-500 text-sm mt-1">{errors.company_name}</div>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">
                                            Status
                                        </label>
                                        <select
                                            name="status"
                                            value={formData.status}
                                            onChange={handleChange}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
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
                                        <label className="block text-sm font-medium text-gray-700">
                                            Assigned Staff
                                        </label>
                                        <select
                                            name="staff_user_id"
                                            value={formData.staff_user_id}
                                            onChange={handleChange}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                        >
                                            <option value="">Select Staff</option>
                                            {staffUsers.map((user) => (
                                                <option key={user.id} value={user.id}>{user.name}</option>
                                            ))}
                                        </select>
                                        {errors.staff_user_id && (
                                            <div className="text-red-500 text-sm mt-1">{errors.staff_user_id}</div>
                                        )}
                                    </div>
                                </div>

                                {/* Services */}
                                <div className={formData.status === 'Inactive' ? 'opacity-50 pointer-events-none' : ''}>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Assign Services
                                        {formData.status === 'Inactive' && (
                                            <span className="ml-2 text-red-500 text-xs">(Cannot assign services to inactive clients)</span>
                                        )}
                                    </label>
                                    <div className="space-y-2">
                                        {services.map((service) => (
                                            <label key={service.id} className="flex items-center">
                                                <input
                                                    type="checkbox"
                                                    checked={formData.services.includes(service.id)}
                                                    onChange={() => handleServiceChange(service.id)}
                                                    disabled={formData.status === 'Inactive'}
                                                    className={`rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-500 focus:ring-blue-500 ${
                                                        formData.status === 'Inactive' ? 'cursor-not-allowed bg-gray-100' : ''
                                                    }`}
                                                />
                                                <span className={`ml-2 ${formData.status === 'Inactive' ? 'text-gray-400' : ''}`}>
                                                    <span className={`font-medium ${formData.status === 'Inactive' ? 'text-gray-400' : ''}`}>{service.name}</span>
                                                    <span className={`text-gray-500 text-sm ml-2 ${formData.status === 'Inactive' ? 'text-gray-400' : ''}`}>{service.description}</span>
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                    {errors.services && (
                                        <div className="text-red-500 text-sm mt-1">{errors.services}</div>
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

                                {/* Actions */}
                                <div className="flex space-x-3">
                                    <button
                                        type="submit"
                                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                                    >
                                        Update Client
                                    </button>
                                    <Link
                                        href={route('clients.index')}
                                        className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
                                    >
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
