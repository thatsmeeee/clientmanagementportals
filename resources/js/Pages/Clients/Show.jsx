import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Show({ client }) {
    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Client Details
                    </h2>
                    <Link
                        href={route('clients.index')}
                        className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded transition-colors duration-200"
                    >
                        Back to Clients
                    </Link>
                </div>
            }
        >
            <Head title={`Client - ${client.full_name}`} />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {/* Client Header Card */}
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg shadow-lg p-6 mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="bg-white rounded-full p-4">
                                    <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                    </svg>
                                </div>
                                <div>
                                    <h1 className="text-2xl font-bold text-white">{client.full_name}</h1>
                                    <p className="text-blue-100">{client.email}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                                    client.status === 'Active' ? 'bg-green-100 text-green-800' :
                                    client.status === 'Inactive' ? 'bg-red-100 text-red-800' :
                                    'bg-yellow-100 text-yellow-800'
                                }`}>
                                    {client.status}
                                </span>
                                {client.company_name && (
                                    <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm">
                                        {client.company_name}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Client Information Card */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                                <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4">
                                    <h3 className="text-lg font-semibold text-white flex items-center">
                                        <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                        Client Information
                                    </h3>
                                </div>
                                <div className="p-6 space-y-4">
                                    <div className="border-l-4 border-blue-500 pl-4">
                                        <div className="text-sm text-gray-500">Full Name</div>
                                        <div className="font-medium text-gray-900">{client.full_name}</div>
                                    </div>
                                    <div className="border-l-4 border-green-500 pl-4">
                                        <div className="text-sm text-gray-500">Email</div>
                                        <div className="font-medium text-gray-900">{client.email}</div>
                                    </div>
                                    <div className="border-l-4 border-yellow-500 pl-4">
                                        <div className="text-sm text-gray-500">Phone</div>
                                        <div className="font-medium text-gray-900">{client.phone || 'Not provided'}</div>
                                    </div>
                                    <div className="border-l-4 border-purple-500 pl-4">
                                        <div className="text-sm text-gray-500">Company</div>
                                        <div className="font-medium text-gray-900">{client.company_name || 'Not provided'}</div>
                                    </div>
                                    <div className="border-l-4 border-pink-500 pl-4">
                                        <div className="text-sm text-gray-500">Status</div>
                                        <div className="mt-1">
                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                client.status === 'Active' ? 'bg-green-100 text-green-800' :
                                                client.status === 'Inactive' ? 'bg-red-100 text-red-800' :
                                                'bg-yellow-100 text-yellow-800'
                                            }`}>
                                                {client.status}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="border-l-4 border-indigo-500 pl-4">
                                        <div className="text-sm text-gray-500">Assigned Staff</div>
                                        <div className="font-medium text-gray-900">
                                            {client.staff?.name || 'Not assigned'}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Services Card */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                                <div className="bg-gradient-to-r from-green-500 to-teal-500 p-4">
                                    <h3 className="text-lg font-semibold text-white flex items-center">
                                        <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                                        </svg>
                                        Assigned Services
                                    </h3>
                                </div>
                                <div className="p-6">
                                    {client.services && client.services.length > 0 ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {client.services.map((service) => (
                                                <div key={service.id} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow duration-200">
                                                    <div className="flex justify-between items-start mb-3">
                                                        <div className="flex-1">
                                                            <h4 className="font-semibold text-gray-900 text-lg">{service.name}</h4>
                                                            <p className="text-gray-600 text-sm mt-1">{service.description}</p>
                                                        </div>
                                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                            service.pivot?.status === 'Completed' ? 'bg-green-100 text-green-800 border border-green-200' :
                                                            service.pivot?.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' :
                                                            'bg-gray-100 text-gray-800 border border-gray-200'
                                                        }`}>
                                                            {service.pivot?.status || 'Pending'}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center text-sm text-gray-500">
                                                        <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                                        </svg>
                                                        Service Status
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-12">
                                            <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                                                <svg className="h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
                                                </svg>
                                            </div>
                                            <h3 className="text-lg font-medium text-gray-900 mb-2">No Services Assigned</h3>
                                            <p className="text-gray-500 mb-4">This client doesn't have any services assigned yet.</p>
                                            {client.status === 'Inactive' ? (
                                                <div className="space-y-3">
                                                    <span className="inline-flex items-center px-4 py-2 bg-gray-400 text-gray-200 font-medium rounded-lg cursor-not-allowed">
                                                        <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                                                        </svg>
                                                        Cannot Assign Services (Inactive Client)
                                                    </span>
                                                    <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3">
                                                        <div className="flex items-center justify-center">
                                                            <svg className="h-4 w-4 text-yellow-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                                                            </svg>
                                                            <span className="text-yellow-700 text-sm">Inactive clients cannot have services assigned to them. Change the client status to Active or Lead to enable service assignment.</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ) : (
                                                <Link
                                                    href={route('clients.edit', client.id)}
                                                    className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
                                                >
                                                    <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                                                    </svg>
                                                    Assign Services
                                                </Link>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                        <Link
                            href={route('clients.edit', client.id)}
                            className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105"
                        >
                            <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                            </svg>
                            Edit Client
                        </Link>
                        <Link
                            href={route('clients.index')}
                            className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white font-semibold rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105"
                        >
                            <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                            </svg>
                            Back to List
                        </Link>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
