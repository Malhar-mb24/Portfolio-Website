import { PropsWithChildren, useEffect, useState } from "react";
import Loading from "../components/Loading";
import { LoadingContext, LoadingType } from "./loadingContext";

function isHomePath(): boolean {
  if (typeof window === "undefined") return true;
  return window.location.pathname === "/";
}

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  const [isLoading, setIsLoading] = useState<boolean>(() => isHomePath());
  const [loading, setLoading] = useState(0);

  const value: LoadingType = {
    isLoading,
    setIsLoading,
    setLoading,
  };

  useEffect(() => {
    if (!isHomePath()) {
      document.body.style.overflowY = "auto";
      document.body.style.backgroundColor = "#070a09";
      const mainEl = document.getElementsByTagName("main")[0];
      if (mainEl) {
        mainEl.classList.add("main-active");
      }
    }
  }, []);

  return (
    <LoadingContext.Provider value={value}>
      {isLoading && <Loading percent={loading} />}
      <main className="main-body">{children}</main>
    </LoadingContext.Provider>
  );
};
