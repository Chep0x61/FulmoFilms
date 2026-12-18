import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import YoutubeCustomVideo from "../Components/YoutubeCustomVideo";

const commercials = [
    { title: "THE BEAUTY OF TIME - Fake ZENITH Commercial", videoId: "kktcF5dUcXA" },
    { title: "InvestInn Commercial", videoId: "YDd7AQpPca4" },
];

const Commercials = () => {
    return (
        <div>
            <Navbar />
            <main className="mx-auto w-full max-w-screen-2xl px-5 py-10 sm:px-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3">
                    {commercials.map((commercial) => (
                        <YoutubeCustomVideo
                            key={commercial.videoId}
                            title={commercial.title}
                            videoId={commercial.videoId}
                            autoplay={false}
                            loop={false}
                            muted={false}
                            title_layout={false}
                            quality="hd1080"
                            responsive
                        />
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Commercials;
