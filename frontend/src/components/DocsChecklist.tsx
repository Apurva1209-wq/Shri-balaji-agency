import { FileText, UserCircle } from 'lucide-react';

export default function DocsChecklist() {
    const landDocs = [
        '7/12 Utara (Recent Extract)',
        '8 A Khate',
        'Site Map / Layout Plan',
        'NOC from shareholders (if applicable)',
    ];

    const personalDocs = [
        'PAN Card',
        'Aadhaar Card',
        'Bank Account Details / Cancelled Cheque',
        'CIBIL Report (Score 700+ required)',
    ];

    return (
        <section className="py-24 bg-gray-50" id="checklist">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Know Your Documents</h2>
                    <p className="text-xl text-gray-600">
                        Keep these documents ready for a smooth subsidy and loan approval process.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Land Docs */}
                    <div className="bg-white rounded-2xl p-8 border-t-4 border-[var(--color-forest-green)] shadow-sm hover:shadow-lg transition-transform hover:-translate-y-1">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-green-50 text-[var(--color-forest-green)] rounded-lg">
                                <FileText className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900">Land Documents</h3>
                        </div>
                        <ul className="space-y-4">
                            {landDocs.map((doc, idx) => (
                                <li key={idx} className="flex items-center text-gray-700 font-medium">
                                    <span className="w-2 h-2 bg-[var(--color-deep-orange)] rounded-full mr-3"></span>
                                    {doc}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Personal Docs */}
                    <div className="bg-white rounded-2xl p-8 border-t-4 border-[var(--color-deep-orange)] shadow-sm hover:shadow-lg transition-transform hover:-translate-y-1">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-orange-50 text-[var(--color-deep-orange)] rounded-lg">
                                <UserCircle className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900">Personal / Firm Docs</h3>
                        </div>
                        <ul className="space-y-4">
                            {personalDocs.map((doc, idx) => (
                                <li key={idx} className="flex items-center text-gray-700 font-medium whitespace-pre-wrap">
                                    <span className="w-2 h-2 bg-[var(--color-forest-green)] rounded-full mr-3"></span>
                                    {doc}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
