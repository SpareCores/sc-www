import { markdownPath } from "./markdown-path";

describe("markdownPath", () => {
  (
    [
      ["/", "/index.md"],
      ["/?register=1", "/index.md"],
      ["/server/aws/m7g.2xlarge", "/server/aws/m7g.2xlarge.md"],
      ["/database/aws/db.m5.large", "/database/aws/db.m5.large.md"],
      ["/vendor/aws#regions", "/vendor/aws.md"],
      ["/servers?vendor=aws&vendor=gcp", "/servers.md?vendor=aws&vendor=gcp"],
      ["/servers/gpu", "/servers/gpu.md"],
      ["/servers/compare", "/servers/compare.md"],
      [
        "/servers/compare/best-multicore-2vcpu",
        "/servers/compare/best-multicore-2vcpu.md",
      ],
      [
        "/databases/compare?instances=W10=",
        "/databases/compare.md?instances=W10=",
      ],
      ["/about/spare-cores", "/about/spare-cores.md"],
      ["/articles", "/articles.md"],
      ["/article/pre-seed/", "/article/pre-seed.md"],
    ] as const
  ).forEach(([page, expected]) => {
    it(`maps ${page} to ${expected}`, () => {
      expect(markdownPath(page)).toBe(expected);
    });
  });

  [
    "/about/resource-tracker",
    "/advisor",
    "/bookmarks",
    "/contact",
    "/databases/no-such-list",
    "/embed/server/aws/m7g.large/processor",
    "/legal/tos",
    "/no-such-page",
    "/server/aws",
  ].forEach((page) => {
    it(`has no Markdown version of ${page}`, () => {
      expect(markdownPath(page)).toBeNull();
    });
  });
});
