import "./style.css";
import './media.css';
import { useMutation } from "@tanstack/react-query";
import { logoutUser } from "../../api/User";
import { queryClient } from "../../api/queryClient";
import { useMediaQuery } from "react-responsive";
import { Suspense, useState } from "react";
import { Footer } from "../../ui/Footer/Footer";
import React from "react";

const HeaderMobile = React.lazy(() => import("../../ui/Header/HeaderMobile"))
const Header = React.lazy(() => import("../../ui/Header/Header"))
const FetchSettings = React.lazy(() => import("../../ui/Settings/FetchSettings"))
const FetchFavorites = React.lazy(() => import("../../ui/Favorites/FetchFavorites"))

export const Profile = () => {
  const isSmall = useMediaQuery({ maxWidth: "750px" });
  const [switchTab, setSwitchTab] = useState<"favorites" | "settings">(
    "settings"
  );

  const logoutMutation = useMutation({
    mutationFn: logoutUser,
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      window.location.href = "/";
    },
    onError(error) {
      console.error("Ошибка выхода:", error);
    },
  });

  return (
    <>
      <Suspense>
        {isSmall ? <HeaderMobile /> : <Header />}
      </Suspense>
      <main className="profile__main">
        <section className="profile">
          <div className="container profile__container">
            <h1 className="profile__title section-title">Мой аккаунт</h1>
            <ul className="list-reset profile__list flex">
              <li
                className={`profile__item ${switchTab === "favorites" ? "profile__item--active" : ""
                  }`}
                onClick={() => setSwitchTab("favorites")}
              >
                <span className="profile__favorite">Избранные фильмы</span>
              </li>
              <li
                className={`profile__item ${switchTab === "settings" ? "profile__item--active" : ""
                  }`}
                onClick={() => setSwitchTab("settings")}
              >
                <span className="profile__settings ">Настройка аккаунта</span>
              </li>
            </ul>

            <div className="profiele__content">
              {switchTab === "settings" && (
                <Suspense>
                  <FetchSettings mutate={() => logoutMutation.mutate()} />
                </Suspense>
              )}

              {switchTab === "favorites" && (
                <Suspense>
                  <FetchFavorites />
                </Suspense>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};
