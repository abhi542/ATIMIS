import type { Metadata } from "next";
import { PrivacyPolicyContent } from "@/components/legal/PrivacyPolicyContent";

export const metadata: Metadata = {
    title: "Privacy Policy | ATIMIS & Rentrr",
    description:
        "Privacy Policy for ATIMIS and Rentrr — detailing account data, location fuzzing, handover photos, and Razorpay payment processing.",
};

export default function PrivacyPolicyPage() {
    return <PrivacyPolicyContent />;
}
