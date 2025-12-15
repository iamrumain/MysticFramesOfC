import { useEffect, useState } from "react";

const TypingText = ({ text, speed = 60 }) => {
  const [output, setOutput] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setOutput((prev) => prev + text[index]);
        setIndex(index + 1);
      }, speed + Math.random() * 40); // natural typing feel

      return () => clearTimeout(timeout);
    }
  }, [index, text, speed]);

  return <span>{output}</span>;
};

export default TypingText;
