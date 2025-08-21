import React from "react";
import Script from "next/script";

interface ParsedElement {
  type: "meta" | "link" | "script" | "style" | "other";
  content: string;
  // Allow attributes with hyphens, brackets, and boolean values
  attributes?: Record<string, string | boolean>;
}

/**
 * Parses HTML content and extracts different types of elements
 */
function parseHtmlContent(htmlContent: string): ParsedElement[] {
  const elements: ParsedElement[] = [];

  // Remove comments and normalize whitespace
  const cleanContent = htmlContent
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\s+/g, " ")
    .trim();

  // Regex patterns for different element types
  const patterns = {
    meta: /<meta\s+([^>]*?)>/gi,
    link: /<link\s+([^>]*?)>/gi,
    script: /<script\s*([^>]*?)>([\s\S]*?)<\/script>/gi,
    style: /<style\s*([^>]*?)>([\s\S]*?)<\/style>/gi,
  };

  // Extract meta tags
  let match: RegExpExecArray | null;
  while ((match = patterns.meta.exec(cleanContent)) !== null) {
    const attributes = parseAttributes(match[1]);
    elements.push({
      type: "meta",
      content: match[0],
      attributes,
    });
  }

  // Extract link tags
  patterns.link.lastIndex = 0;
  while ((match = patterns.link.exec(cleanContent)) !== null) {
    const attributes = parseAttributes(match[1]);
    elements.push({
      type: "link",
      content: match[0],
      attributes,
    });
  }

  // Extract script tags
  patterns.script.lastIndex = 0;
  while ((match = patterns.script.exec(cleanContent)) !== null) {
    const attributes = parseAttributes(match[1]);
    elements.push({
      type: "script",
      content: match[0],
      attributes,
    });
  }

  // Extract style tags
  patterns.style.lastIndex = 0;
  while ((match = patterns.style.exec(cleanContent)) !== null) {
    const attributes = parseAttributes(match[1]);
    elements.push({
      type: "style",
      content: match[0],
      attributes,
    });
  }

  // Check if there's any remaining content that doesn't match the above patterns
  let remainingContent = cleanContent;
  elements.forEach((element) => {
    remainingContent = remainingContent.replace(element.content, "");
  });

  remainingContent = remainingContent.trim();
  if (remainingContent) {
    elements.push({
      type: "other",
      content: remainingContent,
    });
  }

  return elements;
}

/**
 * Parses HTML attributes from a string
 */
function parseAttributes(
  attributeString: string
): Record<string, string | boolean> {
  const attributes: Record<string, string | boolean> = {};
  // Match attribute names that can include hyphens, brackets, colons, etc.
  // Capture optional values: double-quoted, single-quoted, or unquoted
  const attrPattern =
    /([^\s"'=<>\/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;

  let match: RegExpExecArray | null;
  while ((match = attrPattern.exec(attributeString)) !== null) {
    const name = match[1];
    const value = match[2] ?? match[3] ?? match[4];
    // Boolean attribute when no value is provided
    attributes[name] = value !== undefined ? value : true;
  }

  return attributes;
}

/**
 * Renders meta tags safely
 */
export function renderMetaTags(elements: ParsedElement[], keyPrefix: string) {
  return elements
    .filter((el) => el.type === "meta")
    .map((element, index) => {
      const { attributes } = element;
      if (!attributes) return null;

      return <meta key={`${keyPrefix}-meta-${index}`} {...attributes} />;
    })
    .filter(Boolean);
}

/**
 * Renders link tags safely
 */
export function renderLinkTags(elements: ParsedElement[], keyPrefix: string) {
  return elements
    .filter((el) => el.type === "link")
    .map((element, index) => {
      const { attributes } = element;
      if (!attributes) return null;

      return <link key={`${keyPrefix}-link-${index}`} {...attributes} />;
    })
    .filter(Boolean);
}

/**
 * Renders script tags safely using Next.js Script component
 */
export function renderScriptTags(elements: ParsedElement[], keyPrefix: string) {
  return elements
    .filter((el) => el.type === "script")
    .map((element, index) => {
      const scriptContent = element.content;
      const scriptMatch = /<script\s*([^>]*?)>([\s\S]*?)<\/script>/i.exec(
        scriptContent
      );

      if (!scriptMatch) return null;

      const [, attributeString, innerContent] = scriptMatch;
      const attributes = parseAttributes(attributeString);

      // If script has a valid src attribute, use it as external script
      if (typeof attributes.src === "string" && attributes.src.trim()) {
        const { src, ...otherAttrs } = attributes as Record<
          string,
          string | boolean
        > & { src: string };
        return (
          <Script
            key={`${keyPrefix}-script-${index}`}
            src={src}
            {...otherAttrs}
          />
        );
      }

      // For inline scripts
      if (innerContent.trim()) {
        return (
          <Script
            key={`${keyPrefix}-script-${index}`}
            id={`${keyPrefix}-inline-script-${index}`}
            strategy="afterInteractive"
            {...attributes}
          >
            {innerContent}
          </Script>
        );
      }

      return null;
    })
    .filter(Boolean);
}

/**
 * Renders style tags safely
 */
export function renderStyleTags(elements: ParsedElement[], keyPrefix: string) {
  return elements
    .filter((el) => el.type === "style")
    .map((element, index) => {
      const styleMatch = /<style\s*([^>]*?)>([\s\S]*?)<\/style>/i.exec(
        element.content
      );

      if (!styleMatch) return null;

      const [, attributeString, cssContent] = styleMatch;
      const attributes = parseAttributes(attributeString);

      return (
        <style
          key={`${keyPrefix}-style-${index}`}
          {...attributes}
          dangerouslySetInnerHTML={{ __html: cssContent }}
        />
      );
    })
    .filter(Boolean);
}

/**
 * Renders other HTML content safely in body
 */
export function renderOtherContent(
  elements: ParsedElement[],
  keyPrefix: string
) {
  return elements
    .filter((el) => el.type === "other" && el.content.trim())
    .map((element, index) => (
      <div
        key={`${keyPrefix}-other-${index}`}
        dangerouslySetInnerHTML={{ __html: element.content }}
      />
    ));
}

/**
 * Main function to parse and categorize HTML content
 */
export function parseScriptContent(htmlContent: string) {
  return parseHtmlContent(htmlContent);
}
