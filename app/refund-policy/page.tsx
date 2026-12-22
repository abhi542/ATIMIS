import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
    title: "Refund & Cancellation Policy | ATIMIS & Rentrr",
    description:
        "Clear refund, cancellation, and security deposit release rules for Rentrr bookings operated by ATIMIS.",
};

export default function RefundPolicyPage() {
    const policyRows = [
        {
            scenario: "Owner rejects a booking request or cancels a confirmed booking",
            rentalFee: "100% Refunded",
            securityDeposit: "100% Refunded",
            timeline: "5–7 business days",
        },
        {
            scenario: "Renter cancels at least 24 hours before scheduled pickup",
            rentalFee: "100% Refunded",
            securityDeposit: "100% Refunded",
            timeline: "5–7 business days",
        },
        {
            scenario: "Renter cancels less than 24 hours before scheduled pickup",
            rentalFee: "50% Refunded",
            securityDeposit: "100% Refunded",
            timeline: "5–7 business days",
        },
        {
            scenario: "Successful return handover (items ≥ ₹25,000, no dispute)",
            rentalFee: "Completed (paid)",
            securityDeposit: "100% Auto-Refunded",
            timeline: "5–7 business days",
        },
    ];

    return (
        <div className="container mx-auto px-6 py-12 md:py-20 max-w-4xl">
            <div className="space-y-8">
                {/* Header */}
                <div className="border-b border-white/10 pb-8">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                        Refund &amp; Cancellation Policy
                    </h1>
                    <p className="text-zinc-400">
                        Applies to bookings on{" "}
                        <Link href="/rentrr" className="text-white underline underline-offset-4 hover:text-zinc-300">
                            {BUSINESS.productName}
                        </Link>
                        , operated by <strong>{BUSINESS.legalName}</strong> · Last updated: {BUSINESS.lastUpdated}
                    </p>
                </div>

                {/* Highlights */}
                <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 mb-3" />
                        <h3 className="font-semibold text-white mb-1">24h Free Cancellation</h3>
                        <p className="text-sm text-zinc-400">
                            Full refund when cancelling at least 24 hours before pickup.
                        </p>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                        <ShieldCheck className="w-5 h-5 text-blue-400 mb-3" />
                        <h3 className="font-semibold text-white mb-1">Auto Deposit Release</h3>
                        <p className="text-sm text-zinc-400">
                            Security deposits (₹25,000+ items) auto-refund after clean return.
                        </p>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                        <Clock className="w-5 h-5 text-zinc-300 mb-3" />
                        <h3 className="font-semibold text-white mb-1">5–7 Business Days</h3>
                        <p className="text-sm text-zinc-400">
                            Refunds return directly to the original payment method via Razorpay.
                        </p>
                    </div>
                </div>

                {/* Exact Policy Rules */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-white">1. Cancellation &amp; Refund Rules</h2>
                    <ul className="space-y-4 bg-white/5 p-6 rounded-xl border border-white/10">
                        <li className="flex gap-3">
                            <span className="h-2 w-2 rounded-full bg-emerald-400 mt-2.5 flex-shrink-0" />
                            <span className="text-zinc-200 leading-relaxed">
                                <strong>Owner rejection or cancellation:</strong> Full refund if the owner rejects a
                                request or cancels a confirmed booking.
                            </span>
                        </li>
                        <li className="flex gap-3">
                            <span className="h-2 w-2 rounded-full bg-emerald-400 mt-2.5 flex-shrink-0" />
                            <span className="text-zinc-200 leading-relaxed">
                                <strong>Renter cancellation (≥ 24 hours before pickup):</strong> Full refund if the
                                renter cancels at least 24 hours before pickup.
                            </span>
                        </li>
                        <li className="flex gap-3">
                            <span className="h-2 w-2 rounded-full bg-amber-400 mt-2.5 flex-shrink-0" />
                            <span className="text-zinc-200 leading-relaxed">
                                <strong>Renter cancellation (&lt; 24 hours before pickup):</strong> Refund of{" "}
                                <strong>100% security deposit + 50% of rental fee</strong> if the renter cancels less
                                than 24 hours before pickup.
                            </span>
                        </li>
                        <li className="flex gap-3">
                            <span className="h-2 w-2 rounded-full bg-blue-400 mt-2.5 flex-shrink-0" />
                            <span className="text-zinc-200 leading-relaxed">
                                <strong>Security deposit refunds:</strong> Security deposits on items valued at{" "}
                                <strong>₹25,000+</strong> are automatically refunded upon successful return handover
                                without dispute.
                            </span>
                        </li>
                        <li className="flex gap-3">
                            <span className="h-2 w-2 rounded-full bg-zinc-400 mt-2.5 flex-shrink-0" />
                            <span className="text-zinc-200 leading-relaxed">
                                <strong>Refund timeline:</strong> Refunds are processed back to the original payment
                                method within <strong>5–7 business days</strong>.
                            </span>
                        </li>
                    </ul>
                </section>

                {/* Summary Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-white">2. Quick Reference Summary</h2>
                    <div className="overflow-x-auto rounded-xl border border-white/10">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-white/5 text-zinc-300 border-b border-white/10">
                                <tr>
                                    <th className="px-5 py-4 font-semibold">Scenario</th>
                                    <th className="px-5 py-4 font-semibold">Rental Fee</th>
                                    <th className="px-5 py-4 font-semibold">Security Deposit</th>
                                    <th className="px-5 py-4 font-semibold">Processing Time</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10 text-zinc-400">
                                {policyRows.map((row) => (
                                    <tr key={row.scenario} className="hover:bg-white/[0.02] transition-colors">
                                        <td className="px-5 py-4 text-zinc-200">{row.scenario}</td>
                                        <td className="px-5 py-4">{row.rentalFee}</td>
                                        <td className="px-5 py-4 text-emerald-400 font-medium">
                                            {row.securityDeposit}
                                        </td>
                                        <td className="px-5 py-4 whitespace-nowrap">{row.timeline}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Disputes */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-white">3. Disputes &amp; Deposit Holds</h2>
                    <p className="text-zinc-300 leading-relaxed">
                        If an owner reports verified damage, missing accessories, or loss during return handover, the
                        security deposit refund is temporarily paused while {BUSINESS.legalName} reviews the 4-digit
                        handover logs and timestamped pickup/return condition photos (4+ photos per handover). Any
                        unused portion of the security deposit after resolving an approved claim is refunded to the
                        original payment method within <strong>5–7 business days</strong> of resolution.
                    </p>
                </section>

                {/* Refund Method & Failures */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-white">4. Refund Processing &amp; Contact</h2>
                    <p className="text-zinc-300 leading-relaxed">
                        All refunds are initiated electronically through <strong>Razorpay</strong> directly back to the
                        source payment method used during checkout (UPI, debit/credit card, or net banking). Actual
                        credit timing depends on your issuing bank or payment provider and typically reflects within{" "}
                        <strong>5–7 business days</strong>.
                    </p>
                    <p className="text-zinc-300 leading-relaxed">
                        If you have not received a refund after 7 business days, or need help with a cancellation or
                        dispute, please contact our support team with your booking ID:
                    </p>
                    <div className="bg-white/5 p-6 rounded-lg border border-white/10 space-y-3">
                        <p className="text-xl font-bold text-white">{BUSINESS.legalName}</p>
                        <p className="text-zinc-300">
                            <span className="text-zinc-500 w-24 inline-block">Email:</span>
                            <a
                                href={`mailto:${BUSINESS.supportEmail}`}
                                className="text-blue-400 hover:text-blue-300 transition-colors"
                            >
                                {BUSINESS.supportEmail}
                            </a>
                        </p>
                        {BUSINESS.supportPhone && (
                            <p className="text-zinc-300">
                                <span className="text-zinc-500 w-24 inline-block">Phone:</span>
                                <a
                                    href={`tel:${BUSINESS.supportPhone.replace(/\s+/g, "")}`}
                                    className="text-blue-400 hover:text-blue-300 transition-colors"
                                >
                                    {BUSINESS.supportPhone}
                                </a>
                            </p>
                        )}
                        <p className="text-zinc-300">
                            <span className="text-zinc-500 w-24 inline-block">Address:</span>
                            {BUSINESS.registeredAddress}
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
}
