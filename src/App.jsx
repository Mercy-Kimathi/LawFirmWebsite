import "./App.css";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';


function  App(){
  const sectionRef=useRef(null)
  const imageRef=useRef(null)
  const textRef=useRef(null)

  gsap.registerPlugin(ScrollTrigger)

  useEffect(() =>{
    const animations= gsap.context(()=>{
      gsap.from(imageRef.current,{
        scale: 0.5,
        opacity: 0,
        duration: 1,
        scrollTrigger:{
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: true,
        }
      })
      gsap.from(textRef.current,{
        y:100,
        opacity: 0,
        duration: 1,
        scrollTrigger:{
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: true,
        }
      }, [])
      
    }, sectionRef);
    return()=>animations.revert()
  })
  return(
    
    <div className="hero">
     <section className="intro">
      <motion.h1
      initial={{opacity:0, y:40}}
      animate={{opacity:1,y:0}}
      transition={{duration: 1,ease: "easeOut"}}
      >
        Lugano and Lugano Advocates
        </motion.h1>
      <motion.p
      initial={{opacity:0,y:20}}
      animate={{opacity: 1,y:0}}
      transition={{duration: 1, delay: 0.3}}
      >
        Our client our priority</motion.p>
        <motion.button
        whileHover={{scale: 1.08,y: -3}}
        whileTap={{scale: 0.95}}
        >Book a consultation</motion.button>
      </section>
      <section ref={sectionRef} className="inside">
        <h2 ref={textRef}> Bring it we'll do our best to help you win</h2>

        <img 
        ref={imageRef}
        src=""
        alt='an Image of courtroom'
        />
      </section>
    </div>
    
  )
}
export default App;