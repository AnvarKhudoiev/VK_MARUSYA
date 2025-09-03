import "./style.css";
import "./media.css";
import HeaderIcon from "/header_icon.svg";
import { Link, useNavigate } from "react-router-dom";
import React, { Suspense, useCallback, useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { Finder } from "../Finder/Finder";
import { preloadImage } from "../../utils/preloadImg";

const Entered = React.lazy(() => import("../Entered/Entered"));
const LoginForm = React.lazy(() => import("../LoginForm/LoginForm"));
const RegistrationForm = React.lazy(
  () => import("../RegistrationForm/RegistrationForm")
);

const Header = React.memo(() => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isRegistred, setIsRegistred] = useState(false);
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    preloadImage(HeaderIcon)
  }, [])

  const navigate = useNavigate()
  const handleMa = useCallback(() => { navigate('/') }, [navigate])

  return (
    <header className="header">
      <div className="container header__container">
        <nav className="nav header__nav flex">
          <img src={HeaderIcon} alt="Marusya icon" className="nav__icon" onClick={handleMa} />
          <ul className="nav__list list-reset flex">
            <li className="nav__item">
              <Link to={"/"} className="nav__item-link">
                Главная
              </Link>
            </li>
            <li className="nav__item">
              <Link to={"/genres"} className="nav__item-link">
                Жанры
              </Link>
            </li>
            <li className={`nav__item nav__item-form`}>
              <Finder />
            </li>
          </ul>

          {isAuthenticated ? (
            <Link
              className="nav__item-link"
              onClick={() => setIsAuthOpen(true)}
              to={"/profile"}
            >
              {user?.surname}
            </Link>
          ) : (
            <button
              className={`btn btn-reset header__btn-auth`}
              onClick={() => setIsAuthOpen(true)}
            >
              Войти
            </button>
          )}
        </nav>
      </div>

      {isAuthenticated === false && <Suspense>
        <LoginForm
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          onRegister={() => {
            setIsAuthOpen(false);
            setIsRegisterOpen(true);
          }}
        />

        <RegistrationForm
          isOpen={isRegisterOpen}
          onClose={() => setIsRegisterOpen(false)}
          onLogin={() => {
            setIsAuthOpen(true);
            setIsRegisterOpen(false);
          }}
          setIsRegistred={setIsRegistred}
        />

        <Entered
          isOpen={isRegistred}
          onClose={() => setIsRegistred(false)}
          onLogin={() => {
            setIsRegistred(false);
            setIsAuthOpen(true);
          }}
        />
      </Suspense>}
    </header>
  );
});


export default Header;