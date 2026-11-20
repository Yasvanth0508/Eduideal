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

    // Exact label with space before colon
    assert.ok(
      content.includes("Email or register number :"),
      "Must contain 'Email or register number :' label"
    );
    assert.ok(
      content.includes("Password :"),
      "Must contain 'Password :' label"
    );

    // Exact button text
    assert.ok(content.includes("Sign in"), "Must contain 'Sign in' button text");

    // Exact footer text matching reference
    assert.ok(
      content.includes("Forgot password? contact you branch admin"),
      "Must contain 'Forgot password? contact you branch admin' footer"
    );

    // 62% / 38% split layout with red background
    assert.ok(
      content.includes("w-[62%]"),
      "Must define left 62% section"
    );
    assert.ok(
      content.includes("w-[38%]"),
      "Must define right 38% section"
    );
    assert.ok(
      content.includes("bg-[#B83437]"),
      "Must use reference crimson red #B83437 on right panel"
    );
    assert.ok(
      content.includes("bg-[#B83E3B]"),
      "Must use reference button red #B83E3B"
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
