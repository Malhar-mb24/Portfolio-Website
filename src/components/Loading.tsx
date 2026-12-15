import { useEffect, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/loadingContext";
import { heroContent } from "../data/hero";

import Marquee from "react-fast-marquee";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    if (percent < 100) return;

    let innerTimer: ReturnType<typeof setTimeout> | undefined;
    const outerTimer = setTimeout(() => {
      setLoaded(true);
      innerTimer = setTimeout(() => {
        setIsLoaded(true);
      }, 1000);
    }, 600);

    return () => {
      clearTimeout(outerTimer);
      if (innerTimer !== undefined) {
        clearTimeout(innerTimer);
      }
    };
  }, [percent]);

  useEffect(() => {
    if (!isLoaded) return;

    let isCancelled = false;
    let finishTimer: ReturnType<typeof setTimeout> | undefined;

    import("./utils/initialFX").then((module) => {
      if (isCancelled) return;
      setClicked(true);
      finishTimer = setTimeout(() => {
        if (isCancelled) return;
        if (module.initialFX) {
          module.initialFX();
        }
        setIsLoading(false);
      }, 900);
    });

    return () => {
      isCancelled = true;
      if (finishTimer !== undefined) {
        clearTimeout(finishTimer);
      }
    };
  }, [isLoaded, setIsLoading]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <>
      <div className="loading-header">
        <a href="/#" className="loader-title" data-cursor="disable">
          {heroContent.brand}
        </a>
        <div className={`loaderGame ${clicked && "loader-out"}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div className="loading-screen">
        <div className="loading-marquee">
          <Marquee>
            <span> {heroContent.roles[0]}</span>{" "}
            <span>{heroContent.roles[1]}</span>
            <span> {heroContent.roles[0]}</span>{" "}
            <span>{heroContent.roles[1]}</span>
          </Marquee>
        </div>
        <div
          className={`loading-wrap ${clicked && "loading-clicked"}`}
          onMouseMove={(e) => handleMouseMove(e)}
        >
          <div className="loading-hover"></div>
          <div className={`loading-button ${loaded && "loading-complete"}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{percent}%</span>
                </div>
              </div>
              <div className="loading-box"></div>
            </div>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;
