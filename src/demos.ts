export const demos = [
  {
    dir: "preset-sheets-core",
    href: "./preset-sheets-core/",
    title: "preset-sheets-core/",
    type: "esm",
  },
  {
    dir: "preset-sheets-core-with-worker",
    href: "./preset-sheets-core-with-worker/",
    title: "preset-sheets-core-with-worker/",
    type: "esm",
  },
  {
    dir: "preset-sheets-advanced",
    href: "./preset-sheets-advanced/",
    title: "preset-sheets-advanced/",
    type: "esm",
  },
  {
    dir: "preset-sheets-collaboration",
    href: "./preset-sheets-collaboration/",
    title: "preset-sheets-collaboration/",
    type: "esm",
  },
  {
    dir: "preset-sheets-collaboration-with-worker",
    href: "./preset-sheets-collaboration-with-worker/",
    title: "preset-sheets-collaboration-with-worker/",
    type: "esm",
  },
  {
    dir: "umd/preset-sheets-core",
    href: "./umd/preset-sheets-core/",
    title: "umd/preset-sheets-core/",
    type: "umd",
  },
  {
    dir: "umd/preset-sheets-advanced",
    href: "./umd/preset-sheets-advanced/",
    title: "umd/preset-sheets-advanced/",
    type: "umd",
  },
  {
    dir: "umd/preset-sheets-collaboration",
    href: "./umd/preset-sheets-collaboration/",
    title: "umd/preset-sheets-collaboration/",
    type: "umd",
  },
] as const;

export type Demo = (typeof demos)[number];
