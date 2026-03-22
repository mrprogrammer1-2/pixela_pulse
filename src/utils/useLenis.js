import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";

export default function useLenis() {
  useEffect(() => {
    const lenis = new Lenis();

    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
      lenis.destroy();
    };
  }, []);
}
