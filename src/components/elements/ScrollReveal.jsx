import { useEffect, useRef, useState } from 'react';

/**
 * ScrollReveal Component
 * Wraps elements to animate them into view when they enter the viewport using IntersectionObserver.
 *
 * Props:
 * - children: React elements to animate
 * - className: Additional CSS class names
 * - variant: Animation variant ('fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'scale' | 'fade')
 * - threshold: Intersection observer threshold (0 to 1)
 * - rootMargin: Intersection observer margin (e.g. '0px 0px -50px 0px')
 * - delay: Transition delay (e.g. '100ms' or '0.2s')
 * - duration: Transition duration (e.g. '800ms' or '0.8s')
 */
function ScrollReveal({
  children,
  className = '',
  variant = 'fade-up',
  threshold = 0.1,
  rootMargin = '0px 0px -40px 0px',
  delay,
  duration,
  as: Component = 'div',
  ...props
}) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin }
    );

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold, rootMargin]);

  const style = {};
  if (delay) style.transitionDelay = delay;
  if (duration) style.transitionDuration = duration;

  return (
    <Component
      ref={domRef}
      className={`scroll-reveal scroll-reveal--${variant} ${isVisible ? 'is-visible' : ''} ${className}`}
      style={style}
      {...props}
    >
      {children}
    </Component>
  );
}

export default ScrollReveal;
