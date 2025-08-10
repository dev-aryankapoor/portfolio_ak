'use client';
import { useRef, useState, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const SlantShapes = () => {
  // DOM refs
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const buttonRef = useRef(null);

  // Timeline ref
  const timelineRef = useRef();

  //Condition Rendering
  const [isVisible, setIsVisible] = useState(true);

  //Scroll Bar Hiding
  useEffect(() => {
  if (isVisible) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'auto';
  }
  return () => {
    // Clean up just in case
    document.body.style.overflow = 'auto';
  };
}, [isVisible]);

  useGSAP(() => {
    // Setup GSAP timeline without overwriting DOM refs
    timelineRef.current = gsap.timeline({ paused: true })
      .to(leftRef.current, {
        x: '-100%',
        duration: 1.5,
        ease: 'power2.inOut',
      })
      .to(rightRef.current, {
        x: '100%',
        duration: 1.5,
        ease: 'power2.inOut',
      }, '<')
      .to(buttonRef.current, {
        y: window.innerHeight+300,
        duration: 1.2,
        rotation: 25,
        scale: 0.2,
        ease: 'power2.in',
        onComplete: () => {
          setIsVisible(false); // Hide the button after animation
        }
    }, '<');
  }, []);

  const handleClick = () => {
    timelineRef.current?.play();
  };

  return (
    <section>
    {isVisible && (
        <>
            {/* Slant panels */}
            <div className="fixed inset-0 flex z-[999]">
                <div
                ref={leftRef}
                className="absolute inset-y-0 left-0 w-3/4 bg-gray-900 clip-left z-10"
                />
                <div
                ref={rightRef}
                className="absolute inset-y-0 right-0 w-1/2 bg-gray-900 clip-right z-10"
                />
            </div>

            {/* Button */}
            <div className="absolute inset-0 z-[999] flex items-center justify-center">
                <button
                onClick={handleClick}
                className="bg-white text-black px-6 py-3 rounded-lg font-bold hover:bg-gray-200 transition"
                ref={buttonRef}
                >
                Click Here
                </button>
            </div>
        </>
    )}
    </section>
  );
};

export default SlantShapes;
