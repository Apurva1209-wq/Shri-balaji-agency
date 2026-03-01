import { CheckCircle2, ThumbsUp, Wrench, ShieldCheck, TrendingUp } from 'lucide-react';
import Image from 'next/image';

const strengths = [
    "Experience and Expertise in Protected Cultivation",
    "Solutions to every farmer's query",
    "Safe solutions for every season and crop",
    "High Quality Equipment with Guarantee!",
];

const reasonsToChoose = [
    {
        title: "Complete Solution",
        description: "End-to-end planning, installation, and maintenance.",
        icon: Wrench
    },
    {
        title: "Safe & Durable Structures",
        description: "Engineered to withstand harsh weather and protect your investment.",
        icon: ShieldCheck
    },
    {
        title: "Increased Production & Profit",
        description: "Optimize yields through controlled environment agriculture.",
        icon: TrendingUp
    },
    {
        title: "Farmer-Centric Approach",
        description: "Dedicated technology and service tailored to farmers' needs.",
        icon: ThumbsUp
    }
];

export default function Features() {
    return (
        <section className="py-24 bg-green-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Why Choose Us */}
                    <div>
                        <div className="mb-10">
                            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                                Why Choose <strong className="text-[var(--color-deep-orange)]">Shri Balaji Green House Construction</strong>?
                            </h2>
                            <p className="text-xl text-[var(--color-forest-green)] font-semibold">
                                "Your land, our technology, together let's increase your income!"
                            </p>
                        </div>

                        <div className="space-y-8">
                            {reasonsToChoose.map((reason, idx) => (
                                <div key={idx} className="flex gap-4 group">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-[var(--color-deep-orange)] group-hover:scale-110 group-hover:bg-[var(--color-deep-orange)] group-hover:text-white transition-all duration-300">
                                        <reason.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-1">{reason.title}</h3>
                                        <p className="text-gray-600">{reason.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Our Strength */}
                    <div className="bg-white rounded-3xl p-10 shadow-xl border border-gray-100 relative overflow-hidden">
                        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-[var(--color-forest-green)] opacity-5 rounded-full blur-2xl"></div>
                        <h3 className="text-3xl font-bold text-gray-900 mb-8 border-b-2 border-gray-100 pb-4">Our Core Strengths</h3>

                        <ul className="space-y-6">
                            {strengths.map((strength, idx) => (
                                <li key={idx} className="flex items-start text-lg text-gray-700 font-medium">
                                    <CheckCircle2 className="w-7 h-7 text-[var(--color-forest-green)] mr-4 flex-shrink-0" />
                                    <span>{strength}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-10 p-6 bg-[var(--color-forest-green)] rounded-xl text-white text-center shadow-lg transform hover:-translate-y-1 transition-transform relative z-10">
                            <div className="text-3xl font-extrabold mb-2 text-yellow-300">50% Subsidy</div>
                            <p className="text-green-50 relative z-10 font-medium">We handle the paperwork and ensure you get maximum NHB benefits!</p>
                        </div>

                        {/* Farmer Mascot */}
                        <div className="absolute -bottom-4 -right-4 w-64 h-64 opacity-25 pointer-events-none z-0">
                            <Image
                                src="/images/farmer.png"
                                alt="Happy Indian Farmer mascot"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
