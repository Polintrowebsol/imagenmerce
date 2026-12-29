
    <footer id="contact" className="relative min-h-screen overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute inset-0 grid grid-cols-3 opacity-25 md:grid-cols-6">
        {images.map((x) => (
          <img
            key={x}
            src={x}
            alt=""
            loading="lazy"
            width={512}
            height={768}
            className="size-full object-cover"
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-primary/80" />

      <div className="page-shell relative flex min-h-screen flex-col justify-between gap-10 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <img
            src="/imagenmerce-logo.png"
            alt="Imagenmerce"
            className="h-8 w-auto brightness-0 invert"
          />
          <span className="eyebrow">E-commerce Visual Conversion Studio</span>
        </div>

        <div className="max-w-6xl">
          <p className="eyebrow text-accent">Amazon • Shopify • DTC</p>

          <h2 className="display-title mt-6 break-words text-[3.25rem] sm:text-8xl lg:text-[6.35rem]">
            Your Product Is Already There. Let's Present It Better.
          </h2>

          <p className="mt-7 max-w-2xl text-sm leading-7 text-primary-foreground/75">
            Imagenmerce is an India-based ecommerce visual production studio serving ecommerce brands internationally.
          </p>

          <p className="mt-3 max-w-lg text-sm leading-7 text-primary-foreground/75">
            Send your reference. Our studio will plan, refine and quality-check your visual set against the brief.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              variant="inverse"
              onClick={() => openFreeAudit("final_cta")}
            >
              Get a Free Product Image Audit
            </Button>

            <Button
              variant="outline"
              onClick={openProjectForm}
              className="border-primary-foreground/35 text-primary-foreground hover:border-primary-foreground hover:bg-primary-foreground/10"
            >
              Start a Studio Project
            </Button>
          </div>
        </div>

        <div className="grid gap-6 border-t border-primary-foreground/20 pt-6 text-sm sm:grid-cols-2">
          <div>
            <p className="font-semibold">Imagenmerce</p>
            <p className="mt-2 text-primary-foreground/70">
              E-commerce Visual Conversion Studio
            </p>
            <p className="mt-1 text-primary-foreground/70">
              Amazon • Shopify • DTC
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:items-end">
            <a
              className="underline underline-offset-4"
              href="mailto:imagenmerce@gmail.com"
            >
              imagenmerce@gmail.com
            </a>

            <a href="tel:+917011836415">
              +91 70118 36415
            </a>

            <address className="not-italic leading-6 sm:text-right">
              48, Pocket 4, Sector 21, Rohini
              <br />
              New Delhi 110086, India
            </address>

            <a href="/privacy" className="hover:underline">
              Privacy Policy
            </a>

            <a href="/terms" className="hover:underline">
              Terms of Service
            </a>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-5">
          <p className="eyebrow text-primary-foreground/60">
            Accepted Payment Methods
          </p>

          <div
            className="mt-4 flex flex-wrap items-center gap-2"
            aria-label="Accepted payment methods"
          >
            {[
              "PayPal",
              "VISA",
              "Mastercard",
              "UPI",
              "PhonePe",
              "Google Pay",
              "Paytm",
              "BHIM UPI",
              "RuPay",
              "QR Code",
            ].map((method) => (
              <span
                key={method}
                className="rounded border border-primary-foreground/25 bg-primary-foreground/10 px-3 py-2 text-xs font-semibold tracking-wide text-primary-foreground"
              >
                {method}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-primary-foreground/20 pt-5 text-[10px] uppercase text-primary-foreground/55">
          <span>© 2026 Imagenmerce · India</span>

          <nav
            className="flex flex-wrap gap-4"
            aria-label="Footer navigation"
          >
            <a href="/services">Services</a>
            <a href="/portfolio">Portfolio</a>
            <a href="/pricing">Pricing</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
            <a href="#top">Back to top ↑</a>
          </nav>
        </div>
      </div>
    </footer>
