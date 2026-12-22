import type { Metadata } from "next";
import Link from "next/link";
import {
    Camera,
    CheckCircle2,
    CreditCard,
    KeyRound,
    MapPin,
    RotateCcw,
    ShieldCheck,
} from "lucide-react";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
    title: "Rentrr | Peer-to-Peer Rental Marketplace by ATIMIS",
    description:
        "Rentrr is an ATIMIS product connecting verified neighbors to rent everyday gear and high-value equipment safely with Razorpay payments, location fuzzing, and photo-verified handovers.",
};

export default function RentrrPage() {
    const samplePricing = [
        {
            category: "Everyday Tools & DIY Gear",
            examples: "Cordless drills, ladders, pressure washers, socket sets",
            dailyRate: "₹100 – ₹500 / day",
            serviceFee: "5%",
            deposit: "None (items < ₹25,000)",
        },
        {
            category: "Camping & Outdoor Equipment",
            examples: "Tents, trekking packs, stoves, sleeping bags, coolers",
            dailyRate: "₹250 – ₹1,200 / day",
            serviceFee: "5%",
            deposit: "None (items < ₹25,000)",
        },
        {
            category: "Audio, Projectors & Event Gear",
            examples: "Portable speakers, wireless mics, LED lights, projectors",
            dailyRate: "₹500 – ₹2,500 / day",
            serviceFee: "5%",
            deposit: "Refundable if value ≥ ₹25,000",
        },
        {
            category: "Cameras, Lenses & High-Value Electronics",
            examples: "Mirrorless cameras, prime lenses, gimbals, drones, laptops",
            dailyRate: "₹1,000 – ₹5,000 / day",
            serviceFee: "5%",
            deposit: "ID verification + refundable deposit (₹25,000+)",
        },
    ];

    const bookingFlow = [
        {
            step: "01",
            title: "Browse with Location Privacy",
            description:
                "Discover gear nearby without exposing owners' home addresses. Public listings use 400–600m coordinate fuzzing until a booking is confirmed.",
            icon: MapPin,
        },
        {
            step: "02",
            title: "Book & Pay via Razorpay",
            description:
                "Pay the daily rental rate plus a transparent 5% renter platform service fee in INR via Razorpay. High-value items (₹25,000+) include ID verification and a refundable security deposit.",
            icon: CreditCard,
        },
        {
            step: "03",
            title: "Verified Pickup Handover",
            description:
                "Once confirmed, exact pickup details unlock. Both parties confirm pickup using a 4-digit handover code and capture 4+ timestamped condition photos.",
            icon: KeyRound,
        },
        {
            step: "04",
            title: "Verified Return & Auto Deposit Release",
            description:
                "At return, log another 4-digit return code and 4+ condition photos. If no dispute is raised, security deposits on items ≥ ₹25,000 are automatically refunded within 5–7 business days.",
            icon: RotateCcw,
        },
    ];

    return (
        <div className="min-h-screen bg-black text-white pb-24">
            {/* Hero */}
            <section className="pt-32 pb-16 px-6 border-b border-white/10 relative overflow-hidden">
                <div className="absolute top-[145] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center select-none pointer-events-none">
                    <h1 className="text-[18vw] md:text-[18vw] font-black text-white/5 tracking-tighter leading-none">
                        RENTRR
                    </h1>
                </div>

                <div className="container mx-auto max-w-5xl relative z-10 space-y-6">
                    <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono tracking-wider uppercase px-3 py-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                            Early Access
                        </span>
                        <span className="text-xs font-mono tracking-wider uppercase text-zinc-400">
                            A product by {BUSINESS.legalName}
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Rentrr</h1>
                    <p className="text-xl md:text-2xl text-zinc-300 max-w-3xl font-light leading-relaxed">
                        Peer-to-Peer Neighborhood Rental Marketplace for Everyday Gear &amp; High-Value Equipment.
                    </p>
                    <p className="text-zinc-400 max-w-3xl leading-relaxed">
                        Rentrr is developed and legally operated by <strong className="text-white">{BUSINESS.legalName}</strong>.
                        Instead of buying expensive cameras, lenses, power tools, camping gear, or electronics for
                        occasional use, Rentrr lets verified neighbors rent safely with location fuzzing, photo-logged
                        handovers, and Razorpay-powered payments and refunds.
                    </p>

                    <div className="flex flex-wrap gap-3 pt-2">
                        <Link
                            href="/contact"
                            className="inline-flex items-center justify-center px-6 py-3 bg-white text-black font-semibold text-sm rounded-full hover:bg-zinc-200 transition-colors"
                        >
                            Request Early Access / Support
                        </Link>
                        <Link
                            href="/refund-policy"
                            className="inline-flex items-center justify-center px-6 py-3 border border-white/20 text-white font-medium text-sm rounded-full hover:border-white/40 hover:bg-white/5 transition-colors"
                        >
                            Refund &amp; Cancellation Policy
                        </Link>
                    </div>
                </div>
            </section>

            {/* Key Safeguards / Metrics */}
            <section className="container mx-auto max-w-5xl px-6 py-16 border-b border-white/10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="border-l-2 border-white/20 pl-5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">Service Fee</p>
                        <p className="text-3xl md:text-4xl font-mono font-light text-white">5%</p>
                        <p className="text-sm text-zinc-500 mt-1">transparent renter fee</p>
                    </div>
                    <div className="border-l-2 border-white/20 pl-5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">Location Privacy</p>
                        <p className="text-3xl md:text-4xl font-mono font-light text-white">400–600m</p>
                        <p className="text-sm text-zinc-500 mt-1">fuzzing until confirmed</p>
                    </div>
                    <div className="border-l-2 border-emerald-400/50 pl-5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">Handover Proof</p>
                        <p className="text-3xl md:text-4xl font-mono font-light text-emerald-400">4+ Photos</p>
                        <p className="text-sm text-zinc-500 mt-1">+ 4-digit handover codes</p>
                    </div>
                    <div className="border-l-2 border-white/20 pl-5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">Cancellation</p>
                        <p className="text-3xl md:text-4xl font-mono font-light text-white">24h</p>
                        <p className="text-sm text-zinc-500 mt-1">full refund ≥24h notice</p>
                    </div>
                </div>
            </section>

            {/* Sample Pricing in INR */}
            <section className="container mx-auto max-w-5xl px-6 py-20 border-b border-white/10 space-y-8">
                <div className="space-y-3">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Transparent Pricing (INR)</h2>
                    <p className="text-zinc-400 max-w-2xl leading-relaxed">
                        Exact rental rates are set by item owners. Below is sample pricing across common categories.
                        All bookings include a flat <strong className="text-white">5% platform service fee</strong>{" "}
                        charged to the renter, and items valued at <strong className="text-white">₹25,000+</strong>{" "}
                        require ID verification plus a refundable security deposit.
                    </p>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-white/10">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-white/5 text-zinc-300 border-b border-white/10">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Category</th>
                                <th className="px-6 py-4 font-semibold">Sample Gear</th>
                                <th className="px-6 py-4 font-semibold">Daily Rate (INR)</th>
                                <th className="px-6 py-4 font-semibold">Platform Fee</th>
                                <th className="px-6 py-4 font-semibold">Security Deposit</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10 text-zinc-400">
                            {samplePricing.map((row) => (
                                <tr key={row.category} className="hover:bg-white/[0.02] transition-colors">
                                    <td className="px-6 py-5 text-white font-medium">{row.category}</td>
                                    <td className="px-6 py-5">{row.examples}</td>
                                    <td className="px-6 py-5 font-mono text-emerald-400 whitespace-nowrap">
                                        {row.dailyRate}
                                    </td>
                                    <td className="px-6 py-5 font-mono text-white">{row.serviceFee}</td>
                                    <td className="px-6 py-5">{row.deposit}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Worked Example */}
                <div className="bg-zinc-900/30 border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-1">
                        <p className="text-xs font-mono uppercase tracking-widest text-zinc-500">Example Breakdown</p>
                        <h3 className="text-lg font-semibold text-white">2-day rental of a ₹1,000/day camera kit (item value ≥ ₹25,000)</h3>
                        <p className="text-sm text-zinc-400">
                            Rental fee ₹2,000 + 5% platform service fee ₹100 + refundable security deposit (returned
                            automatically after clean return handover, no dispute).
                        </p>
                    </div>
                    <div className="font-mono text-sm space-y-1 shrink-0 md:text-right">
                        <p className="text-zinc-300">Rental: <span className="text-white">₹2,000</span></p>
                        <p className="text-zinc-300">Service fee (5%): <span className="text-white">₹100</span></p>
                        <p className="text-emerald-400">Deposit: Refundable via Razorpay</p>
                    </div>
                </div>
            </section>

            {/* Booking & Handover Flow */}
            <section className="container mx-auto max-w-5xl px-6 py-20 border-b border-white/10 space-y-10">
                <div className="space-y-3">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Booking &amp; Handover Flow</h2>
                    <p className="text-zinc-400 max-w-2xl">
                        Every step is designed to protect privacy, verify item condition, and make payments and deposit
                        refunds effortless.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {bookingFlow.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.step}
                                className="bg-zinc-900/20 border border-white/10 rounded-2xl p-8 space-y-4 hover:border-white/20 transition-colors"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                                        <Icon className="w-5 h-5 text-white" />
                                    </div>
                                    <span className="font-mono text-xs text-zinc-500 tracking-widest">STEP {item.step}</span>
                                </div>
                                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                                <p className="text-zinc-400 leading-relaxed">{item.description}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Trust, Safety & Payments */}
            <section className="container mx-auto max-w-5xl px-6 py-20 border-b border-white/10">
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="space-y-3">
                        <ShieldCheck className="w-6 h-6 text-emerald-400" />
                        <h3 className="text-lg font-bold text-white">Secure Payments via Razorpay</h3>
                        <p className="text-sm text-zinc-400 leading-relaxed">
                            All rentals, platform fees, deposits, and refunds are processed via Razorpay. No messy cash
                            exchanges or unverified transfers.
                        </p>
                    </div>
                    <div className="space-y-3">
                        <Camera className="w-6 h-6 text-blue-400" />
                        <h3 className="text-lg font-bold text-white">Condition Evidence</h3>
                        <p className="text-sm text-zinc-400 leading-relaxed">
                            4+ photos and a 4-digit code at both pickup and return create an unambiguous record to
                            resolve any damage dispute fairly.
                        </p>
                    </div>
                    <div className="space-y-3">
                        <CheckCircle2 className="w-6 h-6 text-zinc-200" />
                        <h3 className="text-lg font-bold text-white">Fair Cancellation Rules</h3>
                        <p className="text-sm text-zinc-400 leading-relaxed">
                            Full refund if the owner rejects/cancels or the renter cancels ≥24h before pickup; 100%
                            deposit + 50% rental fee if cancelled &lt;24h before pickup.
                        </p>
                    </div>
                </div>
            </section>

            {/* Compliance & Policy Links */}
            <section className="container mx-auto max-w-5xl px-6 pt-16">
                <div className="bg-zinc-900/20 border border-white/10 rounded-2xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2">
                        <h2 className="text-2xl font-bold text-white">Policies &amp; Business Identity</h2>
                        <p className="text-sm text-zinc-400">
                            {BUSINESS.productName} is owned and operated by {BUSINESS.legalName} ({BUSINESS.registeredAddress}).
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="/terms"
                            className="px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-full border border-white/20 text-zinc-300 hover:text-white hover:border-white/50 transition-colors"
                        >
                            Terms &amp; Conditions
                        </Link>
                        <Link
                            href="/privacy"
                            className="px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-full border border-white/20 text-zinc-300 hover:text-white hover:border-white/50 transition-colors"
                        >
                            Privacy Policy
                        </Link>
                        <Link
                            href="/refund-policy"
                            className="px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-full border border-white/20 text-zinc-300 hover:text-white hover:border-white/50 transition-colors"
                        >
                            Refund Policy
                        </Link>
                        <Link
                            href="/contact"
                            className="px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-full border border-white/20 text-zinc-300 hover:text-white hover:border-white/50 transition-colors"
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
