import { useId, useState } from "react";
import animalsData from "../Data/animalsData";
import architectureData from "../Data/architectureData";
import eventsData from "../Data/eventsData";
import landscapesData from "../Data/landscapesData";
import othersData from "../Data/othersData";
import portraitsData from "../Data/portraitsData";

import AnimalsGrid from "./Photography/AnimalsGrid";
import ArchitectureGrid from "./Photography/ArchitectureGrid";
import EventsGrid from "./Photography/EventsGrid";
import LandscapesGrid from "./Photography/Landscapes";
import PortraitsGrid from "./Photography/Portraits";
import OthersGrid from "./Photography/OthersGrid";

import LazyImage from "./LazyImage";

const categories = [
    "Animals",
    "Architecture",
    "Events",
    "Landscapes",
    "Portraits",
    "Others",
];
const categoryOptions = ["All", ...categories];

const photosByCategory = {
    Animals: animalsData,
    Architecture: architectureData,
    Events: eventsData,
    Landscapes: landscapesData,
    Portraits: portraitsData,
    Others: othersData,
};
const allPhotos = Object.values(photosByCategory).flat();

/*
 * Shuffle by Mikolaj Dobrucki
 * Source: https://www.svgrepo.com/svg/347939/shuffle/
 * License: MIT — https://www.svgrepo.com/page/licensing/#MIT
 * Author/source: https://github.com/mikolajdobrucki/ikonate
 */
const ShuffleIcon = (props) => {
    const id = useId();

    return (
        <svg
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="square"
            strokeLinejoin="miter"
            fill="none"
            aria-hidden="true"
            focusable="false"
            {...props}
        >
            <title id={`${id}-title`}>Shuffle</title>
            <path d="M21 16.0399H17.7707C15.8164 16.0399 13.9845 14.9697 12.8611 13.1716L10.7973 9.86831C9.67384 8.07022 7.84196 7 5.88762 7L3 7" />
            <path d="M21 7H17.7707C15.8164 7 13.9845 8.18388 12.8611 10.1729L10.7973 13.8271C9.67384 15.8161 7.84196 17 5.88762 17L3 17" />
            <path d="M19 4L22 7L19 10" />
            <path d="M19 13L22 16L19 19" />
        </svg>
    );
};

const ShuffleHint = () => (
    <div className="mb-8 flex justify-center md:mb-10">
        <p className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-[#F97316]/25 bg-[#F97316]/[0.06] px-4 py-2 text-sm font-medium tracking-wide text-white/80 sm:text-base">
            <ShuffleIcon className="block h-5 w-5 shrink-0 text-[#F97316]" />
            <span className="block leading-5">Select a category to shuffle its photos.</span>
        </p>
    </div>
);

const shufflePhotos = (photos) => {
    const uniquePhotos = Array.from(
        new Map(
            photos.map((photo) => [
                `${photo.category}/ML_${photo.id}.jpg`,
                photo,
            ])
        ).values()
    );
    const shuffledPhotos = [...uniquePhotos];

    for (let index = shuffledPhotos.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [shuffledPhotos[index], shuffledPhotos[randomIndex]] = [
            shuffledPhotos[randomIndex],
            shuffledPhotos[index],
        ];
    }

    return shuffledPhotos;
};

const PhotographyGrid = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [shuffledPhotos, setShuffledPhotos] = useState(() => ({
        All: shufflePhotos(allPhotos),
    }));

    const selectCategory = (categoryName) => {
        setSelectedCategory(categoryName);
        setShuffledPhotos((currentPhotos) => ({
            ...currentPhotos,
            [categoryName]: shufflePhotos(
                categoryName === "All" ? allPhotos : photosByCategory[categoryName]
            ),
        }));
    };

    return (
        <main className="mx-auto max-w-screen-xl px-5 py-12 sm:px-8 lg:py-16">
            <div
                role="group"
                aria-label="Filter photos by category"
                className="mb-4 flex justify-start gap-5 overflow-x-auto border-b border-white/10 scrollbar-hide md:justify-center"
            >
                {categoryOptions.map((categoryName) => {
                    const isSelected = selectedCategory === categoryName;

                    return (
                        <button
                            key={categoryName}
                            onClick={() => selectCategory(categoryName)}
                            aria-pressed={isSelected}
                            className={`group relative shrink-0 px-1 py-3 text-xs font-medium uppercase tracking-[0.14em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F97316] sm:text-sm ${
                                isSelected
                                    ? "text-[#F97316]"
                                    : "text-white/55 hover:text-white"
                            }`}
                        >
                            {categoryName}
                            <span
                                aria-hidden="true"
                                className={`absolute inset-x-0 bottom-0 h-0.5 transition-colors ${
                                    isSelected
                                        ? "bg-[#F97316]"
                                        : "bg-transparent group-hover:bg-white/30"
                                }`}
                            />
                        </button>
                    );
                })}
            </div>
            <ShuffleHint />
            <div className="grid w-full grid-cols-1 gap-1 sm:grid-cols-2 md:gap-2 xl:grid-cols-3 [&>div]:overflow-hidden [&>div]:bg-white/[0.04] [&>div>img]:transition-transform [&>div>img]:duration-500 2xl:[&>div:hover>img]:scale-105">
                {selectedCategory === "All" ? (
                    <>
                        {shuffledPhotos.All.map((photo) => (
                            <LazyImage
                                key={`${photo.category}-${photo.id}`}
                                src={`/photography/thumbnails/${photo.category}/ML_${photo.id}.jpg`}
                                alt={photo.alt}
                                orientation={photo.orientation}
                                blur={photo.blurhash}
                                modal={true}
                            />
                        ))}
                    </>
                ) : selectedCategory === "Animals" ? (
                    <AnimalsGrid photos={shuffledPhotos.Animals} />
                ) : selectedCategory === "Architecture" ? (
                    <ArchitectureGrid photos={shuffledPhotos.Architecture} />
                ) : selectedCategory === "Events" ? (
                    <EventsGrid photos={shuffledPhotos.Events} />
                ) : selectedCategory === "Landscapes" ? (
                    <LandscapesGrid photos={shuffledPhotos.Landscapes} />
                ) : selectedCategory === "Portraits" ? (
                    <PortraitsGrid photos={shuffledPhotos.Portraits} />
                ) : selectedCategory === "Others" ? (
                    <OthersGrid photos={shuffledPhotos.Others} />
                ) : (
                    <>
                        {"No content selected for " + selectedCategory}
                    </>
                )}
            </div>
        </main>
    );
};

export default PhotographyGrid;
