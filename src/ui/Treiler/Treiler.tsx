import type { FC } from "react";
import './style.css'

type TreilerProps = {
    treilerUrl: string;
    onClose: () => void;
};

const isYouTubeUrl = (url: string) => {
    return /youtube\.com|youtu\.be/.test(url);
};

const getYouTubeEmbedUrl = (url: string) => {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/);
    return match ? `https://www.youtube.com/embed/${match[1]}` : null;
};

const Treiler: FC<TreilerProps> = ({ treilerUrl, onClose }) => {
    const youTubeEmbed = isYouTubeUrl(treilerUrl) ? getYouTubeEmbedUrl(treilerUrl) : null;

    return (
        <div className="treiler__overlay flex"  onClick={onClose}>
            <div className="treiler__content">
                <div className="treiler">
                    {youTubeEmbed ? (
                        <iframe
                            src={youTubeEmbed}
                            title="YouTube video"
                            width="100%"
                            height="500"
                            allow="autoplay; encrypted-media"
                            allowFullScreen
                        ></iframe>
                    ) : (
                        <video controls autoPlay width="100%">
                            <source src={treilerUrl} type="video/mp4" />
                            Ваш браузер не поддерживает видео.
                        </video>
                    )}
                </div>

                
            </div>
        </div>

    );
};

export default Treiler;