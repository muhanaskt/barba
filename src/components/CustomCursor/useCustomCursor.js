import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function useCustomCursor() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    gsap.set(cursor, { xPercent: -50, yPercent: -50 });
    gsap.set(follower, { xPercent: -50, yPercent: -50 });

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let followerX = 0;
    let followerY = 0;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (gsap.getProperty(cursor, 'opacity') === 0) {
        gsap.to([cursor, follower], { opacity: 1, duration: 0.3 });
      }
    };

    const render = () => {
      cursorX += (mouseX - cursorX) * 0.5;
      cursorY += (mouseY - cursorY) * 0.5;
      followerX += (mouseX - followerX) * 0.15;
      followerY += (mouseY - followerY) * 0.15;

      gsap.set(cursor, { x: cursorX, y: cursorY });
      gsap.set(follower, { x: followerX, y: followerY });
      requestAnimationFrame(render);
    };

    const onMouseEnter = () => {
      cursor.classList.add('cursor--active');
      follower.classList.add('cursor-follower--active');
    };
    const onMouseLeave = () => {
      cursor.classList.remove('cursor--active');
      follower.classList.remove('cursor-follower--active');
    };

    const attachHoverEvents = () => {
      const interactiveEls = document.querySelectorAll('a, button, input, textarea, .interactive');
      interactiveEls.forEach((el) => {
        el.addEventListener('mouseenter', onMouseEnter);
        el.addEventListener('mouseleave', onMouseLeave);
      });
    };

    const observer = new MutationObserver(() => {
      document.querySelectorAll('a, button, input, textarea, .interactive').forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mouseleave', onMouseLeave);
      });
      attachHoverEvents();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('mousemove', onMouseMove);
    requestAnimationFrame(render);
    attachHoverEvents();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      observer.disconnect();
      document.querySelectorAll('a, button, input, textarea, .interactive').forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mouseleave', onMouseLeave);
      });
    };
  }, []);

  return { cursorRef, followerRef };
}
