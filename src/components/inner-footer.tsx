
import { openFreeAudit } from "@/components/audit-form";
import { Button } from "@/components/ui/button";

export function InnerFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="page-shell grid gap-8 py-12 sm:grid-cols-2">
        <div>
          <img
            src="/imagenmerce-logo.png"
            alt="Imagenmerce"
            className="h-8 w-auto brightness-0 invert"
          />

          <p className="mt-5 max-w-md text-sm leading-7 text-primary-foreground/75">
            Imagenmerce is an India-based ecommerce visual production studio
            serving ecommerce brands internationally.
          </p>

          <p className="mt-2 text-xs text-primary-foreground/75">
            E-commerce Visual Conversion Studio · Amazon • Shopify • DTC
          </p>

          {/* Payment Options */}
          <div className="mt-5">
            <p className="mb-2 text-xs font-semibold text-primary-foreground/80">
              International Payments
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-white px-3 py-1.5 text-sm font-bold text-[#003087]">
                PayPal
              </span>
              <span className="rounded bg-white px-3 py-1.5 text-sm font-bold italic text-[#1A1F71]">
                VISA
              </span>
              <span className="rounded bg-white px-3 py-1.5 text-sm font-bold text-[#EB001B]">
                Mastercard
              </span>
            </div>

            <p className="mb-2 mt-4 text-xs font-semibold text-primary-foreground/80">
              India Payments
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-white px-3 py-1.5 text-sm font-bold text-[#5F259F]">
                UPI
              </span>
              <span className="rounded bg-white px-3 py-1.5 text-sm font-bold text-[#5F259F]">
                PhonePe
              </span>
              <span className="rounded bg-white px-3 py-1.5 text-sm font-bold text-[#4285F4]">
                Google Pay
              </span>
              <span className="rounded bg-white px-3 py-1.5 text-sm font-bold text-[#00B9F1]">
                Paytm
              </span>
              <span className="rounded bg-white px-3 py-1.5 text-sm font-bold text-[#007B5E]">
                BHIM UPI
              </span>
              <span className="rounded bg-white px-3 py-1.5 text-sm font-bold text-[#263B80]">
                RuPay
              </span>
              <span className="rounded bg-white px-3 py-1.5 text-sm font-bold text-gray-700">
                QR Code
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start gap-3 sm:items-end">
          <a className="underline" href="mailto:imagenmerce@gmail.com">
            imagenmerce@gmail.com
          </a>
          <a href="tel:+917011836415">+91 70118 36415</a>

          <address className="max-w-xs not-italic leading-6 sm:text-right">
            48, Pocket 4, Sector 21, Rohini
            <br />
            New Delhi 110086, India
          </address>

          <Button
            variant="inverse"
            onClick={() => openFreeAudit("inner_footer")}
          >
            Get a Free Product Image Audit
          </Button>
        </div>
      </div>

      <div className="page-shell flex flex-wrap gap-5 border-t border-primary-foreground/20 py-5 text-xs">
        <a href="/">Home</a>
        <a href="/services">Services</a>
        <a href="/portfolio">Portfolio</a>
        <a href="/pricing">Pricing</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
        <a href="/privacy">Privacy Policy</a>
        <a href="/terms">Terms of Service</a>
      </div>
    </footer>
  );
}
