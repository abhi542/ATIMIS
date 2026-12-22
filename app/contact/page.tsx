import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
    title: "Contact Us | ATIMIS & Rentrr",
    description:
        "Contact ATIMIS for engineering projects or Rentrr customer support, bookings, cancellations, and refunds.",
};

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-black text-white pb-24 pt-32">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="grid md:grid-cols-2 gap-16 items-start">

                    {/* Left Column: Business Identity & Contact Details */}
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                            Start a Conversation.
                        </h1>
                        <p className="text-xl text-zinc-400 mb-10 leading-relaxed">
                            Tell us about your project, or reach out for support with{" "}
                            <Link href="/rentrr" className="text-white underline underline-offset-4 hover:text-zinc-300">
                                {BUSINESS.productName}
                            </Link>{" "}
                            bookings, refunds, and inquiries.
                        </p>

                        <div className="space-y-6 text-zinc-400 text-sm border-t border-white/10 pt-8">
                            <div>
                                <strong className="text-white block mb-1 uppercase tracking-wider text-xs font-mono">
                                    Legal Business Name
                                </strong>
                                <p className="text-base text-zinc-200">{BUSINESS.legalName}</p>
                            </div>

                            <div>
                                <strong className="text-white block mb-1 uppercase tracking-wider text-xs font-mono">
                                    Registered Address
                                </strong>
                                <p className="text-base text-zinc-200">{BUSINESS.registeredAddress}</p>
                            </div>

                            <div>
                                <strong className="text-white block mb-1 uppercase tracking-wider text-xs font-mono">
                                    Support Email
                                </strong>
                                <a
                                    href={`mailto:${BUSINESS.supportEmail}`}
                                    className="text-base text-blue-400 hover:text-blue-300 transition-colors"
                                >
                                    {BUSINESS.supportEmail}
                                </a>
                            </div>

                            {BUSINESS.supportPhone && (
                                <div>
                                    <strong className="text-white block mb-1 uppercase tracking-wider text-xs font-mono">
                                        Phone Number
                                    </strong>
                                    <a
                                        href={`tel:${BUSINESS.supportPhone.replace(/\s+/g, "")}`}
                                        className="text-base text-blue-400 hover:text-blue-300 transition-colors"
                                    >
                                        {BUSINESS.supportPhone}
                                    </a>
                                </div>
                            )}

                            <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4 text-xs">
                                <Link href="/terms" className="hover:text-white transition-colors">
                                    Terms &amp; Conditions
                                </Link>
                                <Link href="/privacy" className="hover:text-white transition-colors">
                                    Privacy Policy
                                </Link>
                                <Link href="/refund-policy" className="hover:text-white transition-colors">
                                    Refund &amp; Cancellation Policy
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Form */}
                    <div className="bg-zinc-900/20 border border-white/5 p-8 rounded-2xl">
                        <ContactForm />
                    </div>

                </div>
            </div>
        </div>
    );
}
