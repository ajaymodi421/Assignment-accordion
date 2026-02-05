import { useState } from "react";

const items = [
  {
    title: "What is React?",
    content: "React is a front end javascript framework",
  },
  {
    title: "Why use React?",
    content: "React is a favorite JS library among engineers",
  },
  {
    title: "How do you use React?",
    content: "You use React by creating components",
  },
];

export default function Accordion() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleHandle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div
      style={{
        width: "400px",
        margin: "auto",
      }}
    >
      {items.map((item, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ccc",
            marginBottom: "10px",
          }}
        >
          <div
            onClick={() => toggleHandle(index)}
            style={{
              padding: "10px",
              background: "black",
              fontWeight: "bold",
            }}
          >
            {item.title}
          </div>
          {activeIndex === index && (
            <div style={{ padding: "10px" }}>{item.content}</div>
          )}
        </div>
      ))}
    </div>
  );
}
