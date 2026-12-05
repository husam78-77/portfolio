import { motion } from 'framer-motion';
import awardDuoPhoto from '../assets/Academic Award Presentation Duo.png';
import { IDENTITY } from '../data/portfolioData';

export function HeroPortraitStage() {
  return (
    <motion.div
      className="hero-visual-cluster"
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.68,
        delay: 0.14,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="hero-portrait-aura" aria-hidden="true" />

      {/* Preserved Close-Up Hero Portrait Crop */}
      <figure className="hero-portrait-card">
        <div className="hero-portrait-frame">
          <img
            src={awardDuoPhoto}
            alt="Portrait of Husam Abdulatef Ahmed Yousef Harpah"
            className="hero-portrait-img"
            loading="eager"
          />
          <div className="hero-portrait-rim" aria-hidden="true" />
          <figcaption className="hero-portrait-caption">
            <div>
              <p className="hero-portrait-caption__name">{IDENTITY.shortName}</p>
              <p className="hero-portrait-caption__meta">
                Software Developer · UTeM
              </p>
            </div>
            <span className="tag tag--sage">e4 · Home</span>
          </figcaption>
        </div>
      </figure>
    </motion.div>
  );
}
