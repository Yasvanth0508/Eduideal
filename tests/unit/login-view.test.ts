import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

describe("Login Page Desktop & Mobile Contracts", () => {
  it("should have required static assets in public/assets/", () => {
    const assets = [
      "eduideal-logo-BUtjWTvV.png",
      "login-study-illustration.png",
      "login-doodle-pattern-alpha.png",
      "login-doodle-pattern.png",
    ];

    for (const asset of assets) {
      const assetPath = path.join(process.cwd(), "public", "assets", asset);
      assert.ok(
        fs.existsSync(assetPath),
        `Asset file must exist at ${assetPath}`
      );
    }
  });

  it("should contain exact text matching the reference design in DesktopLoginView", () => {
    const desktopViewPath = path.join(
      process.cwd(),
      "src",
      "app",
      "(auth)",
      "login",
      "desktop-login-view.tsx"
    );
    const content = fs.readFileSync(desktopViewPath, "utf-8");

    // Title & subtitle
    assert.ok(content.includes("Welcome back"), "Must contain 'Welcome back' heading");
    assert.ok(
      content.includes("Please enter your details"),
      "Must contain 'Please enter your details' subtitle"
    );

    assert.ok(
      content.includes("Email or register number"),
      "Must contain 'Email or register number' label"
    );
    assert.match(content, />\s*Password\s*<\/label>/, "Must contain 'Password' label");

    // Exact button text
    assert.ok(content.includes("Sign in"), "Must contain 'Sign in' button text");
    assert.ok(
      content.includes("Forgot password? Contact your branch admin."),
      "Must tell what to do when the password is forgotten"
    );

    // Two equal halves, the mascot on the left and brand red on the button
    assert.ok(content.includes("grid-cols-2"), "Must define two halves");
    const [, mascot] = content.match(/src="(\/assets\/mascots\/[^"?]+)/) ?? [];
    assert.ok(
      mascot && fs.existsSync(path.join(process.cwd(), "public", mascot)),
      "Mascot picture must exist"
    );
    assert.ok(
      content.includes("bg-[#C0222E]"),
      "Must use brand red #C0222E on the button"
    );
  });

  it("should preserve mobile view layout for screens smaller than lg", () => {
    const pagePath = path.join(
      process.cwd(),
      "src",
      "app",
      "(auth)",
      "login",
      "page.tsx"
    );
    const content = fs.readFileSync(pagePath, "utf-8");

    // Check responsive classes
    assert.ok(
      content.includes("lg:hidden"),
      "Must preserve existing mobile layout on lg:hidden"
    );
    assert.ok(
      content.includes("hidden lg:block"),
      "Must render desktop view on hidden lg:block"
    );
    assert.ok(
      content.includes("LoginForm"),
      "Must include existing LoginForm for mobile"
    );
    assert.ok(
      content.includes("DesktopLoginView"),
      "Must include DesktopLoginView for desktop"
    );
  });
});
