import { useState } from 'react';
import { ChevronLeft, ChevronRight, Bed, Bath, Zap, Armchair, Mail } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { motion } from 'framer-motion';

export default function SubletCard({ listing, index }) {
  const [currentImage, setCurrentImage] = useState(0);
  const [hovered, setHovered] = useState(false);
  const images = listing.images?.length ? listing.images : ['https://placehold.co/600x400/e31837/fff?text=No+Image'];

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev + 1) % images.length);
  };
  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border"
    >
      <div className="flex flex-col lg:flex-row">
        {/* Image Section - 60% on desktop */}
        <div className="relative lg:w-3/5 aspect-[3/2] lg:aspect-auto lg:min-h-[320px] overflow-hidden group">
          <img
            src={images[currentImage]}
            alt={listing.title}
            className={`w-full h-full object-cover transition-transform duration-700 ${
              hovered ? 'scale-105' : 'scale-100'
            }`}
          />

          {/* Image Navigation */}
          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              {/* Dots */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => { e.stopPropagation(); setCurrentImage(i); }}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === currentImage ? 'bg-white w-4' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </>
          )}

          {/* Term Badge */}
          <div className="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
            {listing.term}
          </div>
        </div>

        {/* Info Section */}
        <div
          className={`lg:w-2/5 p-5 sm:p-6 flex flex-col justify-between transition-colors duration-300 ${
            hovered ? 'bg-secondary' : 'bg-card'
          }`}
        >
          <div>
            {/* Price */}
            <p className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              ${listing.price}<span className="text-sm font-normal text-muted-foreground">/mo</span>
            </p>

            {/* Address */}
            <p className="text-sm text-muted-foreground mt-1 tracking-wide uppercase">
              {listing.address}
            </p>

            {/* Dates */}
            <p className="text-sm text-foreground mt-4 font-medium">
              {listing.start_date} — {listing.end_date}
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-3 mt-4">
              {listing.bedrooms != null && (
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Bed className="h-3.5 w-3.5" /> {listing.bedrooms} bed
                </span>
              )}
              {listing.bathrooms != null && (
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Bath className="h-3.5 w-3.5" /> {listing.bathrooms} bath
                </span>
              )}
              {listing.furnished && (
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Armchair className="h-3.5 w-3.5" /> Furnished
                </span>
              )}
              {listing.utilities_included && (
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Zap className="h-3.5 w-3.5" /> Utilities incl.
                </span>
              )}
            </div>

            {/* Description */}
            {listing.description && (
              <p className="text-sm text-muted-foreground mt-4 line-clamp-3">
                {listing.description}
              </p>
            )}
          </div>

          {/* Contact Button */}
          <div className="mt-6">
            <Button
              className={`w-full font-semibold transition-all duration-300 ${
                hovered
                  ? 'bg-primary text-white hover:bg-primary/90'
                  : 'bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-white'
              }`}
            >
              <Mail className="h-4 w-4 mr-2" />
              Contact Subletter
            </Button>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              {listing.contact_name}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}