import { useEffect, useRef, useState } from "react";

// بيعرض المحتوى بس لما يقرب من الشاشة، وبيشيله لما تبعد عنه
export default function LazyMount({ children, className = "w-full h-full" }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "200px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {isVisible && children}
    </div>
  );
}
