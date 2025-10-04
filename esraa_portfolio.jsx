import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope, FaDownload, FaQuoteLeft } from "react-icons/fa";

export default function EsraaPortfolio() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 flex flex-col items-center justify-center bg-yellow-600 z-50"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-white text-5xl font-extrabold tracking-widest"
            >
              ESRAA
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-white text-2xl font-light mt-2"
            >
              PORTFOLIO
            </motion.div>
            <motion.div
              className="mt-6 w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin"
            ></motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <div className="font-sans scroll-smooth bg-white text-gray-800">
          {/* Header */}
          <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur shadow z-50">
            <nav className="container mx-auto flex justify-between items-center p-4">
              <h1 className="text-2xl font-bold text-yellow-600">Esraa Muhammed</h1>
              <ul className="flex space-x-6 font-medium">
                <li><a href="#about" className="hover:text-yellow-600">About</a></li>
                <li><a href="#projects" className="hover:text-yellow-600">Projects</a></li>
                <li><a href="#skills" className="hover:text-yellow-600">Skills</a></li>
                <li><a href="#certifications" className="hover:text-yellow-600">Certifications</a></li>
                <li><a href="#achievements" className="hover:text-yellow-600">Achievements</a></li>
                <li><a href="#contact" className="hover:text-yellow-600">Contact</a></li>
              </ul>
            </nav>
          </header>

          {/* Hero Section */}
          <section className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-gray-50 to-gray-200 px-4">
            <motion.h2 
              initial={{ opacity: 0, y: -20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 1 }}
              className="text-5xl md:text-7xl font-extrabold text-yellow-600 mb-4 tracking-tight"
            >
              Power BI Specialist
            </motion.h2>
            <p className="text-lg md:text-xl text-gray-700 max-w-2xl">
              Transforming data into meaningful insights and interactive dashboards to empower better business decisions.
            </p>
            <div className="flex space-x-6 mt-8">
              <a href="https://www.linkedin.com/in/esraa-muhammed-12888b376/" target="_blank" rel="noopener noreferrer" className="text-yellow-600 text-3xl hover:text-yellow-700"><FaLinkedin /></a>
              <a href="https://github.com/EsraaMuhammed301" target="_blank" rel="noopener noreferrer" className="text-yellow-600 text-3xl hover:text-yellow-700"><FaGithub /></a>
              <a href="mailto:esraa.muhammed301@gmail.com" target="_blank" rel="noopener noreferrer" className="text-yellow-600 text-3xl hover:text-yellow-700"><FaEnvelope /></a>
            </div>
            <a 
              href="https://drive.google.com/file/d/1P3aFct8L4PMU5QmhT7vdgIFkkq2rxwKt/view?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-10 bg-yellow-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-yellow-700 flex items-center space-x-2"
            >
              <FaDownload /><span>View My Resume</span>
            </a>
          </section>

          {/* About Section */}
          <section id="about" className="py-24 bg-white text-center px-4">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h3 className="text-4xl font-bold text-yellow-600 mb-6">About Me</h3>
              <p className="max-w-3xl mx-auto text-gray-700 text-lg leading-relaxed">
                Aspiring Power BI Specialist with a strong foundation in Statistics and Computer Science. Passionate about turning data into clear business insights through interactive dashboards, DAX, and Power Query. Skilled in data cleaning, modeling, and visualization using Power BI and Excel.
              </p>
            </motion.div>
          </section>

          {/* Projects Section */}
          <section id="projects" className="py-24 bg-gray-50 text-center px-4">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h3 className="text-4xl font-bold text-yellow-600 mb-10">Projects</h3>
              <div className="grid md:grid-cols-3 gap-8 container mx-auto">
                <motion.div whileHover={{ scale: 1.05 }} className="bg-white shadow-lg rounded-2xl p-6 border-t-4 border-yellow-500">
                  <h4 className="text-xl font-semibold text-yellow-600 mb-2">Power BI Sales Dashboard</h4>
                  <p className="text-gray-600 mb-4">Interactive dashboard to analyze sales performance using DAX and data modeling.</p>
                  <a href="#" className="text-yellow-600 font-medium hover:underline">View Project</a>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} className="bg-white shadow-lg rounded-2xl p-6 border-t-4 border-yellow-500">
                  <h4 className="text-xl font-semibold text-yellow-600 mb-2">Construction Company Website</h4>
                  <p className="text-gray-600 mb-4">Responsive website to improve communication and branding.</p>
                  <a href="#" className="text-yellow-600 font-medium hover:underline">View Project</a>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} className="bg-white shadow-lg rounded-2xl p-6 border-t-4 border-yellow-500">
                  <h4 className="text-xl font-semibold text-yellow-600 mb-2">Water Tech Company Website</h4>
                  <p className="text-gray-600 mb-4">Modern website to enhance online presence and service presentation.</p>
                  <a href="#" className="text-yellow-600 font-medium hover:underline">View Project</a>
                </motion.div>
              </div>
            </motion.div>
          </section>

          {/* Skills Section */}
          <section id="skills" className="py-24 bg-white text-center px-4">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h3 className="text-4xl font-bold text-yellow-600 mb-10">Skills</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto text-gray-800 font-medium">
                {["Power BI", "Excel", "SQL", "Python", "DAX", "Data Visualization", "ETL - Power Query", "Microsoft Office"].map(skill => (
                  <motion.div whileHover={{ scale: 1.1 }} key={skill} className="p-4 bg-gray-100 rounded-xl shadow">
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Certifications Section */}
          <section id="certifications" className="py-24 bg-gray-50 text-center px-4">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h3 className="text-4xl font-bold text-yellow-600 mb-10">Certifications & Training</h3>
              <ul className="max-w-2xl mx-auto text-lg text-gray-700 space-y-3">
                <li>• Power BI Scholarship Program (Currently Enrolled)</li>
                <li>• Web Design & Development</li>
                <li>• ICDL</li>
                <li>• JavaScript, C++, SQL, PHP</li>
              </ul>
            </motion.div>
          </section>

          {/* Achievements Section */}
          <section id="achievements" className="py-24 bg-white text-center px-4">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h3 className="text-4xl font-bold text-yellow-600 mb-10">Achievements & Testimonials</h3>
              <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
                <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
                  <FaQuoteLeft className="text-yellow-500 text-3xl mb-4 mx-auto" />
                  <p className="text-gray-700 italic mb-4">“Esraa successfully built a Power BI dashboard that improved our reporting accuracy by 30%.”</p>
                  <h4 className="font-semibold text-gray-800">— Project Manager</h4>
                </div>
                <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
                  <FaQuoteLeft className="text-yellow-500 text-3xl mb-4 mx-auto" />
                  <p className="text-gray-700 italic mb-4">“Her analytical skills and attention to detail turned complex data into clear insights. Highly recommended!”</p>
                  <h4 className="font-semibold text-gray-800">— Senior Data Analyst</h4>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="py-24 bg-white text-center px-4">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <h3 className="text-4xl font-bold text-yellow-600 mb-6">Contact</h3>
              <p className="text-gray-700 mb-8 text-lg">Interested in working together or have a question? Let’s connect!</p>
              <div className="flex justify-center space-x-6">
                <a href="https://www.linkedin.com/in/esraa-muhammed-12888b376/" target="_blank" rel="noopener noreferrer" className="text-yellow-600 text-3xl hover:text-yellow-700"><FaLinkedin /></a>
                <a href="https://github.com/EsraaMuhammed301" target="_blank" rel="noopener noreferrer" className="text-yellow-600 text-3xl hover:text-yellow-700"><FaGithub /></a>
                <a href="mailto:esraa.muhammed301@gmail.com" target="_blank" rel="noopener noreferrer" className="text-yellow-600 text-3xl hover:text-yellow-700"><FaEnvelope /></a>
              </div>
            </motion.div>
          </section>

          {/* Footer */}
          <footer className="bg-gray-100 text-center py-6 border-t text-gray-600 text-sm">
            <a 
              href="https://drive.google.com/file/d/1P3aFct8L4PMU5QmhT7vdgIFkkq2rxwKt/view?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center bg-yellow-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-yellow-700 mb-3"
            >
              <FaDownload className="mr-2" /> View My Resume
            </a>
            <p>© {new Date().getFullYear()} Esraa Muhammed. All rights reserved.</p>
          </footer>
        </div>
      )}
    </>
  );
}
