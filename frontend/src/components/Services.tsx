import { Tent, Sprout, ClipboardCheck, HandCoins, HardHat, Warehouse, Droplets, HeartHandshake, LineChart, Wrench, SunMedium, Zap, Home } from 'lucide-react';

const structures = [
    {
        title: 'Open Ventilated (NVPH) & Hi-Tech Poly House',
        description: 'Controlled farming all year round with naturally ventilated and advanced climate-control structures.',
        icon: Warehouse
    },
    {
        title: 'Shade Net House',
        description: 'Reliable protection from pests, extreme weather, and direct sunlight for delicate crops.',
        icon: Tent
    },
    {
        title: 'Vegetable Nursery',
        description: 'High-quality seedling propagation setups designed for maximum germination and growth rates.',
        icon: Sprout
    },
    {
        title: 'Hydroponics & Vertical Farming',
        description: 'Soil-less cultivation setups and vertical farming infrastructure for maximum space efficiency.',
        icon: HardHat
    },
    {
        title: 'Irrigation & Tubewell Solutions',
        description: 'Complete high-tech irrigation setups including tubewells for consistent water supply.',
        icon: Droplets
    },
    {
        title: 'Bedding & Plantation',
        description: 'Expert land preparation, raised bedding, and scientific plantation for optimal yield.',
        icon: SunMedium
    }
];

const uneelProducts = [
    {
        title: 'Uneel Pump Sets',
        description: 'High-efficiency, durable water pumps designed specifically for robust agricultural irrigation and borewell applications.',
        icon: Zap
    },
    {
        title: 'Uneel Home Atta Chakki',
        description: 'Premium quality domestic flour mills for fresh, hygienic, and finely ground flour right at home.',
        icon: Home
    },
    {
        title: 'Micro Irrigation Wholesale',
        description: 'Access to high-quality micro-irrigation equipment at wholesale distribution prices.',
        icon: Droplets
    }
];

const supports = [
    {
        title: 'Project Installation',
        description: 'End-to-end site survey and professional installation by specialized engineers.',
        icon: Wrench
    },
    {
        title: 'Subsidy Assistance',
        description: 'Dedicated guidance to secure up to 50% National Horticulture Board (NHB) subsidies.',
        icon: HandCoins
    },
    {
        title: 'Bank Loan Assistance',
        description: 'Seamless documentation and processing support for agricultural bank loans.',
        icon: ClipboardCheck
    },
    {
        title: 'Agronomy Support',
        description: 'Expert ongoing agricultural advice to ensure healthy crops and maximum productivity.',
        icon: HeartHandshake
    },
    {
        title: 'Marketing Assistance',
        description: 'Help with connecting to markets to ensure your produce gets the best prices.',
        icon: LineChart
    }
];

export default function Services() {
    return (
        <section className="py-24 bg-white" id="services">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Structures  */}
                <div className="mb-24">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 flex items-center justify-center gap-3">
                            <Sprout className="w-10 h-10 text-[var(--color-forest-green)]" />
                            Greenhouse Structures
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            State-of-the-art agricultural structures and equipment for protected cultivation.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {structures.map((service, idx) => (
                            <div key={idx} className="bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                                <div className="w-14 h-14 rounded-xl bg-[var(--color-forest-green)]/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[var(--color-forest-green)] transition-all duration-300">
                                    <service.icon className="w-7 h-7 text-[var(--color-forest-green)] group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Authorized Wholesale Products */}
                <div className="mb-24 bg-green-50 rounded-3xl p-10 lg:p-14 shadow-sm border border-green-100">
                    <div className="text-center mb-12">
                        <div className="inline-flex px-4 py-2 rounded-full bg-green-100 text-[var(--color-forest-green)] font-bold text-sm uppercase tracking-wider mb-4">
                            Authorized Distributors
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Premium Equipment & Products
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            We are proud wholesale distributors of industry-leading agricultural and domestic machines.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {uneelProducts.map((product, idx) => (
                            <div key={idx} className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-green-50 flex flex-col items-center text-center group">
                                <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-6 pt-1 shadow-inner group-hover:bg-[var(--color-forest-green)] group-hover:text-white transition-colors duration-300">
                                    <product.icon className="w-10 h-10 text-[var(--color-forest-green)] group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">{product.title}</h3>
                                <p className="text-gray-600 leading-relaxed font-medium">
                                    {product.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Services & Support */}
                <div>
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 flex justify-center items-center gap-3">
                            <HeartHandshake className="w-12 h-12 text-[var(--color-deep-orange)]" />
                            Our Services & Support
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            From planning to marketing, we provide complete end-to-end solutions for farmers.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {supports.map((service, idx) => (
                            <div key={idx} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-orange-100 group relative overflow-hidden">
                                <div className="w-14 h-14 rounded-xl bg-[var(--color-deep-orange)]/10 flex items-center justify-center mb-6 z-10 relative group-hover:bg-[var(--color-deep-orange)] transition-colors duration-300">
                                    <service.icon className="w-7 h-7 text-[var(--color-deep-orange)] group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3 z-10 relative">{service.title}</h3>
                                <p className="text-gray-600 leading-relaxed z-10 relative">
                                    {service.description}
                                </p>
                                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-bl-full -z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"></div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
