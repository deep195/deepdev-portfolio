import { Fragment } from "react";

/** Keeps hyphenated words such as "property-tax" on one line. */
export default function Unbroken({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      {word.includes("-") ? <span className="whitespace-nowrap">{word}</span> : word}
    </Fragment>
  ));
}
