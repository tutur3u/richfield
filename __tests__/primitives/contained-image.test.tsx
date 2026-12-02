import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import type { CSSProperties, ImgHTMLAttributes } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

// Mirror the vinext `next/image` shim, which is what production runs on: every
// `fill` image gets `object-fit: cover` inline, and only an explicit `style`
// prop overrides it. A utility class such as `object-contain` loses to it.
vi.mock("next/image", () => ({
  default: ({
    fill,
    style,
    priority: _priority,
    ...rest
  }: ImgHTMLAttributes<HTMLImageElement> & {
    fill?: boolean;
    priority?: boolean;
    style?: CSSProperties;
  }) => (
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    <img
      {...rest}
      data-nimg={fill ? "fill" : "1"}
      style={
        fill
          ? {
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              ...style,
            }
          : style
      }
    />
  ),
}));

const { ContainedImage } = await import(
  "@/app/_components/primitives/contained-image"
);

describe("<ContainedImage>", () => {
  it("keeps the whole artwork visible under the vinext fill style", () => {
    render(<ContainedImage alt="Taiwan partner" src="/photos/logos/amos.webp" />);
    const img = screen.getByAltText("Taiwan partner");
    expect(img).toHaveAttribute("data-nimg", "fill");
    expect(img.style.objectFit).toBe("contain");
    expect(img.style.objectPosition).toBe("center");
  });

  it("anchors the artwork where the layout asks", () => {
    render(
      <ContainedImage alt="Timeline logo" position="left bottom" src="/photos/logos/bic.webp" />,
    );
    expect(screen.getByAltText("Timeline logo").style.objectPosition).toBe("left bottom");
  });
});

// Any `fill` image meant to letterbox must set its fit inline (ContainedImage
// does); a class alone is overridden by the vinext shim and crops the image.
describe("fill images with a non-cover fit", () => {
  const root = join(__dirname, "..", "..");
  const files = ["app", "components"].flatMap((dir) => walk(join(root, dir)));

  function walk(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) return walk(path);
      return /\.tsx$/.test(name) && !/\.test\.tsx$/.test(name) ? [path] : [];
    });
  }

  it("never rely on an object-fit class alone", () => {
    const offenders = files.flatMap((file) => {
      const source = readFileSync(file, "utf8");
      return [...source.matchAll(/<Image\b([\s\S]*?)\/>/g)]
        .filter(([, props]) => /\bfill\b/.test(props))
        .filter(([, props]) => /\bobject-(contain|scale-down|none|fill)\b/.test(props))
        .filter(([, props]) => !/objectFit/.test(props))
        .map((match) => {
          const line = source.slice(0, match.index).split("\n").length;
          return `${relative(root, file)}:${line}`;
        });
    });
    expect(offenders).toEqual([]);
  });
});
