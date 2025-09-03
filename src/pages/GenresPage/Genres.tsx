import { useMediaQuery } from "react-responsive";
import { Footer } from "../../ui/Footer/Footer";
import { GenreList } from "../../ui/GenreList/GenreList";
import React, { Suspense } from "react";

const HeaderMobile = React.lazy(() => import("../../ui/Header/HeaderMobile"))
const Header = React.lazy(() => import("../../ui/Header/Header"))

export const Genres = () => {

  const isSmall = useMediaQuery({ maxWidth: "750px" });

  return (<>
    <Suspense>
      {isSmall ? <HeaderMobile /> : <Header />}
    </Suspense>
    <main className="main">
      <GenreList />
    </main>
    <Footer />
  </>)
}