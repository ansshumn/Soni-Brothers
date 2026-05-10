import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, X, Heart, Star, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const fallbackStories = [
  {
    name: 'Virda',
    review: "A big shout out to you guys for improving my hubby's gifting tastes. Completely in love with my ring!",
    image: '/images/gold_ring_1.jpg', 
  },
  {
    name: 'Harshika',
    review: "Never thought buying jewellery would be this easy, thanks for helping make my mom's birthday special.",
    image: '/images/gold_necklace_1.jpg',
  },
  {
    name: 'Priya',
    review: "Gifted these earrings to my sister on her wedding and she loved them! I am obsessed with buying gifts from Soni Brothers.",
    image: '/images/gold_earring_1.jpg',
  }
];

export default function CustomerStories() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [stories, setStories] = useState<any[]>(fallbackStories);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newStory, setNewStory] = useState({ name: '', review: '' });

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/reviews');
        const data = await res.json();
        
        if (res.ok && data.reviews && data.reviews.length > 0) {
          const formatted = data.reviews.map((r: any) => ({
            name: r.user?.name || 'Customer',
            review: r.comment,
            image: (r.images && r.images.length > 0) ? r.images[0] 
                   : (r.product?.images?.[0] || r.product?.image || fallbackStories[0].image)
          }));
          
          if (formatted.length < 3) {
            setStories([...formatted, ...fallbackStories].slice(0, 3));
          } else {
            setStories(formatted);
          }
        }
      } catch (err) {
        console.error('Failed to fetch reviews:', err);
      }
    };
    
    fetchReviews();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newStory.name && newStory.review) {
      const storyToAdd = {
        ...newStory,
        image: '/images/placeholder.jpg',
        isNew: true
      };
      setStories([storyToAdd, ...stories]);
      setNewStory({ name: '', review: '' });
      setIsModalOpen(false);
      
      // Smooth scroll to top of stories to see the new one
      sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current;
    if (!section || !cards) return;

    gsap.fromTo(
      section.querySelector('.section-header'),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
        }
      }
    );

    const cardElements = cards.querySelectorAll('.story-card');
    cardElements.forEach((card, index) => {
      gsap.fromTo(
        card,
        { opacity: 0, scale: 0.9, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          delay: index * 0.1,
          ease: 'back.out(1.2)',
          scrollTrigger: {
            trigger: cards,
            start: 'top 75%',
          }
        }
      );
    });
  }, [stories.length]);

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-[#faf9f6] overflow-hidden">
      <div className="container-premium px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="section-header text-center mb-20 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
             <Star className="w-4 h-4 text-gold fill-gold" />
             <Star className="w-4 h-4 text-gold fill-gold" />
             <Star className="w-4 h-4 text-gold fill-gold" />
             <Star className="w-4 h-4 text-gold fill-gold" />
             <Star className="w-4 h-4 text-gold fill-gold" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-6">
            Customer <span className="text-gold italic">Stories</span>
          </h2>
          <p className="text-warm-gray text-base md:text-lg">
            Voices from around the world sharing their most precious moments with our masterpieces.
          </p>
        </div>

        {/* Stories Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 pb-20">
          {stories.map((story, i) => (
            <div 
              key={i} 
              className={`story-card relative bg-white rounded-3xl p-8 shadow-premium transition-all duration-500 hover:shadow-2xl border border-charcoal/5 ${
                story.isNew ? 'ring-2 ring-gold ring-offset-4' : ''
              }`}
            >
              <div className="flex justify-center mb-6">
                 <Heart className="w-8 h-8 text-gold/20" />
              </div>

              <h3 className="text-center font-serif text-2xl text-charcoal mb-4">
                {story.name}
              </h3>
              
              <div className="relative">
                <span className="absolute -left-2 -top-4 text-6xl text-gold/10 font-serif">“</span>
                <p className="text-center text-warm-gray text-base leading-[1.8] italic mb-8 relative z-10">
                  {story.review}
                </p>
                <span className="absolute -right-2 -bottom-8 text-6xl text-gold/10 font-serif">”</span>
              </div>

              {/* Overlapping circular image at the bottom */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full border-4 border-white overflow-hidden shadow-xl bg-white group">
                <img 
                  src={story.image} 
                  alt={`${story.name} purchase`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
                  onError={(e) => { e.currentTarget.src = '/images/placeholder.jpg' }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center pt-8">
           <button 
             onClick={() => setIsModalOpen(true)}
             className="group inline-flex items-center gap-4 bg-charcoal text-white px-10 py-4 rounded-full text-xs font-black uppercase tracking-[0.2em] shadow-xl hover:bg-gold transition-all duration-500 transform active:scale-95"
           >
             <Plus className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
             Share Your Journey
           </button>
        </div>
      </div>

      {/* Share Story Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
           {/* Backdrop */}
           <div 
             className="absolute inset-0 bg-charcoal/60 backdrop-blur-md transition-opacity duration-500"
             onClick={() => setIsModalOpen(false)}
           />
           
           {/* Modal Content */}
           <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl transform transition-all duration-500 animate-in zoom-in-95 slide-in-from-bottom-10">
              <div className="bg-charcoal p-8 text-center relative overflow-hidden">
                 <Sparkles className="absolute top-4 right-4 text-gold/20 w-12 h-12" />
                 <span className="text-gold text-[10px] font-black uppercase tracking-[0.4em] mb-2 block">Tell Your Story</span>
                 <h3 className="font-serif text-3xl text-white">Your Masterpiece Moment</h3>
                 <button 
                  onClick={() => setIsModalOpen(false)}
                  className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
                 >
                   <X className="w-5 h-5" />
                 </button>
              </div>

              <form onSubmit={handleSubmit} className="p-8 lg:p-10 space-y-6">
                 <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-charcoal/40 mb-2">Full Name</label>
                    <input 
                      required
                      type="text" 
                      value={newStory.name}
                      onChange={(e) => setNewStory({...newStory, name: e.target.value})}
                      placeholder="e.g. Anjali Sharma"
                      className="w-full px-5 py-4 bg-ivory/30 border border-charcoal/5 rounded-2xl focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all font-serif"
                    />
                 </div>
                 <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-charcoal/40 mb-2">Share Your Experience</label>
                    <textarea 
                      required
                      rows={4}
                      value={newStory.review}
                      onChange={(e) => setNewStory({...newStory, review: e.target.value})}
                      placeholder="Describe the joy our jewellery brought to your special occasion..."
                      className="w-full px-5 py-4 bg-ivory/30 border border-charcoal/5 rounded-2xl focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all font-serif resize-none"
                    />
                 </div>

                 <button 
                  type="submit"
                  className="w-full bg-gold text-white py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] shadow-lg hover:bg-charcoal transition-all duration-500"
                 >
                   Publish My Story
                 </button>
                 <p className="text-[9px] text-center text-warm-gray uppercase tracking-widest leading-loose">
                   Your story will be curated and published instantly for our global community to see.
                 </p>
              </form>
           </div>
        </div>
      )}
    </section>
  );
}
