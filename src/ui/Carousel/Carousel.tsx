import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/swiper-bundle.css';
import './style.css';
import { Pagination } from 'swiper/modules';
import type { MoviesType } from "../../api/Movie";
import { useNavigate } from "react-router-dom";
import type { FC } from 'react';


type CarouselProps = {
    data: MoviesType
}

export const Carousel: FC<CarouselProps> = ({ data }) => {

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
                className="mySwiper-fav"
            >

                {data.map((item, index) => (
                    <SwiperSlide
                        onClick={() => navigate(`/movie/${encodeURIComponent(item.id)}`)}
                        key={index}
                        className='swiperSlide-fav'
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