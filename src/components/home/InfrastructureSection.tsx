import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const tabs = [
  {
    id: "energy",
    name: "Energy Management",
    title: "Energy Management System",
    color: "orange-500",
    textColor: "white",
    description:
      "Intelligent power monitoring and optimization for sustainable operations.",
    features: [
      "Real-time Monitoring",
      "Usage Analytics",
      "Cost Optimization",
      "Green Reporting",
    ],
    image:
      "https://i.ibb.co/tp79K4p4/Energy-management-1.png",
  },
  {
    id: "water",
    name: "Water Automation",
    title: "Water Automation System",
    color: "blue-500",
    textColor: "white",
    description:
      "Smart water management and conservation solutions for efficient resource usage.",
    features: [
      "Flow Monitoring",
      "Leak Detection",
      "Quality Analysis",
      "Automated Controls",
    ],
    image:
      "https://i.ibb.co/4wBFx15j/Water-management-1.png",
  },
  {
    id: "building",
    name: "Smart Building",
    title: "Smart Building System",
    color: "purple-500",
    textColor: "white",
    description:
      "Integrated automation for modern facilities with AI-powered controls.",
    features: [
      "AI Controlled",
      "HVAC Integration",
      "Security Systems",
      "Space Optimization",
    ],
    image:
      "https://i.ibb.co/v2hD2LK/Smart-building-1.png",
  },
     {
    id: "hospital",
    name: "Hospital Management",
    title: "Hospital Management System",
    color: "green-600",
    textColor: "white",
    description:
      "Integrated automation for modern facilities with AI-powered controls.",
    features: [
      "AI Controlled",
      "HVAC Integration",
      "Security Systems",
      "Space Optimization",
    ],
    image:
      "https://i.ibb.co/rf7QFPdf/Hospital-Management.png",
  },
   {
    id: "school",
    name: "School Management",
    title: "School Management System",
    color: "red-600",
    textColor: "white",
    description:
      "Integrated automation for modern facilities with AI-powered controls.",
    features: [
      "AI Controlled",
      "HVAC Integration",
      "Security Systems",
      "Space Optimization",
    ],
    image:
      "https://i.ibb.co/9mpGqfmC/School-Management.jpg",
  },

];


const InfrastructureSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);


  // find active content by index
  const activeContent = tabs[activeIndex];
  // console.log("activeContent",activeContent)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % tabs.length);
    },12000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="mb-24 text-background relative h-[100vh] bg-red-100">
      <div className="container mx-auto px-4 h-[70vh]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 pt-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 gradient-text">
            Smart Infrastructure Solutions
          </h2>
          <p className="text-lg md:text-xl text-black font-bold max-w-2xl mx-auto mb-10">
            Advanced systems for energy management, water automation, and smart
            building solutions
          </p>
        </motion.div>
        {/* Tabs */}
        <div className="absolute">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {tabs.map((tab, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  activeIndex === i
                    ? `bg-${tab.color} text-${tab.textColor}`
                    : `bg-white text-black`
                }
                `}
              >
                {tab.name}
              </button>
            ))}
          </motion.div>
          {/* Content */}
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className={`grid lg:grid-cols-2 gap-12 text-black items-center mx-5 my-5 px-10 py-10 border-black rounded-[50px] bg-white text-background
            console.log("activeIndex",activeIndex);

              `
            
            }
         
         >
         
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-display font-bold">
                {activeContent.title}
              </h3>
              <p className="text-background/70 text-lg font-semibold text-black">
                {activeContent.description}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {activeContent.features.map((feature, index) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center gap-3 p-4 bg-background/10 rounded-xl"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm font-medium">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="rounded-3xl overflow-hidden shadow-2xl"
              >
                <img
                  src={activeContent.image}
                  alt={activeContent.title}
                  className="w-[580px] h-[363px] object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default InfrastructureSection;
