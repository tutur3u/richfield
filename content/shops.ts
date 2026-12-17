export type ShopPlatform = {
  platform: string;
  shops: ReadonlyArray<{ name: string; href: string }>;
};

// Official online shops by platform, shown as a small menu in the E-commerce
// row of the distribution page. A platform without shops shows no heading, and
// the menu is hidden while every list is empty. Names are brand names, so they
// read the same in both languages. Only add an address the company has
// confirmed: a wrong shop is worse than none.
export const SHOP_PLATFORMS: readonly ShopPlatform[] = [
  {
    platform: "Shopee",
    shops: [
      { name: "BIC", href: "https://shopee.vn/bic.richfield" },
      { name: "New Choice", href: "https://shopee.vn/ncjelly.vn" },
    ],
  },
  {
    platform: "TikTok",
    shops: [{ name: "New Choice", href: "https://www.tiktok.com/@newchoicevietnam" }],
  },
];
