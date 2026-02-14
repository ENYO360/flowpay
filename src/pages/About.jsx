import Navbar from "../components/home/Navbar";
import Footer from "../components/home/Footer";

export default function About() {
    return (
        <>
            <Navbar />

            {/* ================= HERO SECTION ================= */}
            <section className="relative bg-primary text-white pt-40 pb-32 overflow-hidden">

                {/* Subtle radial glow bottom-left */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_70%,rgba(168,85,247,0.5),transparent_50%)]" />

                {/* Content */}
                <div className="relative z-10 max-w-6xl mx-auto px-6">
                    <h1 className="text-5xl md:text-[93.5px] font-semibold leading-tight max-w-3xl">
                        <span className="bg-gradient-to-b from-[#FFB3A0] to-white bg-clip-text text-transparent">
                            We allow the
                        </span>
                        <br />
                        Transaction<br />
                        flow in your <br />
                        Direction
                    </h1>
                </div>
            </section>

            {/* ================= ABOUT SECTION ================= */}
            <section className="bg-[#FEF4F0] py-24">
                <div className="max-w-6xl mx-auto px-6">

                    {/* Section Title + Line */}
                    <div className="flex items-center gap-6 mb-12">
                        <h2 className="text-accentt md:text-[30px] text-[25px] font-bold">
                            About Us
                        </h2>
                        <div className="flex-1 h-[3px] md:h-[9.3px] bg-accentt rounded-[27px]" />
                    </div>

                    {/* Content */}
                    <div className="max-w-3xl ml-auto text-[#1F3C88] text-lg leading-relaxed space-y-6 md:text-[30px]">
                        <p>
                            FlowPay is an on-chain subscription and installment payment platform built on Avalanche.
                            We help businesses accept recurring payments using AVAX and ERC20 tokens
                            without relying on traditional payment processors.
                        </p>

                        <p>
                            FlowPay is designed for companies that need predictable revenue,
                            global access, and verifiable payments, all powered by blockchain.
                        </p>

                        <h3 className="font-semibold text-[25px] md:text-[30px] text-accentt">
                            Why FlowPay Exists
                        </h3>

                        <p>
                            Recurring payments are the backbone of modern digital businesses,
                            yet most systems rely on centralized intermediaries that introduce
                            high fees, regional limits, and payment failures.
                        </p>

                        <p>
                            FlowPay was built to offer a simple alternative: subscriptions that are transparent,
                            programmable, and verifiable on-chain.
                        </p>

                        <h3 className="font-semibold text-[25px] md:text-[30px]  text-accentt">
                            What FlowPay Does
                        </h3>

                        <p>
                            <ul className="list-decimal pl-6">
                                <li>Enables businesses to create and manage subscription plans on Avalanche</li>
                                <li>Supports both AVAX and ERC20-based recurring payments</li>
                                <li>Verifies subscription status directly on-chain</li>
                                <li>Sends secure webhooks for payment and subscription events</li>
                                <li>Integrates easily into existing Web2 and Web3 products via API</li>
                                <li>Built for Real Businesses. FlowPay is designed for:
                                    <ul className="list-disc pl-6 mt-2">
                                        <li>SaaS platforms</li>
                                        <li>Streaming services</li>
                                        <li>Fintech applications</li>
                                        <li>Developer tools</li>
                                        <li>Web3 products with recurring revenue</li>
                                    </ul>
                                    Whether you are a startup or an established company, FlowPay fits directly into your existing infrastructure.
                                </li>
                            </ul>
                        </p>

                        <h3 className="font-semibold text-[25px] md:text-[30px]  text-accentt">
                            Why Avalanche
                        </h3>

                        <p>
                            Avalanche offers fast finality, low transaction costs, and high throughput — making it ideal for recurring payments
                            at scale. FlowPay leverages Avalanche C-Chain to deliver a smooth payment experience for both businesses and users.
                        </p>

                        <h3 className="font-semibold text-[25px] md:text-[30px]  text-accentt">
                            Our Vision
                        </h3>

                        <p>
                            We believe payments should be:
                            <ul className="list-decimal pl-6">
                                <li>Global</li>
                                <li>Transparent</li>
                                <li>Reliable</li>
                                <li>Easy to integrate</li>
                            </ul>
                        </p>

                        <p>FlowPay’s goal is to become the default on-chain subscription layer for businesses building on Avalanche and beyond.
                            Built with Purpose.
                            FlowPay is built as real infrastructure — not an experiment, not a demo, and not a short-term project. Every part of the
                            system is designed with production use in mind.
                        </p>
                    </div>
                </div>
            </section>

            {/* ================= MISSION SECTION ================= */}
            <section className="bg-[#E9E3DD] pb-24">
                <div className="max-w-6xl mx-auto px-6">

                    {/* Section Title + Line */}
                    <div className="flex items-center gap-6 mb-12">
                        <h2 className="text-orange-500 font-semibold">
                            Mission
                        </h2>
                        <div className="flex-1 h-[3px] md:h-[9.3px] bg-[#FA4A3F] rounded-[27px]" />
                    </div>

                    <div className="max-w-3xl ml-auto text-[#1F3C88] text-xl leading-relaxed">
                        <p>
                            Our mission is to redefine revenue-based financing by leveraging
                            blockchain technology to unlock liquidity, enhance transparency,
                            and foster sustainable growth for funders, merchants, and investors.
                        </p>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
