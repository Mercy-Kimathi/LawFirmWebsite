import "./App.css";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { UserRoundGroup,Scale,Landmark,Gavel,BriefcaseBusiness,Handshake } from "lucide-react";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import Background from "./components/background";

gsap.registerPlugin(ScrollTrigger);

function  App(){
  const sectionRef=useRef(null)
  const imageRef=useRef(null)
  const textRef=useRef(null)

  useEffect(() =>{
    const animations= gsap.context(()=>{
      gsap.fromTo(imageRef.current,
        { scale: 0.8, opacity: 0.5 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: true,
          },
        },
      )
      gsap.fromTo(
        textRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: true,
          },
        },
      )
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        },
      )
      
    }, sectionRef);
    return()=>animations.revert()
  }, [])
  return(
    <div>
    <div className="hero">
      
     <section className="intro">
      <Background />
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
            whileHover={{ scale: 1.50, y: 5 }}
            whileTap={{ scale: 1.05 }}
          >Talk to a lawyer</motion.button>
      </section>
      <section ref={sectionRef} className="inside">
        <div className="init">
        <motion.h2 
        ref={textRef}
        initial={{opacity: 0,y: 30}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 1, ease: "easeIn"}}
        > We do our best to help you win</motion.h2>
        <motion.p
        initial={{opacity: 0, y: 20}}
        animate={{opacity: 1, y:0}}
        transition={{duration: 1, delay: 0.4}}
        >
          Need legal help? We are here to listen, guide and stand by you every step of the way.
        </motion.p>
          </div>
          <div className="where">
        <img
        ref={imageRef}
        src="/Nighttime Law Office Collaboration.png"
        alt="Law Office"
         />
         <div className="highlights">
          <motion.div className="card"
          whileHover={{
            y: 8,
            scale: 1.03,
            boxShadow: "0px 10px 25px rgba(0,0,0,0.15)"
          }}
          transition={{duration: 0.8}}
          >Equality</motion.div>
          <motion.div className="card"
                whileHover={{
                  y: 8,
                  scale: 1.03,
                  boxShadow: "0px 10px 25px rgba(0,0,0,0.15)"
                }}
                transition={{ duration: 0.8 }}
          >Commitment</motion.div>
          <motion.div className="card"
                whileHover={{
                  y: 8,
                  scale: 1.03,
                  boxShadow: "0px 10px 25px rgba(0,0,0,0.15)"
                }}
                transition={{ duration: 0.8 }}
          >Justice</motion.div>
         </div>
          </div>
      </section>
    </div>
    <main>
      <section className="About">
        <div className="star">
        <h2>Who We Are</h2>
        <p>
          We are a team of dedicated legal professionals ready to help you with your legal needs. We listen, understand and work hard to solve your legal problems.
        </p>
        </div>
      <section className="OurServices">
        <h2>How Can We Help You?</h2>
            <div className="card2">
              <h4> <UserRoundGroup size={24} color="brown" />  Family Matters- Divorce, Child Custody and Inheritance</h4>
              </div>
        <div className="card2"> 
          <h4> <Landmark size={24} color="brown" />  Land Matters - Land ownership, buying and selling of property</h4>
          </div>
            <div className="card2">
              <h4><Handshake size={24} color="brown" />  Business Law- Business Agreements and legal advice</h4>
              </div>
            <div className="card2">
              <h4> <Gavel size={24} color="brown" />  Court cases - We represent you in court</h4></div>
            <div className="card2">
              <h4> <BriefcaseBusiness size={24} color="brown" />  Employment Issues - Help with workplace problems</h4>
            </div>
            <div className="card2">
              <h4><Scale size={24} color="brown" />  Civil Disputes - We help when people disagree over legal matters</h4>
            </div>
      </section>
        </section>
      <section className="whyus">
        <h2>Why Us?</h2>
        <p>We listen to you</p>
        <p>We treat everyone with respect</p>
        <p>We explain things in simple language</p>
        <p> We keep your information private</p>
        <p> We work towards meeting yur needs</p>
      </section>
      <section className="Team">
        <h2>Meet Our Lawyers</h2>
        <p>Meet the people ready to listen to your concerns and help you find the right way forward</p>
        <img src="" alt="" />
        <img src="" alt="" />
        <img src="" alt="" />
        <img src="" alt="" />
      </section>
      <section className="Help">
        <div className="Easy">
        <h2>Getting help is Easy</h2>
        <p>Contact Us</p>
        <p>Tell Us your problem</p>
        <p>We explain your options</p>
        <p>We help you take the next step</p>
        </div>
      <section className="Contact">
        <h2>Dont Face It Alone</h2>
        <p>Have a question or need legal help? Talk to us today. We are ready to listen</p>
        <motion.button>
          Call Us|WhatsApp Us
        </motion.button>
      </section>
        </section>
      <section className="footer">
        <motion.button>Home</motion.button>
        <motion.button>About Us</motion.button>
        <motion.button>Our Services</motion.button>
        <motion.button>Our Team</motion.button>
        <motion.button>Contact Us</motion.button>
        <p>Standing By You Every Step of The Way</p>
      </section>
    </main>
    </div>
    
  )
}
export default App;