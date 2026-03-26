import React, { useState, useEffect } from 'react';
import { Head, router, usePage } from '@inertiajs/react';

export default function ImportModal({ show, onClose }) {
    console.log('ImportModal rendered, show:', show);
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
                    
                    // Show detailed results
                    if (data.status === 'Completed') {
                        let message = `Import completed successfully!\n`;
                        message += `${data.imported_count} clients imported\n`;
                        if (data.skipped_count > 0) {
                            message += `${data.skipped_count} rows were skipped\n`;
                        }
                        if (data.errors && data.errors.length > 0) {
                            message += `${data.errors.length} errors occurred`;
                        }
                        alert(message);
                        console.log('Import Success:', {
                            imported: data.imported_count,
                            skipped: data.skipped_count,
                            errors: data.errors?.length || 0
                        });
                    } else {
                        // Failed import
                        let errorMessage = `Import failed!\n`;
                        if (data.errors && data.errors.length > 0) {
                            errorMessage += `Error: ${data.errors[0]}`;
                        }
                        alert(errorMessage);
                        console.error('Import Failed:', data.errors);
                    }
                    
                    // Close modal and refresh page after a delay
                    setTimeout(() => {
                        onClose();
                        router.reload();
                    }, 3000);
                }
            } catch (error) {
                console.error('Error polling import status:', error);
                setPolling(false);
            }
        }, 2000); // Poll every 2 seconds

        return () => clearInterval(interval);
    }, [polling, importStatus]);

    const handleFileChange = (e) => {
        console.log('File change triggered', e.target.files);
        const selectedFile = e.target.files[0];
        console.log('Selected file:', selectedFile);
        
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
                // Show immediate upload success message
                alert('File uploaded successfully! Processing import...');
                console.log('File uploaded, starting import processing');
            },
            onError: (errors) => {
                setErrors(errors);
                setUploading(false);
                // Show upload error message
                alert('Upload failed: ' + (errors.file || 'Unknown error'));
                console.error('Upload Error:', errors);
            },
            onFinish: () => {
                setUploading(false);
            }
        });
    };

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

    if (!show) return null;

    return (
        <>
            <Head title="Import Clients" />
            
            <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
                <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">Import Clients</h3>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600"
                        >
                            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>

                    {uploading && (
                <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center">
                        <svg className="animate-spin h-4 w-4 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span className="text-blue-800 text-sm font-medium">Uploading file to server...</span>
                    </div>
                </div>
            )}

            {/* Import Status Display */}
                    {importStatus && (
                        <div className="mb-4 border rounded-lg p-3">
                            <div className="flex items-center justify-between mb-2">
                                <h4 className="text-sm font-semibold text-gray-900">Import Status</h4>
                                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusBadgeClass(importStatus.status)}`}>
                                    {getStatusIcon(importStatus.status)}
                                    <span className="ml-1">{importStatus.status}</span>
                                </span>
                            </div>
                            <div className="text-xs text-gray-600 space-y-1">
                                <p><strong>File:</strong> {importStatus.filename}</p>
                                <p><strong>Imported:</strong> {importStatus.imported_count} records</p>
                                <p><strong>Skipped:</strong> {importStatus.skipped_count} records</p>
                                {importStatus.errors && importStatus.errors.length > 0 && (
                                    <div className="mt-1">
                                        <p><strong>Errors:</strong></p>
                                        <ul className="list-disc list-inside text-red-600 text-xs mt-1">
                                            {importStatus.errors.slice(0, 3).map((error, index) => (
                                                <li key={index}>{error}</li>
                                            ))}
                                            {importStatus.errors.length > 3 && (
                                                <li className="text-gray-500">... and {importStatus.errors.length - 3} more</li>
                                            )}
                                        </ul>
                                    </div>
                                )}
                            </div>
                            {polling && (
                                <div className="mt-2 text-xs text-blue-600">
                                    <div className="flex items-center">
                                        <svg className="animate-spin h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24">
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
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                        <h4 className="text-sm font-semibold text-blue-900 mb-2">Instructions</h4>
                        <ul className="text-xs text-blue-800 space-y-1">
                            <li>• Upload CSV or Excel file (.csv, .xlsx, .xls)</li>
                            <li>• Required columns: <code className="bg-blue-100 px-1 rounded text-xs">full_name</code>, <code className="bg-blue-100 px-1 rounded text-xs">email</code></li>
                            <li>• Optional: <code className="bg-blue-100 px-1 rounded text-xs">phone</code>, <code className="bg-blue-100 px-1 rounded text-xs">company_name</code></li>
                            <li>• Duplicate emails will be skipped</li>
                        </ul>
                    </div>

                    {/* Sample Download */}
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-4">
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">Sample File</h4>
                        <a
                            href="/test_clients.csv"
                            download="sample_clients.csv"
                            className="inline-flex items-center px-3 py-1 bg-gray-600 hover:bg-gray-700 text-white text-xs font-medium rounded transition-colors duration-200"
                        >
                            <svg className="h-3 w-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                            </svg>
                            Download Sample
                        </a>
                    </div>

                    {/* Upload Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="file" className="block text-xs font-medium text-gray-700 mb-1">
                                Select File <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="file"
                                id="file"
                                name="file"
                                onChange={handleFileChange}
                                accept=".csv,.xlsx,.xls"
                                disabled={uploading || polling}
                                className="block w-full text-sm text-gray-900 border border-gray-300 rounded-md p-2 cursor-pointer disabled:opacity-50"
                            />
                            {file && (
                                <div className="mt-1 text-xs text-gray-600">
                                    Selected: {file.name} ({(file.size / 1024).toFixed(2)} KB)
                                </div>
                            )}
                            {errors.file && (
                                <div className="mt-1 text-xs text-red-600">{errors.file}</div>
                            )}
                        </div>

                        <div className="flex justify-end space-x-2">
                            <button
                                type="button"
                                onClick={onClose}
                                disabled={uploading || polling}
                                className="px-3 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 text-xs font-medium rounded transition-colors duration-200 disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={uploading || polling || !file}
                                className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {uploading ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-1 h-3 w-3 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Uploading...
                                    </>
                                ) : (
                                    <>
                                        <svg className="h-3 w-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                                        </svg>
                                        Import
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
