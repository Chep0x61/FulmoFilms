import YoutubeCustomVideo from "./YoutubeCustomVideo";
import "./Hero.css";

const Hero = () => {
    return (
        <div className="hero-stage mt-16 lg:mt-0">
            <div className="hero-video">
                <YoutubeCustomVideo
                    title="Mathis Lunot's showreel"
                    videoId="kM1-kJn8eZc"
                    autoplay={true}
                    loop={true}
                    muted={true}
                    title_layout={false}
                    quality="hd1080"
                />
            </div>
        </div>
    );
}

export default Hero;
