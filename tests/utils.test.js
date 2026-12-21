import { clamp, esc, hostOf, pad, txt } from "../src/scripts/lib/utils.js";

describe("clamp", () => {
  it("keeps values inside the range", () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(-3, 0, 10)).toBe(0);
    expect(clamp(42, 0, 10)).toBe(10);
  });
});

describe("pad", () => {
  it("zero-pads to two digits", () => {
    expect(pad(1)).toBe("01");
    expect(pad(12)).toBe("12");
    expect(pad(123)).toBe("123");
  });
});

describe("esc", () => {
  it("escapes HTML special characters", () => {
    expect(esc(`<a href="x">Tom & Jerry</a>`)).toBe(
      "&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&lt;/a&gt;",
    );
  });

  it("accepts non-strings", () => {
    expect(esc(7)).toBe("7");
  });
});

describe("txt", () => {
  it("escapes ordinary copy", () => {
    expect(txt("A < B")).toBe("A &lt; B");
  });

  it("wraps [placeholder] copy so it renders dimmed", () => {
    expect(txt("[Add your story]")).toBe('<span class="todo">[Add your story]</span>');
  });

  it("only treats a leading bracket as a placeholder", () => {
    expect(txt("Not a [placeholder]")).toBe("Not a [placeholder]");
  });
});

describe("hostOf", () => {
  it("returns the host of a URL", () => {
    expect(hostOf("https://github.com/shreyahhh/repo")).toBe("github.com");
  });

  it("falls back when the URL cannot be parsed", () => {
    expect(hostOf("not a url")).toBe("");
    expect(hostOf("not a url", "fallback.dev")).toBe("fallback.dev");
  });
});
