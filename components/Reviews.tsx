import React, { useState, useEffect, useRef, useCallback } from 'react';
import { REVIEWS } from '../constants';
import { Review } from '../types';
import StarIcon from './icons/StarIcon';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// This card is now specifically for the mobile carousel and includes active state styling
const ReviewCard: React.FC<{ review: Review; index: number; isActive: boolean; cardRef: (el: HTMLDivElement | null) => void; }> = ({ review, index, isActive, cardRef }) => (
  <div 
    ref={cardRef}
    className={`glass-card rounded-lg p-6 flex flex-col w-[85%] sm:w-4/5 flex-shrink-0 snap-center transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] border-t ${isActive ? 'transform scale-[1.02] border-cyan-400/80 shadow-lg shadow-cyan-500/10 opacity-100' : 'border-transparent opacity-60 scale-95'}`}
    role="group"
    aria-label={`Testimonial from ${review.name}`}
    >
    <div className="flex items-center mb-4">
        <img
            src={`https://randomuser.me/api/portraits/men/${index + 1}.jpg`}
            alt={`Profile picture of ${review.name}`}
            className="h-10 w-10 rounded-full mr-3 object-cover border-2 border-cyan-400/30"
        />
        <div>
            <p className="font-bold text-white">{review.name}</p>
            <div className="flex items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} className={`h-4 w-4 ${i < review.rating ? 'text-cyan-400' : 'text-gray-600'}`} />
                ))}
            </div>
        </div>
    </div>
    <p className="text-gray-300 italic flex-grow">"{review.text}"</p>
    <div className="mt-4 pt-4 border-t border-white/10 text-right">
      <p className="text-sm text-gray-400">{review.status} - {review.date}</p>
    </div>
  </div>
);

// This is the original static card for the desktop view
const DesktopReviewCard: React.FC<{ review: Review; index: number }> = ({ review, index }) => (
    <div className="glass-card rounded-lg p-6 flex flex-col h-full">
      <div className="flex items-center mb-4">
          <img
              src={`https://randomuser.me/api/portraits/men/${index + 1}.jpg`}
              alt={`Profile picture of ${review.name}`}
              className="h-10 w-10 rounded-full mr-3 object-cover border-2 border-cyan-400/30"
          />
          <div>
              <p className="font-bold text-white">{review.name}</p>
              <div className="flex items-center">
                  {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon key={i} className={`h-4 w-4 ${i < review.rating ? 'text-cyan-400' : 'text-gray-600'}`} />
                  ))}
              </div>
          </div>
      </div>
      <p className="text-gray-300 italic flex-grow">"{review.text}"</p>
      <div className="mt-4 pt-4 border-t border-white/10 text-right">
        <p className="text-sm text-gray-400">{review.status} - {review.date}</p>
      </div>
    </div>
  );


const Reviews: React.FC = () => {
    const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
    const carouselRef = useRef<HTMLDivElement>(null);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(true);

    useEffect(() => {
        cardRefs.current = cardRefs.current.slice(0, REVIEWS.length);
    
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting && entry.intersectionRatio >= 0.7) {
                const index = cardRefs.current.findIndex(ref => ref === entry.target);
                if (index !== -1) {
                  setActiveCardIndex(index);
                }
              }
            });
          },
          {
            root: carouselRef.current,
            rootMargin: '0px',
            threshold: 0.7,
          }
        );
    
        const currentRefs = cardRefs.current;
        currentRefs.forEach(ref => {
          if (ref) {
            observer.observe(ref);
          }
        });
    
        return () => {
            currentRefs.forEach(ref => {
            if (ref) {
              observer.unobserve(ref);
            }
          });
        };
      }, []);

    const checkScrollButtons = useCallback(() => {
        if (carouselRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
            setCanScrollPrev(scrollLeft > 5); // Add tolerance
            setCanScrollNext(scrollLeft < scrollWidth - clientWidth - 5); // Add tolerance
        }
    }, []);

    useEffect(() => {
        const carouselElement = carouselRef.current;
        if (carouselElement) {
            checkScrollButtons();
            carouselElement.addEventListener('scroll', checkScrollButtons, { passive: true });
            window.addEventListener('resize', checkScrollButtons);
            return () => {
                carouselElement.removeEventListener('scroll', checkScrollButtons);
                window.removeEventListener('resize', checkScrollButtons);
            };
        }
    }, [checkScrollButtons]);

    const scroll = (direction: 'prev' | 'next') => {
        if (carouselRef.current) {
            const cardElement = carouselRef.current.children[0] as HTMLElement;
            if (!cardElement) return;

            const cardWidth = cardElement.offsetWidth;
            const gap = 16; // Corresponds to gap-4
            const scrollAmount = cardWidth + gap;

            carouselRef.current.scrollBy({
                left: direction === 'next' ? scrollAmount : -scrollAmount,
                behavior: 'smooth',
            });
        }
    };


  return (
    <section>
      <div className="container mx-auto px-6 sm:px-6 lg:px-8">
        <div className="luminous-line mb-12"></div>
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">Client Testimonials</h2>
          <p className="text-gray-400 mt-2">Hear what our clients have to say about the future of grooming.</p>
          <div className="mt-4 w-24 h-1 mx-auto bg-magenta-500" style={{background: '#FF00FF'}}></div>
        </div>

        {/* Desktop Grid View - Unchanged */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <DesktopReviewCard key={index} review={review} index={index} />
          ))}
        </div>

        {/* Mobile Swipeable Carousel View */}
        <div className="relative md:hidden">
            {canScrollPrev && (
              <button 
                  onClick={() => scroll('prev')}
                  aria-label="Previous testimonial"
                  className="absolute top-1/2 -translate-y-1/2 left-0 z-10 p-2 glass-card rounded-full border border-cyan-500/30 text-cyan-400 hover:bg-cyan-900/50 hover:border-cyan-500/80 transition-all duration-300"
              >
                  <ChevronLeft className="h-6 w-6" />
              </button>
            )}
            <div 
                ref={carouselRef}
                className="flex items-center overflow-x-auto snap-x snap-mandatory scroll-smooth py-8 -mx-6 px-6 gap-4" 
                style={{ scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch' }}
                role="region"
                aria-label="Customer testimonials carousel"
            >
                {REVIEWS.map((review, index) => (
                    <ReviewCard
                        key={index}
                        review={review}
                        index={index}
                        isActive={activeCardIndex === index}
                        cardRef={el => cardRefs.current[index] = el}
                    />
                ))}
            </div>
             {canScrollNext && (
              <button 
                  onClick={() => scroll('next')}
                  aria-label="Next testimonial"
                  className="absolute top-1/2 -translate-y-1/2 right-0 z-10 p-2 glass-card rounded-full border border-cyan-500/30 text-cyan-400 hover:bg-cyan-900/50 hover:border-cyan-500/80 transition-all duration-300"
              >
                  <ChevronRight className="h-6 w-6" />
              </button>
            )}
        </div>

        <div className="luminous-line mt-12"></div>
      </div>
    </section>
  );
};

export default Reviews;