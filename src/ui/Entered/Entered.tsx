import "./style.css";
import "./media.css";
import AuthMa from "/public/auth__icon-ma.svg";
import CloseIcon from "../../assets/image/auth_ics.svg";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
}

function Entered({ isOpen, onClose, onLogin }: ModalProps) {
  if (!isOpen) return null;
  return (
    <div className="entered__overlay">
      <div className="entered flex">
        <div className="entered__main-content">
          <img src={AuthMa} alt="Marusya icon" className="entered__auth-ma" />
          <div className="entered__text-content">
            <h2 className="entered__title">Регистрация завершена</h2>
            <p className="entered__descr">
              Используйте вашу электронную почту для входа
            </p>
          </div>
          <button className="entered__btn-enter" onClick={onLogin}>
            Войти
          </button>
        </div>
        <img
          src={CloseIcon}
          alt="close icon"
          className="entered__close"
          onClick={onClose}
        />
      </div>
    </div>
  );
}

export default Entered;
