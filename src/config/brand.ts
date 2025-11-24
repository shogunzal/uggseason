// Brand Configuration - Central place for all brand-specific content
// Update this file to customize for different brands (DoorDash, Tesco, McDonald's, etc.)

import uggLogo from "@/images/ugglogo.png";
import uggIcon from "@/images/uggicon.jpg";

export interface BrandConfig {
  // Company Identity
  name: string;
  primaryColor: string;
  secondaryColor?: string;
  
  // Logo & Assets
  logoPath: string;
  faviconPath: string;
  
  // Campaign Details
  campaignType: "settlement" | "gift-card" | "sweepstakes";
  settlementAmount: string;
  currency: string;
  
  // Contact Information
  phoneNumber: string;
  region: string;
  
  // Survey Questions (brand-specific)
  questions: {
    question: string;
    options: string[];
  }[];
  
  // External Links
  targetUrl: string;
  appDownloadUrl: string;
  findStoresUrl: string;
  privacyPolicyUrl: string;
  termsOfServiceUrl: string;
  helpCenterUrl: string;
  aboutUrl: string;
  orderNowUrl: string;
  
  // Legal & Footer
  copyrightText: string;
  additionalFooterText?: string;
}

// DEFAULT CONFIGURATION (UGG Winter Quiz)
export const brandConfig: BrandConfig = {
  // Company Identity
  name: "UGG",
  primaryColor: "#C38252", // UGG chestnut
  secondaryColor: "#4A260B", // Deep accent brown
  
  // Logo & Assets
  logoPath: uggLogo,
  faviconPath: uggIcon,
  
  // Campaign Details
  campaignType: "gift-card",
  settlementAmount: "$500 UGG Reward",
  currency: "USD",
  
  // Contact Information
  phoneNumber: "1-866-426-1285",
  region: "United States",
  
  // Survey Questions (UGG Winter Quiz)
  questions: [
    {
      question: "How often do you wear UGG boots or slippers during the winter?",
      options: [
        "Every day",
        "A few times a week",
        "Only on very cold days",
        "I don't own any yet"
      ],
    },
    {
      question: "What type of UGG products are you most interested in?",
      options: [
        "Classic boots",
        "Cozy slippers",
        "Weather-ready styles",
        "Apparel & accessories"
      ],
    },
    {
      question: "Where do you usually shop for UGG products?",
      options: [
        "UGG.com",
        "Department stores",
        "Shoe retailers",
        "Online marketplaces"
      ],
    },
    {
      question: "How important are warmth and comfort when choosing winter footwear?",
      options: [
        "Extremely important",
        "Very important",
        "Somewhat important",
        "Not very important"
      ],
    },
    {
      question: "Are you currently 18 years or older?",
      options: ["Yes, I am 18+", "Yes, I am 21+", "Yes, I am 30+", "No, I am under 18"],
    },
  ],
  
  // External Links
  targetUrl: "http://link.pmreviewers.com/click",
  appDownloadUrl: "https://www.ugg.com/",
  findStoresUrl: "https://www.ugg.com/",
  privacyPolicyUrl: "https://www.ugg.com/",
  termsOfServiceUrl: "https://www.ugg.com/",
  helpCenterUrl: "https://www.ugg.com/",
  aboutUrl: "https://www.ugg.com/",
  orderNowUrl: "https://www.ugg.com/",
  
  // Legal & Footer
  copyrightText: "Deckers Outdoor Corporation. All rights reserved.",
  additionalFooterText: "More ways to shop: Visit UGG.com or find stores near you. Or call 1-866-426-1285."
};

// EXAMPLE CONFIGURATIONS for reference

// Tesco Configuration Example
export const tescoConfig: BrandConfig = {
  name: "Tesco",
  primaryColor: "#00539F", // Tesco blue
  secondaryColor: "#FFFFFF",
  logoPath: "/lovable-uploads/tesco-logo.png", // Would need to be uploaded
  faviconPath: "/lovable-uploads/tesco-logo.png",
  settlementAmount: "£300",
  currency: "GBP",
  phoneNumber: "0800-505-555",
  region: "United Kingdom",
  questions: [
    {
      question: "How often do you shop at Tesco?",
      options: ["Daily", "Weekly", "Monthly", "Never"]
    },
    {
      question: "What do you primarily buy at Tesco?",
      options: ["Groceries", "Clothing", "Electronics", "Other"]
    },
    {
      question: "How would you rate your overall Tesco shopping experience?",
      options: ["Excellent", "Good", "Average", "Poor"]
    },
    {
      question: "Have you experienced any issues with Tesco products or services?",
      options: ["Yes, frequently", "Yes, occasionally", "Rarely", "Never"]
    },
    {
      question: "Are you currently 18 years or older?",
      options: ["Yes, I am 18+", "Yes, I am 21+", "Yes, I am 30+", "No, I am under 18"]
    }
  ],
  targetUrl: "https://lulovers.com/tesco?_lp=1",
  appDownloadUrl: "https://www.tesco.com/groceries/en-GB/",
  findStoresUrl: "https://www.tesco.com/store-locator/",
  privacyPolicyUrl: "https://www.tesco.com/help/privacy-and-cookies/",
  termsOfServiceUrl: "https://www.tesco.com/help/terms-and-conditions/",
  helpCenterUrl: "https://www.tesco.com/help/",
  aboutUrl: "https://www.tesco.com/about/",
  orderNowUrl: "https://www.tesco.com/groceries/en-GB/",
  copyrightText: "Tesco Stores Ltd. All rights reserved.",
  additionalFooterText: "Follow us"
};

// Helper function to get current brand config
export const getBrandConfig = (): BrandConfig => {
  return brandConfig;
};

// Helper function to get brand-specific CSS variables
export const getBrandCSSVariables = (config: BrandConfig = brandConfig) => {
  return {
    '--brand-primary': config.primaryColor,
    '--brand-secondary': config.secondaryColor || '#FFFFFF',
  };
};