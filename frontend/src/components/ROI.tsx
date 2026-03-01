export default function ROI() {
    const data = [
        { crop: 'Cucumber / Capsicum', gross: '₹16.80L', expenses: '₹8.80L', net: '₹8.00L' },
        { crop: 'Gerbera', gross: '₹26.25L', expenses: '₹16.80L', net: '₹9.45L' },
        { crop: 'Rose', gross: '₹28.00L', expenses: '₹16.80L', net: '₹11.20L' },
    ];

    return (
        <section className="py-24 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Maha-Model: The 1-Acre ROI</h2>
                    <p className="text-xl text-gray-600">
                        Estimated financial performance for protected cultivation on 1 acre of land.
                    </p>
                </div>

                <div className="overflow-x-auto rounded-xl shadow-lg border border-gray-100">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-[#1B5E20]">
                            <tr>
                                <th scope="col" className="px-6 py-5 text-left text-sm font-bold text-white tracking-wider uppercase">
                                    Crop Type
                                </th>
                                <th scope="col" className="px-6 py-5 text-left text-sm font-bold text-white tracking-wider uppercase">
                                    Gross Income (Est.)
                                </th>
                                <th scope="col" className="px-6 py-5 text-left text-sm font-bold text-white tracking-wider uppercase">
                                    Total Expenses
                                </th>
                                <th scope="col" className="px-6 py-5 text-left text-sm font-bold text-[var(--color-deep-orange)] tracking-wider uppercase">
                                    Net Income (Profit)
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-100">
                            {data.map((row, idx) => (
                                <tr key={idx} className="hover:bg-green-50/50 transition-colors">
                                    <td className="px-6 py-5 whitespace-nowrap text-lg font-semibold text-gray-900">
                                        {row.crop}
                                    </td>
                                    <td className="px-6 py-5 whitespace-nowrap text-lg text-gray-600">
                                        {row.gross}
                                    </td>
                                    <td className="px-6 py-5 whitespace-nowrap text-lg text-gray-600">
                                        {row.expenses}
                                    </td>
                                    <td className="px-6 py-5 whitespace-nowrap text-lg font-bold text-[#1B5E20]">
                                        {row.net}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="text-sm text-center text-gray-500 mt-4 italic">
                    * Figures are approximations based on market conditions, yield, and farm management practices.
                </p>
            </div>
        </section>
    );
}
