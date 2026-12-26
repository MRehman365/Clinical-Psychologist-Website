import {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";

type Counter = { value: number };

/** Wraps each word in a mask, keeping nested tags such as <em> intact. */
function splitWords(node: ReactNode, counter: Counter): ReactNode {
  return Children.map(node, (child) => {
    if (typeof child === "string" || typeof child === "number") {
      return String(child)
        .split(/(\s+)/)
        .map((part) => {
          if (!part.trim()) return part;
          const index = counter.value++;
          return (
            <span key={index} className="rise-word">
              <span style={{ "--i": index } as CSSProperties}>{part}</span>
            </span>
          );
        });
    }
    if (isValidElement(child)) {
      const element = child as ReactElement<{ children?: ReactNode }>;
      if (element.props.children === undefined) return element;
      return cloneElement(
        element,
        undefined,
        splitWords(element.props.children, counter),
      );
    }
    return child;
  });
}

/** Text whose words rise from below into place when scrolled into view. */
export function Rise({
  as: Tag = "h2",
  className = "",
  children,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={`rise ${className}`}>
      {splitWords(children, { value: 0 })}
    </Tag>
  );
}
