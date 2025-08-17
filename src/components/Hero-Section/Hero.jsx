import "./Hero.css";
import { motion } from "framer-motion";

// Variants for staggered animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3, // har child thoda delay ke sath aaye
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80 },
  },
};

const Hero = () => {
  return (
    <div>
      <main className="hero">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants}>
            YOUR FEET DESERVE THE BEST
          </motion.h1>

          <motion.p variants={itemVariants}>
            YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR SHOES.
            YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR SHOES.
          </motion.p>

          <motion.div className="hero-btn" variants={itemVariants}>
            <motion.button
              whileHover={{ scale: 1.15, rotate: 2 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              Shop Now
            </motion.button>
            <motion.button
              className="secondary-btn"
              whileHover={{ scale: 1.15, rotate: -2 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              Category
            </motion.button>
          </motion.div>

          <motion.div className="shopping" variants={itemVariants}>
            <p>Also Available On</p>
            <div className="brand-icons">
              <motion.img
                src="/images/amazon.png"
                alt="amazon"
                whileHover={{ scale: 1.2 }}
              />
              <motion.img
                src="/images/flipkart.png"
                alt="flipkart"
                whileHover={{ scale: 1.2 }}
              />
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 1 }}
        >
          <img src="/images/shoe_image.png" alt="shoes" />
        </motion.div>
      </main>
    </div>
  );
};

export default Hero;
