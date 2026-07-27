import React from 'react';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import { MainCarouselData } from '../../data/MainCarouselData';

const items = MainCarouselData.map((data, index) => (
    <div className=" mx-auto px-4 py-6" data-value={index + 1}>
        <img src={data.image} alt={`Slide ${index + 1}`} className="w-full aspect-ratio object-cover rounded-2xl shadow-lg" />
    </div>
)); 

const MainCarousel = () => (
    <AliceCarousel
        autoPlay
        autoPlayStrategy="none"
        autoPlayInterval={1000}
        animationDuration={1000}
        animationType="fadeout"
        infinite
        touchTracking={false}
        disableButtonsControls
        items={items}
    />
);

export default MainCarousel;