import React, { useRef, useState } from 'react';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import HomeSectionCard from './HomeSectionCard';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';

const responsive = {
    0: { items: 1 },
    568: { items: 2 },
    1024: { items: 5.25 },
};

export const HomeSectionCarousel = ({ title, cardsData }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const carouselRef = useRef(null);

    const items = cardsData.slice(0, 10).map((data) => (
    <HomeSectionCard
        key={data.id}
        image={data.imageUrl}
        title={data.title}
        description={data.description}
    />
));

    const handlePrev = () => {
        carouselRef.current?.slidePrev();
    };

    const handleNext = () => {
        carouselRef.current?.slideNext();
    };

    return (
        <div className="p-8 bg-gray-100">
            <h2 className="text-xl font-bold mb-4">{title}</h2>
            <div className="relative flex items-center justify-center w-full overflow-hidden">
                {activeIndex > 0 && (
                    <button
                        onClick={handlePrev}
                        className="absolute left-0 top-1/2 transform -translate-y-1/2 z-50 bg-white rounded-full p-2 shadow-md"
                    >
                        <KeyboardArrowLeftIcon />
                    </button>
                )}
                <AliceCarousel
                    ref={carouselRef}
                    mouseTracking
                    items={items}
                    responsive={responsive}
                    disableDotsControls
                    disableButtonsControls
                    activeIndex={activeIndex}
                    onSlideChanged={({ item }) => setActiveIndex(item)}
                />
                {activeIndex < items.length - 5 && (
                    <button
                        onClick={handleNext}
                        className="absolute right-0 top-1/2 transform -translate-y-1/2 z-50 bg-white rounded-full p-2 shadow-md"
                    >
                        <KeyboardArrowRightIcon />
                    </button>
                )}
            </div>
        </div>
    );
};