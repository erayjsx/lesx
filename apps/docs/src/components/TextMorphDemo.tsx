import { useState } from "react";
import { TextMorph } from "torph/react";
import { Button } from "lesx-ui/react/button";
import "./TextMorphDemo.css";

const phrases = [
  "One system. Every framework.",
  "Shared styles. Native behavior.",
  "Clear interfaces. Smooth transitions.",
];

export default function TextMorphDemo() {
  const [index, setIndex] = useState(0);

  return (
    <div className="text-morph-demo">
      <TextMorph
        as="p"
        className="text-morph-phrase"
        duration={500}
        ease="cubic-bezier(0.19, 1, 0.22, 1)"
        locale="en"
        respectReducedMotion
      >
        {phrases[index]}
      </TextMorph>
      <Button
        variant="quiet"
        size="sm"
        onClick={() => setIndex((current) => (current + 1) % phrases.length)}
      >
        Change text
      </Button>
    </div>
  );
}
