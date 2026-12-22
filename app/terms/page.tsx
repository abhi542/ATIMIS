import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
    title: "Terms & Conditions | ATIMIS & Rentrr",
    description:
        "Terms and Conditions governing the use of ATIMIS websites, services, and the Rentrr peer-to-peer rental marketplace.",
};

export default function TermsPage() {
    return (
        <div className="container mx-auto px-6 py-12 md:py-20 max-w-4xl">
            <div className="space-y-8">
                {/* Header */}
                <div className="border-b border-white/10 pb-8">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Terms &amp; Conditions</h1>
                    <p className="text-zinc-400">Last updated: {BUSINESS.lastUpdated}</p>
                </div>

                {/* Intro */}
                <div className="prose prose-invert max-w-none">
                    <p className="text-lg text-zinc-300 leading-relaxed">
                        These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your access to and use of the website{" "}
                        <strong>{BUSINESS.website}</strong>, engineering services, and the{" "}
                        <Link href="/rentrr" className="text-white underline underline-offset-4 hover:text-zinc-300">
                            {BUSINESS.productName}
                        </Link>{" "}
                        peer-to-peer neighborhood rental marketplace, all owned and operated by{" "}
                        <strong>{BUSINESS.legalName}</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;),
                        based in {BUSINESS.registeredAddress}.
                    </p>
                    <p className="text-lg text-zinc-300 leading-relaxed mt-4">
                        By accessing our website, creating an account, listing an item, or completing a booking on{" "}
                        {BUSINESS.productName}, you agree to be bound by these Terms, our{" "}
                        <Link href="/privacy" className="text-white underline underline-offset-4 hover:text-zinc-300">
                            Privacy Policy
                        </Link>
                        , and our{" "}
                        <Link href="/refund-policy" className="text-white underline underline-offset-4 hover:text-zinc-300">
                            Refund &amp; Cancellation Policy
                        </Link>
                        .
                    </p>
                </div>

                <div className="space-y-12">
                    {/* Section 1 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">1. Legal Entity &amp; Platform Role</h2>
                        <p className="text-zinc-300 leading-relaxed">
                            <strong>{BUSINESS.productName}</strong> is a product developed and legally operated by{" "}
                            <strong>{BUSINESS.legalName}</strong>. {BUSINESS.productName} acts as a technology platform
                            connecting verified neighbors (&ldquo;Owners&rdquo;) who list everyday gear and high-value
                            equipment with individuals (&ldquo;Renters&rdquo;) who wish to rent such items for short
                            durations. Unless explicitly stated otherwise, {BUSINESS.legalName} does not own, inspect,
                            or manufacture the items listed by users on the marketplace.
                        </p>
                    </section>

                    {/* Section 2 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">2. Eligibility &amp; User Accounts</h2>
                        <ul className="list-disc list-inside space-y-2 text-zinc-300 ml-4">
                            <li>You must be at least 18 years old and legally capable of entering binding contracts under Indian law.</li>
                            <li>You agree to provide accurate, complete, and current account details (name, email, phone number).</li>
                            <li>
                                For high-value items valued at <strong>₹25,000 or more</strong>, Renters must complete
                                identity verification and pay a refundable security deposit before booking confirmation.
                            </li>
                            <li>You are responsible for maintaining the confidentiality of your account credentials and handover codes.</li>
                        </ul>
                    </section>

                    {/* Section 3 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">3. User Responsibilities</h2>
                        <div className="grid md:grid-cols-2 gap-6 bg-white/5 p-6 rounded-lg border border-white/10">
                            <div>
                                <h3 className="text-lg font-semibold mb-3 text-zinc-100">Owners (Lenders)</h3>
                                <ul className="list-disc list-inside space-y-2 text-zinc-400">
                                    <li>List only items you legally own or are authorized to rent out.</li>
                                    <li>Provide truthful descriptions, accurate condition notes, and fair INR pricing.</li>
                                    <li>Ensure listed gear is safe, functional, and clean at handover.</li>
                                    <li>Verify the Renter&apos;s 4-digit pickup code and capture 4+ condition photos at pickup and return.</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold mb-3 text-zinc-100">Renters (Borrowers)</h3>
                                <ul className="list-disc list-inside space-y-2 text-zinc-400">
                                    <li>Use rented items carefully and solely for their intended, lawful purpose.</li>
                                    <li>Do not sub-rent, lend, modify, or dismantle any rented item.</li>
                                    <li>Return the item on or before the agreed return time in the same condition received.</li>
                                    <li>Complete handover verification with the 4-digit code and 4+ condition photos at pickup and return.</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* Section 4 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">4. Rental Period, Pricing &amp; Payments</h2>
                        <ul className="list-disc list-inside space-y-2 text-zinc-300 ml-4">
                            <li>All prices on {BUSINESS.productName} are listed in Indian Rupees (INR).</li>
                            <li>
                                Each booking displays the daily rental rate (typically ₹100–₹5,000/day depending on item
                                category), the rental duration, a transparent <strong>5% platform service fee</strong>{" "}
                                paid by the Renter, and any applicable refundable security deposit (required for items
                                valued at ₹25,000+).
                            </li>
                            <li>
                                Payments, deposits, and refunds are processed securely via <strong>Razorpay</strong>.
                                Off-platform cash transactions are prohibited and void platform verification protections.
                            </li>
                            <li>
                                The rental period begins upon verified pickup handover and ends upon verified return
                                handover. Late returns may incur additional daily rental charges.
                            </li>
                        </ul>
                    </section>

                    {/* Section 5 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">5. Cancellations &amp; Refunds</h2>
                        <p className="text-zinc-300 leading-relaxed">
                            All cancellations, security deposit releases, and refund timelines (5–7 business days to the
                            original payment method) are governed by our{" "}
                            <Link
                                href="/refund-policy"
                                className="text-white underline underline-offset-4 hover:text-zinc-300"
                            >
                                Refund &amp; Cancellation Policy
                            </Link>
                            .
                        </p>
                    </section>

                    {/* Section 6 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">6. Damage, Loss &amp; Dispute Handling</h2>
                        <p className="text-zinc-300 mb-4">
                            {BUSINESS.productName} uses 4-digit handover codes and timestamped condition photos (4+ at
                            pickup and 4+ at return) to establish objective evidence of item condition.
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-zinc-300 ml-4">
                            <li>
                                If an item is returned damaged, missing components, or significantly altered compared to
                                pickup photos, the Owner may raise a dispute before confirming clean return handover.
                            </li>
                            <li>
                                When a dispute is raised, any associated security deposit is temporarily placed on hold
                                while {BUSINESS.legalName} reviews the handover logs, photos, and repair estimates from
                                both parties.
                            </li>
                            <li>
                                For verified damage or loss beyond normal wear and tear, the Renter is responsible for
                                reasonable repair or replacement costs, which may be deducted from the security deposit.
                            </li>
                            <li>
                                If no dispute is raised at return handover, security deposits on items ≥ ₹25,000 are
                                automatically refunded to the original payment method.
                            </li>
                        </ul>
                    </section>

                    {/* Section 7 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">7. Prohibited Items &amp; Conduct</h2>
                        <p className="text-zinc-300 leading-relaxed">
                            Users may not list or rent illegal items, weapons, hazardous materials, counterfeit goods,
                            stolen property, prescription drugs, or any item prohibited under Indian law. Harassment,
                            fraud, bypassing platform payments, or sharing false verification information may result in
                            immediate account suspension or permanent termination.
                        </p>
                    </section>

                    {/* Section 8 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">8. Limitation of Liability</h2>
                        <p className="text-zinc-300 leading-relaxed">
                            To the maximum extent permitted by applicable Indian law, {BUSINESS.legalName} shall not be
                            liable for any indirect, incidental, special, or consequential damages arising from your use
                            of the website, engineering services, or {BUSINESS.productName}, including disputes between
                            users, personal injury, or loss of property outside verified platform protections. Our total
                            aggregate liability for any claim arising out of a specific booking shall not exceed the
                            platform service fee collected by {BUSINESS.legalName} for that booking.
                        </p>
                    </section>

                    {/* Section 9 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">9. Governing Law &amp; Dispute Resolution</h2>
                        <p className="text-zinc-300 leading-relaxed">
                            These Terms are governed by and construed in accordance with the laws of <strong>India</strong>.
                            Any disputes arising under or in connection with these Terms or your use of{" "}
                            {BUSINESS.productName} shall be subject to the exclusive jurisdiction of the competent courts
                            in <strong>{BUSINESS.jurisdiction}</strong>.
                        </p>
                    </section>

                    {/* Section 10 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">10. Changes to Terms &amp; Contact</h2>
                        <p className="text-zinc-300 mb-4">
                            We may update these Terms from time to time. Continued use of our services after updates
                            constitutes acceptance of the revised Terms. For questions or legal notices, contact:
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
        </div>
    );
}
