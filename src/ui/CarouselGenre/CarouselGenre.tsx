import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/swiper-bundle.css';
import './styleGenre.css';
import { Pagination } from 'swiper/modules';
import { useNavigate } from "react-router-dom";
import type { FC } from 'react';
import type { MoviesType } from '../../api/Movie';



type CarouselProps = {
    data: MoviesType
}

export const CarouselGenre: FC<CarouselProps> = ({ data }) => {

    const navigate = useNavigate();

    return (
        <>
            <Swiper
                slidesPerView={'auto'}
                spaceBetween={50}
                pagination={{
                    clickable: true,
                }}
                modules={[Pagination]}
                className="mySwiper-genre"
            >

                {data.map((item, index) => (
                    <SwiperSlide
                        onClick={() => navigate(`/movie/${encodeURIComponent(item.id)}`)}
                        key={index}
                    >
                        <div className="slide-card">
                            <img src={item.posterUrl ?? ''} alt={item.title} />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </>

    )
}