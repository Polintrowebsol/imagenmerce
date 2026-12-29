
import { useState } from "react";
import {
  planEmailUrl,
  planWhatsAppUrl,
  pricingPlans,
} from "@/components/pricing-data";

const customImageTypeOptions = [
  { value: "Hero / White Background", price: "Base rate" },
  { value: "Multiple Angles", price: "Base rate" },
  { value: "Close-up / Detail", price: "Base rate" },
  { value: "Lifestyle", price: "+$2 / image" },
  { value: "Feature / Benefit", price: "+$2 / image" },
  { value: "Dimensions / Measurements", price: "+$3 / image" },
] as const;

export function Pricing() {
  const [selectedCustomImageTypes, setSelectedCustomImageTypes] =
    useState<string[]>([]);

  const [imagesPerSku, setImagesPerSku] = useState("");
  const [totalSkus, setTotalSkus] = useState("");

  const totalImages =
    imagesPerSku !== "" && totalSkus !== ""
      ? Number(imagesPerSku) * Number(totalSkus)
      : 0;

  const customOrderDetails = {
    imagesPerSku,
    totalSkus,
    totalImages,
  };

  return (
    <section id="pricing" className="section-pad bg-secondary">
      <div className="page-shell">
        <div className="border-t pt-5 text-center">
          <p className="eyebrow text-signal">Pricing / plans</p>

          <h2 className="display-title mt-5 text-[2.5rem] sm:text-6xl">
            Choose Your Image Set
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-muted-foreground">
            Choose the plan that fits your products. Send the plan details to
            our team to discuss your project.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {pricingPlans.map((plan) => (
            <article
              key={plan.name}
              className="flex min-w-0 flex-col border border-border bg-background p-6 sm:p-7"
            >
              <p className="eyebrow text-signal">{plan.name}</p>

              <p className="mt-4 text-sm font-medium">{plan.tagline}</p>

              <h3 className="display-title mt-5 text-3xl">
                {plan.price}
              </h3>

              <div className="mt-7 space-y-3 border-t pt-5 text-sm leading-6">
                <p>
                  <strong>Products:</strong> {plan.products}
                </p>

                <p>
                  <strong>Purpose:</strong> {plan.purpose}
                </p>

                <p>
                  <strong>Images:</strong> {plan.images}
                </p>

                {plan.name === "Custom" ? (
                  <div className="space-y-3">
                    <div>
                      <p>
                        <strong>Image Types:</strong>
                      </p>

                      <p className="text-xs text-muted-foreground">
                        Select multiple image types for each SKU.
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm">
                        {customImageTypeOptions.map((option, index) => (
                          <label
                            key={option.value}
                            htmlFor={`custom-image-${index}`}
                            className="inline-flex cursor-pointer items-center gap-1.5"
                          >
                            <input
                              id={`custom-image-${index}`}
                              type="checkbox"
                              checked={selectedCustomImageTypes.includes(
                                option.value
                              )}
                              onChange={(event) => {
                                setSelectedCustomImageTypes((current) =>
                                  event.target.checked
                                    ? [...current, option.value]
                                    : current.filter(
                                        (item) => item !== option.value
                                      )
                                );
                              }}
                              className="h-3.5 w-3.5 shrink-0 cursor-pointer accent-current"
                            />

                            <span>{option.value}</span>

                            <span className="text-xs text-muted-foreground">
                              ({option.price})
                            </span>

                            {index !== customImageTypeOptions.length - 1 && (
                              <span className="text-muted-foreground">,</span>
                            )}
                          </label>
                        ))}
                      </div>

                      <p className="mt-1 text-xs text-muted-foreground">
                        {selectedCustomImageTypes.length} image types selected
                      </p>
                    </div>

                    {/* SKU Quantity Calculator */}
                    <div className="space-y-3 border-t pt-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="min-w-0">
                          <label
                            htmlFor="images-per-sku"
                            className="mb-1 block text-xs font-medium"
                          >
                            Images per SKU
                          </label>

                          <input
                            id="images-per-sku"
                            type="number"
                            min="1"
                            step="1"
                            inputMode="numeric"
                            placeholder="e.g. 6"
                            value={imagesPerSku}
                            onChange={(event) =>
                              setImagesPerSku(event.target.value)
                            }
                            className="h-10 w-full min-w-0 rounded-md border border-border bg-background px-3 text-sm outline-none focus:border-foreground"
                          />
                        </div>

                        <div className="min-w-0">
                          <label
                            htmlFor="total-skus"
                            className="mb-1 block text-xs font-medium"
                          >
                            Total SKUs
                          </label>

                          <input
                            id="total-skus"
                            type="number"
                            min="1"
                            step="1"
                            inputMode="numeric"
                            placeholder="e.g. 20"
                            value={totalSkus}
                            onChange={(event) =>
                              setTotalSkus(event.target.value)
                            }
                            className="h-10 w-full min-w-0 rounded-md border border-border bg-background px-3 text-sm outline-none focus:border-foreground"
                          />
                        </div>
                      </div>

                      <div className="border-t pt-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium">
                            Total Images
                          </span>

                          <span className="text-xl font-semibold tabular-nums">
                            {totalImages.toLocaleString("en-US")}
                          </span>
                        </div>

                        {imagesPerSku !== "" &&
                        totalSkus !== "" &&
                        Number(imagesPerSku) > 0 &&
                        Number(totalSkus) > 0 ? (
                          totalImages >= 100 ? (
                            <p className="mt-1 text-xs font-medium text-green-600">
                              Eligible — Minimum 100 images met
                            </p>
                          ) : (
                            <p className="mt-1 text-xs font-medium text-red-600">
                              Minimum 100 images required
                            </p>
                          )
                        ) : (
                          <p className="mt-1 text-xs text-muted-foreground">
                            Enter both quantities to calculate total images.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <p>
                    <strong>Image Types:</strong> {plan.imageTypes}
                  </p>
                )}

                <p>
                  <strong>Product Accuracy:</strong> {plan.accuracy}
                </p>

                <p>
                  <strong>Watermark:</strong> {plan.watermark}
                </p>

                <p>
                  <strong>Revisions:</strong> {plan.revisions}
                </p>

                <p>
                  <strong>Delivery:</strong> {plan.delivery}
                </p>

                <p>
                  <strong>Turnaround:</strong> {plan.turnaround}
                </p>

                {plan.name === "Custom" && (
                  <p>
                    <strong>Discounts:</strong> {plan.discounts}
                  </p>
                )}
              </div>

              <div className="mt-auto grid grid-cols-2 gap-2 pt-7">
                <a
                  href={planEmailUrl(
                    plan,
                    plan.name === "Custom" ? selectedCustomImageTypes : [],
                    plan.name === "Custom" ? customOrderDetails : undefined
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Email about ${plan.name} plan`}
                  className="flex min-h-11 items-center justify-center rounded-md bg-gray-200 px-2 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-700"
                >
                  Email
                </a>

                <a
                  href={planWhatsAppUrl(
                    plan,
                    plan.name === "Custom" ? selectedCustomImageTypes : [],
                    plan.name === "Custom" ? customOrderDetails : undefined
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp about ${plan.name} plan`}
                  className="flex min-h-11 items-center justify-center rounded-md bg-green-800/85 px-2 text-sm font-semibold text-white transition-colors hover:bg-green-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
                >
                  WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
