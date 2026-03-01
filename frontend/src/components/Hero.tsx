import { ShieldCheck, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
    return (
        <section className="relative bg-white pt-24 pb-32 overflow-hidden border-b border-gray-100">
            <div className="absolute top-0 w-full h-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="text-center lg:text-left">
                        <div className="mb-6">
                            <span className="inline-block px-5 py-2 rounded-lg bg-[var(--color-deep-orange)]/10 text-[var(--color-deep-orange)] text-2xl md:text-3xl font-black uppercase tracking-widest border-2 border-[var(--color-deep-orange)] shadow-md">
                                Shri Balaji Agency
                            </span>
                        </div>

                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-forest-green)]/10 text-[var(--color-forest-green)] font-semibold mb-8 animate-fade-in-up">
                            <ShieldCheck className="w-5 h-5" />
                            <span>National Horticulture Board (NHB) Approved Support</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight lg:leading-[1.1] mb-6">
                            <span className="text-[var(--color-forest-green)]">50% Subsidy,</span> 100% Security. <br />
                            Choose Our Polyhouse!
                        </h1>

                        <p className="mt-4 text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto lg:mx-0 mb-10">
                            <strong>Shri Balaji Green House Construction</strong> - Specialists in Green House Construction, Net House, and End-to-End Solutions from Planning to Maintenance.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                            <a href="#contact" className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-lg text-white bg-[var(--color-deep-orange)] hover:bg-[#CC4800] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform duration-200">
                                Get a Quote
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </a>
                            <a href="#checklist" className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-lg text-[var(--color-forest-green)] bg-white border-2 border-[var(--color-forest-green)] hover:bg-[var(--color-forest-green)]/5 transition-colors">
                                Check Subsidy Eligibility
                            </a>
                        </div>
                    </div>

                    <div className="relative mt-12 lg:mt-0 h-[400px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white">
                        <Image
                            src="/images/polyhouse.png"
                            alt="Shri Balaji High-Tech Polyhouse"
                            fill
                            className="object-cover transition-transform duration-700 hover:scale-105"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
