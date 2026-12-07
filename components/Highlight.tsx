// Highlights institutions, places and the journal name inside running text, in the accent colour
// (like the linked institution names on classic academic homepages).
import { Fragment } from "react";

// Longest names first, so "Government College of Technology, Railway Road" wins over its shorter form.
const TERMS = [
  "Naseem Ijaz Memorial College of Health Sciences",
  "Government College of Technology, Railway Road",
  "Government College of Technology",
  "Government College University",
  "Elite High School",
  "University of the Punjab",
  "Virtual University of Pakistan",
  "Al-Adwā",
  "Lahore",
  "Pakistan(?! Studies)", // the country, not the subject "Pakistan Studies"
];

const PATTERN = new RegExp(`(${TERMS.join("|")})`, "g");

export default function Highlight({ text }: { text: string }) {
  const parts = text.split(PATTERN);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="hl">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}
