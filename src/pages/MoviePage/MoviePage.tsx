import { useMediaQuery } from "react-responsive";

import { Recommended } from "../../ui/Recommended/Recommended";
import type { MovieType } from "../../api/Movie";
import type { FC } from "react";
import { Footer } from "../../ui/Footer/Footer";
import { AboutFilm } from "../../ui/AboutFilm/AboutFilm";
import React, { Suspense } from "react";

const HeaderMobile = React.lazy(() => import("../../ui/Header/HeaderMobile"))
const Header = React.lazy(() => import("../../ui/Header/Header"))

type Props = {
  data: MovieType;
};

export const MoviePapge: FC<Props> = ({ data }) => {
  const isSmall = useMediaQuery({ maxWidth: "750px" });
  return (
    <>
      <Suspense>
        {isSmall ? <HeaderMobile /> : <Header />}
      </Suspense>
      <main className="main">
        <Recommended data={data} isOnMoviePage={true} />
        <AboutFilm data={data} />
      </main>
      <Footer />
    </>
  );
};
