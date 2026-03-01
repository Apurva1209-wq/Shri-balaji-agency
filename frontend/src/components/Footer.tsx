import { MapPin, Phone, MessageCircle } from 'lucide-react';

export default function Footer() {
    return (
        <>
            <footer className="bg-gray-900 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

                        <div className="space-y-4">
                            <h4 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-[var(--color-forest-green)] pb-2">
                                Shri Balaji Green House Construction
                            </h4>
                            <p className="text-gray-400 max-w-sm text-lg font-medium leading-relaxed">
                                Specialists in Protected Cultivation. Your trusted partner for modern farming solutions, ensuring 100% security with up to 50% NHB subsidy.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h4 className="text-xl font-bold text-white mb-6">Contact & Locations</h4>
                            <div className="flex items-start gap-3 text-gray-300">
                                <MapPin className="w-6 h-6 text-[var(--color-deep-orange)] flex-shrink-0 mt-1" />
                                <div>
                                    <span className="block font-semibold text-white">Office</span>
                                    Shop No-10, Near Pankaj TVS Showroom, Polan Peth, Jalgaon-425001.
                                </div>
                            </div>
                            <div className="flex items-start gap-3 text-gray-300 mt-4">
                                <MapPin className="w-6 h-6 text-[var(--color-deep-orange)] flex-shrink-0 mt-1" />
                                <div>
                                    <span className="block font-semibold text-white">Factory</span>
                                    Plot No. 117, Prime Industrial Park, Aurangabad Road, Jalgaon.
                                </div>
                            </div>
                            <div className="flex items-center gap-3 text-gray-300 mt-4">
                                <Phone className="w-5 h-5 text-[var(--color-forest-green)] flex-shrink-0" />
                                <span className="font-semibold text-xl">+91 77758 24535</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h4 className="text-xl font-bold text-white mb-6">Quick Links</h4>
                            <ul className="space-y-3">
                                <li><a href="#services" className="text-gray-400 hover:text-[var(--color-forest-green)] transition-colors">Services & Structures</a></li>
                                <li><a href="#checklist" className="text-gray-400 hover:text-[var(--color-forest-green)] transition-colors">Subsidy Documents (NHB)</a></li>
                                <li><a href="#contact" className="text-gray-400 hover:text-[var(--color-forest-green)] transition-colors">Request a Quote</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-500">
                        <p>&copy; {new Date().getFullYear()} Shri Balaji Green House Construction. All rights reserved.</p>
                    </div>
                </div>
            </footer>

            {/* Floating WhatsApp Button */}
            <a
                href="https://wa.me/917775824535"
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#1DA851] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center group"
                aria-label="Chat on WhatsApp"
            >
                <MessageCircle className="w-8 h-8" />
                <span className="absolute right-16 bg-white text-gray-900 text-sm font-bold py-2 px-4 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
                    Chat with us!
                </span>
            </a>
        </>
    );
}
