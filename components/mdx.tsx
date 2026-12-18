import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { Card, Cards } from 'fumadocs-ui/components/card';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tabs, TabItem } from './mdx-tabs';
import { DocScreenshot } from './doc-screenshot';
import { DocVideo } from './doc-video';
import type { MDXComponents } from 'mdx/types';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    DocScreenshot,
    DocVideo,
    Accordion,
    Accordions,
    Card,
    Cards,
    Step,
    Steps,
    Tabs,
    TabItem,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
