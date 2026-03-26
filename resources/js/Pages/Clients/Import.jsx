import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';

export default function Import() {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [errors, setErrors] = useState({});
    const [importStatus, setImportStatus] = useState(null);
    const [polling, setPolling] = useState(false);
    
    const { props } = usePage();
    const importQueued = props.flash?.import_queued;

    // Poll for import status if we have a queued import
    useEffect(() => {
        if (importQueued && !polling) {
            setPolling(true);
            setImportStatus({
                id: importQueued.import_id,
                filename: importQueued.filename,
                status: 'Queued',
                imported_count: 0,
                skipped_count: 0,
                errors: []
            });
        }
    }, [importQueued]);

    // Polling effect
    useEffect(() => {
        if (!polling || !importStatus) return;

        const interval = setInterval(async () => {
            try {
                const response = await fetch(`/imports/${importStatus.id}/status`);
                const data = await response.json();
                
                setImportStatus(data);

                // Stop polling if import is completed or failed
                if (data.status === 'Completed' || data.status === 'Failed') {
                    setPolling(false);
                    // Refresh the page data after a short delay
                    setTimeout(() => {
                        router.reload();
                    }, 2000);
                }
            } catch (error) {
                console.error('Error polling import status:', error);
                setPolling(false);
            }
        }, 2000); // Poll every 2 seconds

        return () => clearInterval(interval);
    }, [polling, importStatus]);

    const getStatusBadgeClass = (status) => {
        switch (status) {
            case 'Queued':
                return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'Processing':
                return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'Completed':
                return 'bg-green-100 text-green-800 border-green-200';
            case 'Failed':
                return 'bg-red-100 text-red-800 border-red-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Queued':
                return (
                    <svg className="animate-pulse h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                );
            case 'Processing':
                return (
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                );
            case 'Completed':
                return (
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-6m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                );
            case 'Failed':
                return (
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                );
            default:
                return null;
        }
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        
        if (selectedFile) {
            // Check file type
            const allowedTypes = ['text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
            if (!allowedTypes.includes(selectedFile.type) && !selectedFile.name.match(/\.(csv|xlsx|xls)$/i)) {
                setErrors({ file: 'Please select a CSV or Excel file (.csv, .xlsx, .xls)' });
                setFile(null);
                return;
            }

            // Check file size (10MB max)
            if (selectedFile.size > 10 * 1024 * 1024) {
                setErrors({ file: 'File size must be less than 10MB' });
                setFile(null);
                return;
            }

            setFile(selectedFile);
            setErrors({});
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!file) {
            setErrors({ file: 'Please select a file to import' });
            return;
        }

        const formData = new FormData();
        formData.append('file', file);

        setUploading(true);
        setErrors({});

        router.post(route('clients.import.store'), formData, {
            onSuccess: () => {
                setUploading(false);
                setFile(null);
            },
            onError: (errors) => {
                setErrors(errors);
                setUploading(false);
            },
            onFinish: () => {
                setUploading(false);
            }
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Import Clients
                    </h2>
                    <Link
                        href={route('clients.index')}
                        className="inline-flex items-center px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-md transition-colors duration-200"
                    >
                        <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                        </svg>
                        Back to Clients
                    </Link>
                </div>
            }
        >
            <Head title="Import Clients" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            {/* Import Status Display */}
                            {importStatus && (
                                <div className="mb-6 border rounded-lg p-4">
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="text-lg font-semibold text-gray-900">Import Status</h3>
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusBadgeClass(importStatus.status)}`}>
                                            {getStatusIcon(importStatus.status)}
                                            <span className="ml-2">{importStatus.status}</span>
                                        </span>
                                    </div>
                                    <div className="text-sm text-gray-600 space-y-1">
                                        <p><strong>File:</strong> {importStatus.filename}</p>
                                        <p><strong>Imported:</strong> {importStatus.imported_count} records</p>
                                        <p><strong>Skipped:</strong> {importStatus.skipped_count} records</p>
                                        {importStatus.errors && importStatus.errors.length > 0 && (
                                            <div className="mt-2">
                                                <p><strong>Errors:</strong></p>
                                                <ul className="list-disc list-inside text-red-600 text-xs mt-1">
                                                    {importStatus.errors.slice(0, 5).map((error, index) => (
                                                        <li key={index}>{error}</li>
                                                    ))}
                                                    {importStatus.errors.length > 5 && (
                                                        <li className="text-gray-500">... and {importStatus.errors.length - 5} more</li>
                                                    )}
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                    {polling && (
                                        <div className="mt-3 text-sm text-blue-600">
                                            <div className="flex items-center">
                                                <svg className="animate-spin h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Processing...
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Instructions */}
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                                <h3 className="text-lg font-semibold text-blue-900 mb-2">Import Instructions</h3>
                                <ul className="text-sm text-blue-800 space-y-1">
                                    <li>• Upload a CSV or Excel file (.csv, .xlsx, .xls)</li>
                                    <li>• File must include columns: <code className="bg-blue-100 px-1 rounded">full_name</code>, <code className="bg-blue-100 px-1 rounded">email</code></li>
                                    <li>• Optional columns: <code className="bg-blue-100 px-1 rounded">phone</code>, <code className="bg-blue-100 px-1 rounded">company_name</code></li>
                                    <li>• Duplicate emails will be skipped automatically</li>
                                    <li>• Imports are processed in the background - you can navigate away safely</li>
                                </ul>
                            </div>

                            {/* Sample Download */}
                            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">Sample File</h3>
                                <p className="text-sm text-gray-600 mb-3">
                                    Download a sample CSV file to see the expected format:
                                </p>
                                <a
                                    href="/test_clients.csv"
                                    download="sample_clients.csv"
                                    className="inline-flex items-center px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white text-sm font-medium rounded-md transition-colors duration-200"
                                >
                                    <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                                    </svg>
                                    Download Sample CSV
                                </a>
                            </div>

                            {/* Upload Form */}
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="file" className="block text-sm font-medium text-gray-700 mb-2">
                                        Select File <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="file"
                                            id="file"
                                            name="file"
                                            onChange={handleFileChange}
                                            accept=".csv,.xlsx,.xls"
                                            disabled={uploading || polling}
                                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer disabled:opacity-50"
                                        />
                                        {file && (
                                            <div className="mt-2 text-sm text-gray-600">
                                                Selected: {file.name} ({(file.size / 1024).toFixed(2)} KB)
                                            </div>
                                        )}
                                    </div>
                                    {errors.file && (
                                        <div className="mt-2 text-sm text-red-600">{errors.file}</div>
                                    )}
                                </div>

                                <div className="flex justify-end space-x-4">
                                    <Link
                                        href={route('clients.index')}
                                        className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium rounded-md transition-colors duration-200"
                                    >
                                        Cancel
                                    </Link>
                                    <button
                                        type="submit"
                                        disabled={uploading || polling || !file}
                                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {uploading ? (
                                            <>
                                                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Importing...
                                            </>
                                        ) : (
                                            <>
                                                <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                                                </svg>
                                                Import Clients
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
