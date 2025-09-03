import { useMediaQuery } from "react-responsive";
import { FetchTopFilms } from "../../ui/TopFilms/FetchTopFilms";
import { Footer } from "../../ui/Footer/Footer";
import { Suspense, useCallback, useState } from "react";
import React from "react";

const HeaderMobile = React.lazy(() => import("../../ui/Header/HeaderMobile"))
const Header = React.lazy(() => import("../../ui/Header/Header"))
const FetchRecommended = React.lazy(() => import('../../ui/Recommended/FetchRecommended'))

export const Home = () => {
  const isSmall = useMediaQuery({ maxWidth: "750px" });
  const [showFooter, setShowFooter] = useState(false);
  const [isRecommendedRendered, setIsRecommendedRendered] = useState(false);

  const handleOnRender = useCallback(() => setIsRecommendedRendered(true), []);
  const handleOnRenderFooter = useCallback(() => setShowFooter(true), []);

  return (
    <>

      <Suspense>
        {isSmall ? <HeaderMobile /> : <Header />}
      </Suspense>
      <main className="main">
        <Suspense>
          <FetchRecommended onRendered={handleOnRender} />
        </Suspense>
        {isRecommendedRendered && (
          <FetchTopFilms onRendered={handleOnRenderFooter} />
        )}
      </main>
      {showFooter && <Footer />}
    </>
  );
};