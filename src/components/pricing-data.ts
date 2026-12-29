
export const pricingPlans = [
  {
    name: "Starter",
    tagline: "Free Trial · Watermarked",
    price: "$0 / Image",
    products: "Maximum 1-2 Images",
    purpose: "Trial / simple listing",
    images: "ecommerce product images",
    imageTypes:
      "Hero, angle, detail, lifestyle, feature/benefit, or dimensions — selected according to the product.",
    accuracy:
      "Reference-based production with product consistency checks.",
    watermark: "Imagenmerce watermark on all delivered trial images.",
    revisions: "Confirmed in quote",
    delivery: "Ecommerce-ready JPG / PNG / WebP, as agreed",
    turnaround: "Confirmed in quote",
  },
  {
    name: "Standard",
    tagline: "Ecommerce Product Image Set",
    price: "$1.50 / Image",
    products: "Minimum 60 Images",
    purpose:
      "Professional product visuals for Amazon, Shopify and ecommerce stores.",
    images:
      "60+ tailored product images. Order any quantity according to your requirements.",
    imageTypes:
      "Hero, angle, detail, retouching — selected according to the product.",
    accuracy:
      "Reference-based production with detailed product consistency and visual accuracy checks.",
    watermark: "No watermark",
    revisions:
      "Product images will be revised until they match the approved reference image.",
    delivery: "Ecommerce-ready JPG / PNG / WebP, as agreed",
    turnaround: "Confirmed in quote",
  },
  {
    name: "Custom",
    tagline: "Flexible Ecommerce Imaging at Scale",
    price: "$2-3 / image",
    products: "Minimum 100 Images / Fast Delivery",
    purpose:
      "For large catalogs, bulk image production, and ongoing ecommerce content requirements.",
    images: "As required — pay per image",
    imageTypes: "Select your required image types for each SKU.",
    accuracy:
      "Reference-based production with enhanced product accuracy, visual consistency checks.",
    watermark: "No watermark",
    revisions:
      "Product images will be revised until they match the approved reference image.",
    delivery: "Ecommerce-ready JPG / PNG / WebP, as agreed",
    discounts: "300+ images: 5% off 🔸",
    turnaround: "Confirmed in quote",
  },
  {
    name: "Fashion & Beauty",
    tagline: "AI models, & AI UGC lifestyle images 🔹",
    price: "$4-5 / Image",
    products: "Minimum 30 Images",
    purpose:
      "Create AI model and lifestyle images for fashion brands, online stores, and new collections.",
    images: "As required — pay per image",
    imageTypes:
      "AI model images, outfit variations, lifestyle scenes, and campaign-style visuals tailored to your fashion products.",
    accuracy:
      "Reference-based production with checks for color, design, patterns, and garment details.",
    watermark: "No watermark",
    revisions:
      "Product images will be revised until they match the approved reference image.",
    delivery: "Ecommerce-ready JPG / PNG / WebP, as agreed",
    turnaround: "Confirmed in quote based on catalog size",
  },
] as const;

export type PricingPlan = (typeof pricingPlans)[number];

type SelectedImageCount = {
  value: string;
  count: number;
};

type CustomOrderDetails = {
  imagesPerSku: number;
  totalSkus: string;
  totalImages: number;
  selectedImageCounts: SelectedImageCount[];
};

export function planMessage(
  plan: PricingPlan,
  selectedImageCounts: readonly SelectedImageCount[] = [],
  customOrderDetails?: CustomOrderDetails
) {
  const customImageTypes =
    selectedImageCounts.length > 0
      ? selectedImageCounts
          .map((item) => `${item.value}: ${item.count}`)
          .join("\n")
      : "Not selected yet — please discuss with our team.";

  return [
    "Hello Imagenmerce Team,",
    plan.name === "Starter"
      ? "I want to try your Starter Plan."
      : `I want to start the ${plan.name} Plan.`,
    "",
    `${plan.name.toUpperCase()} — ${plan.tagline}`,
    `Price: ${plan.price}`,
    `Products: ${plan.products}`,
    `Purpose: ${plan.purpose}`,
    `Images: ${plan.images}`,
    ...(plan.name === "Custom" && customOrderDetails
      ? [
          "",
          "CUSTOM ORDER QUANTITY:",
          `Images per SKU: ${customOrderDetails.imagesPerSku}`,
          `Total SKUs: ${customOrderDetails.totalSkus || "Not entered"}`,
          `Total Images: ${customOrderDetails.totalImages}`,
          `Minimum 100 Images: ${
            customOrderDetails.totalImages >= 100
              ? "Eligible"
              : "Minimum 100 required"
          }`,
        ]
      : []),
    "",
    `Image Types:\n${
      plan.name === "Custom" ? customImageTypes : plan.imageTypes
    }`,
    `Product Accuracy: ${plan.accuracy}`,
    `Watermark: ${plan.watermark}`,
    `Revisions: ${plan.revisions}`,
    `Delivery: ${plan.delivery}`,
    `Turnaround: ${plan.turnaround}`,
    ...(plan.name === "Custom"
      ? [`Discounts: ${plan.discounts}`]
      : []),
    "",
    "Thanks!",
    "",
    "[Your Name]",
    "[Contact Number]",
    "[Location]",
  ].join("\n");
}

export function planEmailUrl(
  plan: PricingPlan,
  selectedImageCounts: readonly SelectedImageCount[] = [],
  customOrderDetails?: CustomOrderDetails
) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    "imagenmerce@gmail.com"
  )}&su=${encodeURIComponent(
    "I am Interested in Your Service"
  )}&body=${encodeURIComponent(
    planMessage(plan, selectedImageCounts, customOrderDetails)
  )}`;
}

export function planWhatsAppUrl(
  plan: PricingPlan,
  selectedImageCounts: readonly SelectedImageCount[] = [],
  customOrderDetails?: CustomOrderDetails
) {
  return `https://wa.me/917011836415?text=${encodeURIComponent(
    `I am Interested in Your Service\n\n${planMessage(
      plan,
      selectedImageCounts,
      customOrderDetails
    )}`
  )}`;
}
