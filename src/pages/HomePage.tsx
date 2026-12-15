import { lazy, Suspense, useEffect } from "react";
import { profile } from "../data/profile";
import { setDocumentMeta } from "../utils/documentMeta";

const CharacterModel = lazy(() => import("../components/Character"));
const MainContainer = lazy(() => import("../components/MainContainer"));

const HomePage = () => {
  useEffect(() => {
    setDocumentMeta(
      `${profile.fullName} — Full-Stack Developer`,
      profile.shortDescription
    );
  }, []);

  return (
    <Suspense>
      <MainContainer>
        <Suspense>
          <CharacterModel />
        </Suspense>
      </MainContainer>
    </Suspense>
  );
};

export default HomePage;
