import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const gate10OutsidePrimitives = [
  {
    selector: "JSXOpeningElement[name.type='JSXIdentifier'][name.name=/^[a-z]/]",
    message:
      "Gate 10: native HTML tags are allowed only in src/components/ui/primitives. Compose a primitive or secondary component instead.",
  },
  {
    selector: "JSXAttribute[name.name='className']",
    message:
      "Gate 10: style lives only in primitives. Customize via variants first, style-affecting props last.",
  },
  {
    selector: "JSXAttribute[name.name='style']",
    message: "Gate 10: inline style is forbidden outside src/components/ui/primitives.",
  },
];

const effectMessage =
  "Architecture forbids useEffect/useLayoutEffect. Use event handlers, callback refs, URL state, useSyncExternalStore or usePathname instead.";

const noEffectSyntax = [
  {
    selector: "CallExpression[callee.name=/^use(Layout)?Effect$/]",
    message: effectMessage,
  },
  {
    selector: "CallExpression[callee.property.name=/^use(Layout)?Effect$/]",
    message: effectMessage,
  },
  {
    selector: "ImportSpecifier[imported.name=/^use(Layout)?Effect$/]",
    message: effectMessage,
  },
  {
    selector: "MemberExpression[object.name='React'][property.name=/^use(Layout)?Effect$/]",
    message: effectMessage,
  },
];

const noEffectImports = {
  name: "react",
  importNames: ["useEffect", "useLayoutEffect"],
  message: effectMessage,
};

const classUtilPaths = [
  { name: "class-variance-authority", message: "Gate 10: variants belong to primitives." },
  { name: "clsx", message: "Gate 10: class composition belongs to primitives." },
  { name: "tailwind-merge", message: "Gate 10: class composition belongs to primitives." },
];

const cssImportPattern = {
  group: ["*.css", "**/*.css"],
  message: "Gate 10: style imports belong to primitives.",
};

const featureImportPattern = {
  group: ["@/features/*", "**/features/*"],
  message: "Gate 10: ui must never import from features.",
};

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "node_modules/**",
    "playwright-report/**",
    "test-results/**",
    "coverage/**",
    "next-env.d.ts",
  ]),
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/components/ui/primitives/**"],
    rules: {
      "no-restricted-syntax": ["error", ...gate10OutsidePrimitives, ...noEffectSyntax],
    },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/components/ui/primitives/**", "src/app/layout.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [...classUtilPaths, noEffectImports],
          patterns: [cssImportPattern],
        },
      ],
    },
  },
  {
    files: ["src/app/layout.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [...classUtilPaths, noEffectImports],
        },
      ],
    },
  },
  {
    files: ["src/components/ui/primitives/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": ["error", ...noEffectSyntax],
      "no-restricted-imports": [
        "error",
        {
          paths: [noEffectImports],
          patterns: [featureImportPattern],
        },
      ],
    },
  },
  {
    files: ["src/components/ui/components/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [...classUtilPaths, noEffectImports],
          patterns: [cssImportPattern, featureImportPattern],
        },
      ],
    },
  },
]);
