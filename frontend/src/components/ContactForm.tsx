"use client";

import { useState } from 'react';

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        location: '',
        projectType: 'Polyhouse'
    });
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        try {
            const res = await fetch('http://localhost:5000/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                setStatus('success');
                setFormData({ name: '', phone: '', location: '', projectType: 'Polyhouse' });
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error(error);
            setStatus('error');
        }
    };

    return (
        <section className="py-24 bg-white" id="contact">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Get a Free Quote</h2>
                    <p className="text-xl text-gray-600">
                        Tell us about your project, and our specialists will get back to you with an estimate.
                    </p>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--color-forest-green)] focus:border-transparent outline-none transition-all"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    id="phone"
                                    required
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--color-forest-green)] focus:border-transparent outline-none transition-all"
                                    placeholder="+91 98765 43210"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">Project Location</label>
                            <input
                                type="text"
                                name="location"
                                id="location"
                                required
                                value={formData.location}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--color-forest-green)] focus:border-transparent outline-none transition-all"
                                placeholder="District, State (e.g., Jalgaon, Maharashtra)"
                            />
                        </div>

                        <div>
                            <label htmlFor="projectType" className="block text-sm font-medium text-gray-700 mb-2">Project Type</label>
                            <select
                                name="projectType"
                                id="projectType"
                                value={formData.projectType}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[var(--color-forest-green)] focus:border-transparent outline-none transition-all"
                            >
                                <option value="Polyhouse">Polyhouse (NVPH)</option>
                                <option value="Net House">Net House</option>
                                <option value="Hi-Tech Structure">Hi-Tech Structure</option>
                                <option value="Vegetable Nursery">Vegetable Nursery</option>
                                <option value="Hydroponics">Hydroponics</option>
                                <option value="Vertical Farming">Vertical Farming</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="w-full py-4 px-6 rounded-lg text-white text-lg font-bold bg-[var(--color-forest-green)] hover:bg-[#144718] transition-colors flex justify-center items-center shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {status === 'loading' ? 'Submitting...' : 'Submit Inquiry'}
                        </button>

                        {status === 'success' && (
                            <div className="p-4 bg-green-50 text-green-800 rounded-lg text-center font-medium">
                                Thank you! Your inquiry has been submitted successfully.
                            </div>
                        )}
                        {status === 'error' && (
                            <div className="p-4 bg-red-50 text-red-800 rounded-lg text-center font-medium">
                                Something went wrong. Please try again or contact us via WhatsApp.
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
}
