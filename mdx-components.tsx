import type { MDXComponents } from "mdx/types";
import { Flow, IsoScene, Note } from "@/components/diagrams";

const components: MDXComponents = { Flow, IsoScene, Note };

export function useMDXComponents(): MDXComponents {
  return components;
}
