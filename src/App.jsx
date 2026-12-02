import "./App.css";
import { useEffect, useRef } from 'react';
import { useState } from "react";
import gsap from 'gsap';
import { Users,Scale,Home,Gavel,Briefcase,FileText } from "lucide-react";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import Background from "./components/background";
import ServiceCard from "./components/card2";
import Buttton from "./components/button";

gsap.registerPlugin(ScrollTrigger);

function  App(){
  const [form, setForm]= useState({name: "", email: "", message: ""});
  const [submitted, setSubmitted]= useState(false);
  

  const handleChange=(e)=>{
    setForm({...form, [e.target.name]: e.target.value})
  }
  const handleSubmit=(e)=>{
    e.preventDefault()
    setSubmitted(true)
    setForm({name: "", email: "", message: ""})
  }

  const objects=[
         {icon: Users, title:" Family Matters", text: "Support with custody,custody and inheritance"},
        {icon: Briefcase, title: "Business Law",text: "Contracts, registration and company matters"},
        { icon: Home,title: "Property",text: "Advises on land" },
        {icon: Gavel, title: "Litigation", text: "We represent you in court"},
        {icon: FileText,title: "Documents",text:"Drafting and Reviewing agreements and legal matters"},
        { icon: Scale ,title: "Civil Disputes", text: "we help people disagree ver legal matters"}
  ];
  const btns=[
    {title: "Home"},
    {title: "About Us"},
    {title: "Our Services"},
    {title: "Our Team"},
    {title: "Contact Us"}
  ];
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
    <div className="hero">
      
     <header className="intro">
        <motion.h1 className="intro-title">
          Lugano and Lugano Advocates
        </motion.h1>
        <nav className="intro-nav">
          <a  href="#about">About Us</a>
          <a  href="#services">Our Services</a>
          <a  href="#team">Our Team</a>
          <a  href="#contact">Contact Us</a>
        </nav>
      </header>
  
    
    <main>
      <section className="">
          <div className="herro">
            <motion.h2>
              Trusted Legal Counsel You Can Rely On
            </motion.h2>
            <motion.p>
              We provide clear evidence and strong legal representation for individuals and businesses
            </motion.p>
            <motion.button
            whileHover={{scale: 1.1,y: -8 }}
            transition={{duration: 0.3, ease: "easeInOut"}}
            >
              Book a Consultation
            </motion.button>
          </div>
      </section>
      <section className="OurServices"
      >
        <h2>How Can We Help You?</h2>

        <div style={{
          display: "grid", 
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 20,
          padding: 24
          }}>
          {objects.map((object, index)=>(
            <ServiceCard
              key={`${object.title}-${index}`}
              Icon={object.icon}
              title={object.title}
              text={object.text}
            />
          ))}
        </div>
      </section>

        <section ref={sectionRef} className="inside">
          <div className="init">
            <motion.h2
              initiate={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeInOut" }}
            >
              About Us
            </motion.h2>
            <motion.p
              initiate={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeInOut" }}
            >
              With years of experience across mutiple areas, our firm focuses on
              <br /> honest communication, practical solutions and results our client can trust
            </motion.p>
          </div>
        </section>
     
      <section className="footer">
        <h2>Contact Us</h2>
        <div className=" formcontacts">
        <div className="contacts">
          <p>📍 123 main street, Nairobi</p>
          <p> 📞 +254 7987 456 345</p>
          <p> 📩 info@LawFirm.email</p>
        </div>
        <form className=" form" onSubmit={handleSubmit}>
          <input 
          name="name"
          placeholder="Your name"
          value={form.name}
          onChange={handleChange}
          required
          />
            <input
              name="email"
              type="email"
              placeholder="your Email"
              value={form.email }
              onChange={ handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="How can we help?"
              value={ form.message}
              onChange={handleChange }
              rows="5"
              required
            />
            <motion.button type="Submit" className="btn"
            whileHover={{scale: 1.1, y:-7}}
            >
              Send Message
            </motion.button>
        </form>
          </div>
        
      </section>
      <section className="end">
      <footer className="End">
          <p>© {new Date().getFullYear()} Lugano and Lugano Advocates. All rights reserved</p>
      </footer>
        </section>
    </main>
    </div>
    
  )
}
export default App;