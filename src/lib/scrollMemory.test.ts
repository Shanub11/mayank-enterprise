import { describe, expect, it } from "vitest";
import {
  NO_SAVED_SCROLL,
  captureHomeScroll,
  homeAnchorId,
  planScroll,
} from "./scrollMemory";
import type { SavedScroll } from "./scrollMemory";

/** A small stand-in for the browser: a scroll position and a hash, both changeable. */
function browser(startY: number, startHash: string) {
  const state = { y: startY, hash: startHash };
  return {
    state,
    getScrollY: () => state.y,
    getHash: () => state.hash,
  };
}

const homeAt = (locationHash: string, saved: SavedScroll) =>
  planScroll({ routeName: "home", locationHash, routeChanged: true, saved });

describe("homeAnchorId", () => {
  it("reads the anchor on the home page and nothing on a view", () => {
    expect(homeAnchorId("home", "#products")).toBe("products");
    expect(homeAnchorId("home", "")).toBe("");
    expect(homeAnchorId("home", "#/product/flanges")).toBe("");
    expect(homeAnchorId("product", "#products")).toBe("");
  });
});

describe("home scroll memory", () => {
  it("saves the position while the visitor is on the home page", () => {
    const page = browser(1006, "#products");
    const saved = captureHomeScroll(page.getScrollY, page.getHash);
    expect(saved).toEqual({ position: 1006, hash: "#products" });
  });

  it("saves on leaving home and opens the product view at the top", () => {
    const page = browser(1006, "#products");
    const saved = captureHomeScroll(page.getScrollY, page.getHash);

    const plan = planScroll({
      routeName: "product",
      locationHash: "#/product/flanges",
      routeChanged: true,
      saved,
    });
    expect(plan).toEqual({ kind: "position", top: 0 });
  });

  it("restores the saved position on returning to the same home anchor", () => {
    const saved: SavedScroll = { position: 1006, hash: "#products" };
    expect(homeAt("#products", saved)).toEqual({ kind: "position", top: 1006 });
  });

  it("does not restore anything for a direct link", () => {
    expect(homeAt("#products", NO_SAVED_SCROLL)).toEqual({
      kind: "enterAnchor",
      anchorId: "products",
    });
    expect(homeAt("", NO_SAVED_SCROLL)).toEqual({ kind: "position", top: 0 });
  });

  it("does not restore a zero position", () => {
    const saved: SavedScroll = { position: 0, hash: "#products" };
    expect(homeAt("#products", saved)).toEqual({ kind: "enterAnchor", anchorId: "products" });
  });

  it("lets an anchor win over a saved position", () => {
    const saved: SavedScroll = { position: 1006, hash: "#products" };
    expect(homeAt("#about", saved)).toEqual({ kind: "enterAnchor", anchorId: "about" });
  });

  it("overwrites the first visit when the visitor leaves home a second time", () => {
    const page = browser(1006, "#products");
    const first = captureHomeScroll(page.getScrollY, page.getHash);
    expect(homeAt("#products", first)).toEqual({ kind: "position", top: 1006 });

    // Back on home the visitor scrolls to another place, then leaves again.
    page.state.y = 200;
    const second = captureHomeScroll(page.getScrollY, page.getHash);
    expect(second).toEqual({ position: 200, hash: "#products" });
    expect(homeAt("#products", second)).toEqual({ kind: "position", top: 200 });
  });

  it("keeps the focus on the link for an anchor change in the same view", () => {
    expect(
      planScroll({
        routeName: "home",
        locationHash: "#contact",
        routeChanged: false,
        saved: NO_SAVED_SCROLL,
      }),
    ).toEqual({ kind: "anchor", anchorId: "contact" });
  });

  it("opens another view at the top whatever was saved", () => {
    const saved: SavedScroll = { position: 1006, hash: "#products" };
    expect(
      planScroll({ routeName: "enquiry", locationHash: "#/enquiry", routeChanged: true, saved }),
    ).toEqual({ kind: "position", top: 0 });
  });
});
