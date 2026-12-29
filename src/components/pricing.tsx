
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
  const [customImageCounts, setCustomImageCounts] = useState<
    Record<string, number>
  >({});

  const [totalSkus, setTotalSkus] = useState("");

  const selectedImageCounts = customImageTypeOptions
    .filter((option) => customImageCounts[option.value] !== undefined)
    .map((option) => ({
      value: option.value,
      count: customImageCounts[option.value],
    }));

  const imagesPerSku = selectedImageCounts.reduce(
    (total, item) => total + item.count,
    0
  );

  const validTotalSkus =
    Number.isInteger(Number(totalSkus)) && Number(totalSkus) > 0
      ? Number(totalSkus)
      : 0;

  const totalImages = imagesPerSku * validTotalSkus;

  const customOrderDetails = {
    imagesPerSku,
    totalSkus,
    totalImages,
    selectedImageCounts,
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
                        Select image types and quantity required for each SKU.
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-2">
                        {customImageTypeOptions.map((option) => {
                          const isSelected =
                            customImageCounts[option.value] !== undefined;

                          return (
                            <div
                              key={option.value}
                              className="inline-flex items-center gap-1 whitespace-nowrap text-xs"
                            >
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={(event) => {
                                  setCustomImageCounts((current) => {
                                    const updated = { ...current };

                                    if (event.target.checked) {
                                      updated[option.value] = 1;
                                    } else {
                                      delete updated[option.value];
                                    }

                                    return updated;
                                  });
                                }}
                                className="h-3.5 w-3.5 shrink-0 cursor-pointer accent-current"
                              />

                              <span>{option.value}</span>

                              <span className="text-muted-foreground">
                                ({option.price})
                              </span>

                              {isSelected && (
                                <input
                                  type="number"
                                  min="1"
                                  step="1"
                                  value={customImageCounts[option.value]}
                                  aria-label={`Quantity for ${option.value}`}
                                  onChange={(event) => {
                                    const value = Math.max(
                                      1,
                                      Math.floor(
                                        Number(event.target.value) || 1
                                      )
                                    );

                                    setCustomImageCounts((current) => ({
                                      ...current,
                                      [option.value]: value,
                                    }));
                                  }}
                                  className="h-6 w-9 rounded border border-border bg-background px-1 text-center text-xs outline-none focus:border-foreground"
                                />
                              )}
                            </div>
                          );
                        })}
                      </div>

                      <p className="mt-1 text-xs text-muted-foreground">
                        {selectedImageCounts.length} image types selected
                      </p>
                    </div>

                    <div className="space-y-3 border-t pt-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="min-w-0">
                          <label className="mb-1 block text-xs font-medium">
                            Images per SKU
                          </label>

                          <div className="flex h-10 items-center rounded-md border border-border bg-muted/40 px-3 text-sm font-semibold tabular-nums">
                            {imagesPerSku}
                          </div>
                        </div>

                        <div className="min-w-0">
                          <label
                            htmlFor="custom-total-skus"
                            className="mb-1 block text-xs font-medium"
                          >
                            Total SKUs
                          </label>

                          <input
                            id="custom-total-skus"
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

                        {imagesPerSku > 0 && validTotalSkus > 0 ? (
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
                            Select image types and enter total SKUs.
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
                    plan.name === "Custom" ? selectedImageCounts : [],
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
                    plan.name === "Custom" ? selectedImageCounts : [],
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
