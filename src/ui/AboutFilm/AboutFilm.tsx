import "./style.css";
import React from "react";
import type { FC } from "react";
import {motion} from 'motion/react';
import type { MovieType } from "../../api/Movie";
import { useMediaQuery } from "react-responsive";

type PropsType = {
  data: MovieType;
};

export const AboutFilm: FC<PropsType> = React.memo(({ data }) => {

  const isSmall = useMediaQuery({ maxWidth: "750px" });
  
  return (
    <section className="about">
      <div className="container about__container">
        <div className="about__content">
          {!isSmall && <motion.h2
          initial={{opacity: 0,}}
          whileInView={{opacity: 1, transition: {duration: 1}}}
          className="about__title section-title">О&nbsp;фильме</motion.h2>}
          <ul className="about__list list-reset flex">
           {isSmall ? 
           <>
            <li className="about__item-mob">
              <span className="about__descr-mob about__lang-mob">Язык оригинала</span>
              <span className="about__data-mob">
                {data.language === "en" ? "Английский" : "Русский"}
              </span>
            </li>
            <li className="about__item-mob">
              <span className="about__descr-mob about__budjet-mob">Бюджет</span>
              <span className="about__data-mob">
                {data.budget === null ? "Неизвестно" : data.budget + " $"}
              </span>
            </li>
            <li className="about__item-mob">
              <span className="about__descr-mob about__revenue-mob">Выручка</span>
              <span className="about__data-mob">
                {data.revenue === null ? "Неизвестно" : data.revenue + " $"}
              </span>
            </li>
            <li className="about__item-mob">
              <span className="about__descr-mob about__director-mob">Режиссёр</span>
              <span className="about__data-mob">
                {data.director === null ? "Неизвестно" : data.director}
              </span>
            </li>
            <li className="about__item-mob">
              <span className="about__descr-mob about__production-mob">Продакшен</span>
              <span className="about__data-mob">
                {data.production === null ? "Неизвестно" : data.production}
              </span>
            </li>
            <li className="about__item-mob">
              <span className="about__descr-mob about__awards-mob">Награды</span>
              <span className="about__data-mob">
                {data.awardsSummary === null
                  ? "Неизвестно"
                  : data.awardsSummary}
              </span>
            </li>
           </>
           : 
            <><li className="about__item">
                <span className="about__descr about__lang">Язык оригинала</span>
                <span className="about__data">
                  {data.language === "en" ? "Английский" : "Русский"}
                </span>
              </li><li className="about__item">
                  <span className="about__descr about__budjet">Бюджет</span>
                  <span className="about__data">
                    {data.budget === null ? "Неизвестно" : data.budget + " $"}
                  </span>
                </li><li className="about__item">
                  <span className="about__descr about__revenue">Выручка</span>
                  <span className="about__data">
                    {data.revenue === null ? "Неизвестно" : data.revenue + " $"}
                  </span>
                </li><li className="about__item">
                  <span className="about__descr about__director">Режиссёр</span>
                  <span className="about__data">
                    {data.director === null ? "Неизвестно" : data.director}
                  </span>
                </li><li className="about__item">
                  <span className="about__descr about__production">Продакшен</span>
                  <span className="about__data">
                    {data.production === null ? "Неизвестно" : data.production}
                  </span>
                </li><li className="about__item">
                  <span className="about__descr about__awards">Награды</span>
                  <span className="about__data">
                    {data.awardsSummary === null
                      ? "Неизвестно"
                      : data.awardsSummary}
                  </span>
                </li></>}
          </ul>
        </div>
      </div>
    </section>
  );
});
