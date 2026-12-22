import Link from "next/link";
import { BUSINESS } from "@/lib/business";

export function PrivacyPolicyContent() {
    return (
        <div className="container mx-auto px-6 py-12 md:py-20 max-w-4xl">
            <div className="space-y-8">
                {/* Header */}
                <div className="border-b border-white/10 pb-8">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Privacy Policy</h1>
                    <p className="text-zinc-400">Last updated: {BUSINESS.lastUpdated}</p>
                </div>

                {/* Intro */}
                <div className="prose prose-invert max-w-none">
                    <p className="text-lg text-zinc-300 leading-relaxed">
                        At <strong>{BUSINESS.legalName}</strong>, we are committed to protecting the privacy of individuals
                        who visit our website, engage with our engineering services, or use our products including{" "}
                        <Link href="/rentrr" className="text-white underline underline-offset-4 hover:text-zinc-300">
                            {BUSINESS.productName}
                        </Link>
                        . This Privacy Policy explains how we collect, use, store, and protect personal information in
                        accordance with applicable Indian laws, including the Information Technology Act, 2000, the
                        Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data
                        or Information) Rules, 2011, and the Digital Personal Data Protection Act, 2023.
                    </p>
                    <p className="text-lg text-zinc-300 leading-relaxed mt-4">
                        By accessing our website or using {BUSINESS.productName}, you agree to the practices described
                        in this Privacy Policy.
                    </p>
                </div>

                {/* Sections */}
                <div className="space-y-12">
                    {/* Section 1 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">1. Information We Collect</h2>
                        <p className="text-zinc-300 mb-4">
                            The information we collect depends on whether you interact with {BUSINESS.brandName} services
                            or use the {BUSINESS.productName} peer-to-peer rental marketplace.
                        </p>

                        <div className="grid md:grid-cols-2 gap-6 bg-white/5 p-6 rounded-lg border border-white/10">
                            <div>
                                <h3 className="text-lg font-semibold mb-3 text-zinc-100">
                                    {BUSINESS.brandName} Website &amp; Inquiries
                                </h3>
                                <ul className="list-disc list-inside space-y-2 text-zinc-400">
                                    <li>Full name</li>
                                    <li>Email address</li>
                                    <li>Phone number</li>
                                    <li>Company or organization name</li>
                                    <li>Details submitted via contact or project inquiry forms</li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold mb-3 text-zinc-100">
                                    {BUSINESS.productName} Marketplace Accounts
                                </h3>
                                <ul className="list-disc list-inside space-y-2 text-zinc-400">
                                    <li>Account details (full name, email address, phone number)</li>
                                    <li>Listing information and item descriptions</li>
                                    <li>Approximate and confirmed pickup location (see Section 2)</li>
                                    <li>Handover verification photos (4+ per pickup/return) &amp; 4-digit handover codes</li>
                                    <li>Identity verification status/details for high-value items (₹25,000+)</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* Section 2 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">
                            2. Location Privacy on {BUSINESS.productName}
                        </h2>
                        <p className="text-zinc-300 mb-4">
                            Protecting owners&apos; home privacy is a core design principle of {BUSINESS.productName}:
                        </p>
                        <ul className="space-y-3">
                            <li className="flex gap-3">
                                <div className="h-2 w-2 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                                <span className="text-zinc-300">
                                    <strong>Before booking confirmation:</strong> Public listings display only an
                                    approximate area using <strong>400–600m coordinate fuzzing</strong>. Exact street
                                    addresses are never exposed publicly.
                                </span>
                            </li>
                            <li className="flex gap-3">
                                <div className="h-2 w-2 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                                <span className="text-zinc-300">
                                    <strong>After booking confirmation:</strong> Exact pickup location details are shared
                                    solely between the verified renter and owner to coordinate pickup and return.
                                </span>
                            </li>
                        </ul>
                    </section>

                    {/* Section 3 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">
                            3. Handover Photos &amp; Verification Data
                        </h2>
                        <p className="text-zinc-300 leading-relaxed">
                            To protect both renters and owners against unfair damage claims, {BUSINESS.productName}{" "}
                            records timestamped handover logs consisting of a <strong>4-digit pickup/return code</strong>{" "}
                            and <strong>4+ condition photos</strong> at both pickup and return. These photos are used
                            strictly for booking verification, security deposit release, and dispute resolution, and are
                            retained only as long as necessary to fulfill bookings and resolve claims or legal obligations.
                        </p>
                    </section>

                    {/* Section 4 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">
                            4. Payment Processing via Razorpay
                        </h2>
                        <p className="text-zinc-300 leading-relaxed mb-4">
                            All rental payments, platform service fees, refundable security deposits, and refunds on{" "}
                            {BUSINESS.productName} are processed securely through <strong>Razorpay</strong> (Razorpay
                            Software Private Limited).
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-zinc-300 ml-4">
                            <li>
                                {BUSINESS.legalName} does <strong>not</strong> collect or store sensitive payment
                                credentials such as full card numbers, CVVs, net banking passwords, or UPI PINs.
                            </li>
                            <li>
                                We receive transaction metadata (such as payment ID, order ID, payment status, amount,
                                and refund reference) solely for booking confirmation, invoicing, deposit tracking, and
                                reconciliation.
                            </li>
                            <li>
                                Payment data submitted on Razorpay checkout is governed by Razorpay&apos;s security
                                standards (PCI-DSS compliant) and privacy policy.
                            </li>
                        </ul>
                    </section>

                    {/* Section 5 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">5. Purpose of Data Collection</h2>
                        <p className="text-zinc-300 mb-4">
                            We collect and use personal information solely for legitimate business purposes, including:
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-zinc-300 ml-4">
                            <li>Creating and managing {BUSINESS.productName} user accounts and bookings</li>
                            <li>Facilitating pickup/return handovers, ID verification, and dispute resolution</li>
                            <li>Processing payments, security deposits, and refunds via Razorpay</li>
                            <li>Responding to inquiries, support requests, and business discussions</li>
                            <li>Preventing fraud, enforcing our Terms &amp; Conditions, and complying with Indian law</li>
                        </ul>
                    </section>

                    {/* Section 6 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">6. AI Services and Client Data Handling</h2>
                        <p className="text-zinc-300 mb-4">As an AI technology solutions provider:</p>
                        <ul className="space-y-3">
                            <li className="flex gap-3">
                                <div className="h-2 w-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                                <span className="text-zinc-300">
                                    Any data shared with us for client project execution is handled strictly as per
                                    client agreements.
                                </span>
                            </li>
                            <li className="flex gap-3">
                                <div className="h-2 w-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                                <span className="text-zinc-300">
                                    We do not reuse, sell, or train generalized AI models using client data.
                                </span>
                            </li>
                            <li className="flex gap-3">
                                <div className="h-2 w-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                                <span className="text-zinc-300">
                                    Confidentiality and data isolation are maintained throughout service delivery.
                                </span>
                            </li>
                        </ul>
                    </section>

                    {/* Section 7 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">7. Data Sharing and Disclosure</h2>
                        <p className="text-zinc-300 mb-4">
                            We do not sell, rent, or trade personal information. Information may be shared only:
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-zinc-300 ml-4">
                            <li>
                                With the counterparty of a confirmed {BUSINESS.productName} booking (e.g., exact pickup
                                location and contact details strictly for coordinating handover)
                            </li>
                            <li>
                                With trusted infrastructure and payment partners (such as Razorpay and cloud hosting
                                providers) necessary to operate our services
                            </li>
                            <li>When required by law, regulation, court order, or government authority</li>
                            <li>To enforce our Terms &amp; Conditions or protect user safety and rights</li>
                            <li>With your explicit consent</li>
                        </ul>
                    </section>

                    {/* Section 8 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">8. Data Storage, Security &amp; Retention</h2>
                        <p className="text-zinc-300 mb-4">
                            We implement reasonable technical and organizational safeguards to protect personal
                            information against unauthorized access, loss, misuse, alteration, or disclosure.
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                            <div className="bg-white/5 p-3 rounded text-zinc-300 text-center text-sm border border-white/5">
                                Access controls
                            </div>
                            <div className="bg-white/5 p-3 rounded text-zinc-300 text-center text-sm border border-white/5">
                                Encrypted transit
                            </div>
                            <div className="bg-white/5 p-3 rounded text-zinc-300 text-center text-sm border border-white/5">
                                Location fuzzing
                            </div>
                            <div className="bg-white/5 p-3 rounded text-zinc-300 text-center text-sm border border-white/5">
                                Audit logging
                            </div>
                        </div>
                        <p className="text-zinc-400 text-sm">
                            Personal data is retained only as long as necessary to fulfill the purpose for which it was
                            collected, resolve disputes, or comply with legal, tax, and regulatory requirements. Once no
                            longer required, it is securely deleted or anonymized.
                        </p>
                    </section>

                    {/* Section 9 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">9. User Rights</h2>
                        <p className="text-zinc-300 mb-4">You have the right to:</p>
                        <ul className="list-disc list-inside space-y-2 text-zinc-300 ml-4">
                            <li>Request access to the personal information we hold about you</li>
                            <li>Request correction or deletion of your personal data (subject to active bookings or legal obligations)</li>
                            <li>Withdraw consent for non-essential communications</li>
                        </ul>
                        <p className="text-zinc-300 mt-4">
                            Requests can be submitted using the contact details below.
                        </p>
                    </section>

                    {/* Section 10 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">10. Third-Party Links &amp; Updates</h2>
                        <p className="text-zinc-300">
                            Our website may link to external websites (such as payment providers or product links). We
                            are not responsible for the privacy practices of third-party sites. We may update this
                            Privacy Policy periodically; revisions will be posted on this page with an updated date.
                        </p>
                    </section>

                    {/* Section 11 */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">11. Contact Information</h2>
                        <p className="text-zinc-300 mb-4">
                            For any questions, concerns, or privacy requests, please contact:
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
