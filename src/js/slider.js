import Swiper from '../../node_modules/swiper';
import { Navigation } from '../../node_modules/swiper/modules';

const swiper = new Swiper('.project-slider', {
    modules: [Navigation],
    navigation: {
        nextEl: '.project-slider__button-next',
        prevEl: '.project-slider__button-prev'
    },
});
