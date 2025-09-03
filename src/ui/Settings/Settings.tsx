import type { FC } from "react";
import { Loader } from "../Loader";
import EmailIcon from '../../assets/image/settings-email.png'
import "./style.css";

type UserType = {
  name: string;
  surname: string;
  email: string;
};

type SettingsProps = {
  data?: UserType;
  mutate?: () => void;
  isPending?: boolean;
};

export const Settings: FC<SettingsProps> = ({ data, mutate, isPending }) => {
  const fullName = `${data?.name} ${data?.surname}`;
  const initials = fullName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <ul className="list-reset settings__list flex">
      <li className="settings__item flex">
        <span className="settings__item-avatar">{initials}</span>
        <div className="settings__item-about">
          <span className="settings__item-initials">Имя Фамилия</span>
          <h4 className="settings__item-dots section-title">{fullName}</h4>
        </div>
      </li>
      <li className="settings__item flex">
        <div className="avatar">
          <img src={EmailIcon} alt="Email" className="avatar-img" />
        </div>
        <div className="settings__item-about">
          <span className="settings__item-initials">Электронная почта</span>
          <h4 className="settings__item-dots section-title">{data?.email}</h4>
        </div>
      </li>
      <li className="settings__item">
        <button
          onClick={mutate}
          disabled={isPending}
          className="btn btn-reset settings__btn"
        >
          {isPending ? <Loader size={10} /> : "Выйти из аккаунта"}
        </button>
      </li>
    </ul>
  );
};
