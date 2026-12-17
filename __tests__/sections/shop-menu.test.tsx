import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@/__tests__/test-utils";
import { ShopMenu } from "@/app/_components/sections/shop-menu";
import { SHOP_PLATFORMS } from "@/content/shops";

vi.mock("@/i18n/navigation", () => ({
  Link: ({ children, ...props }: React.ComponentProps<"a">) => <a {...props}>{children}</a>,
  usePathname: () => "/",
}));

const openMenu = () => {
  const button = screen.getByRole("button", { name: /shop online/i });
  fireEvent.click(button);
  return button;
};

describe("<ShopMenu>", () => {
  it("renders nothing when no platform has a shop", () => {
    const { container } = render(
      <ShopMenu platforms={[{ platform: "Shopee", shops: [] }]} />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("lists the confirmed shops under each platform", () => {
    render(<ShopMenu />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(openMenu()).toHaveAttribute("aria-expanded", "true");
    const links = within(screen.getByRole("list", { name: "Shopee" })).getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "https://shopee.vn/bic.richfield",
      "https://shopee.vn/ncjelly.vn",
    ]);
    expect(links[0]).toHaveTextContent("BIC");
    expect(links[1]).toHaveTextContent("New Choice");
    for (const link of links) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
    const tiktok = within(screen.getByRole("list", { name: "TikTok" })).getByRole("link");
    expect(tiktok).toHaveAttribute("href", "https://www.tiktok.com/@newchoicevietnam");
    expect(tiktok).toHaveTextContent("New Choice");
  });

  it("shows no heading for a platform without shops", () => {
    render(
      <ShopMenu
        platforms={[
          { platform: "Shopee", shops: [{ name: "A", href: "https://example.com/a" }] },
          { platform: "TikTok", shops: [] },
        ]}
      />,
    );
    openMenu();
    expect(screen.getByText("Shopee")).toBeInTheDocument();
    expect(screen.queryByText("TikTok")).not.toBeInTheDocument();
  });

  it("closes on Escape and returns focus to the button", () => {
    render(<ShopMenu />);
    const button = openMenu();
    fireEvent.keyDown(screen.getAllByRole("link")[0], { key: "Escape" });
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).toHaveFocus();
  });

  it("closes when the pointer goes down outside", () => {
    render(<ShopMenu />);
    const button = openMenu();
    fireEvent.pointerDown(document.body);
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("only ships https addresses", () => {
    for (const { shops } of SHOP_PLATFORMS)
      for (const shop of shops) expect(shop.href).toMatch(/^https:\/\//);
  });
});
