import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import YoutubeCustomVideo from "../Components/YoutubeCustomVideo";

const projects = [
    { title: "InvestInn Commercial", videoId: "miAZaf3hrSQ" },
    { title: "THE BEAUTY OF TIME", videoId: "kktcF5dUcXA" },
    { title: "OH CANADA: A Montréal Cinematic Journey", videoId: "v6zdFrVf_VQ" },
];

const Projects = () => {
    return (
        <div>
            <Navbar />
            <main className="mx-auto w-full max-w-screen-2xl px-5 py-10 sm:px-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3">
                    {projects.map((project) => (
                        <YoutubeCustomVideo
                            key={project.videoId}
                            title={project.title}
                            videoId={project.videoId}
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

export default Projects;
