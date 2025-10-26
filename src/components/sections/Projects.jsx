import React from 'react'

const Projects = () => {
  return (
    <section id='projects' className='min-h-screen flex items-center justify-center py-20' >
        <div className='max-w-5xl mx-auto px-4 ' >
            <h2 className='text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center' >Featured Projects</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6' >
                <div className='p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_20px_8px_rgba(59, 130, 2246, 0.1)] transition-all' >
                    <h2 className='text-xl font-bold mb-4' >MedWell - Transforming Healthcare with Technology </h2>
                    <p className='text-gray-400 mb-4' >
                        Created MedWell, an online e-hospital platform, integrating video call and chatbot functionalities to enhance doctorpatient consultations.
                        Designed a medicine delivery service aimed at providing healthcare access to underserved rural areas.
                    </p>
                    <div className='flex flex-wrap gap-2' >
                        {["React", "HTML", "Tailwind CSS", "Javascript", "Node.js", "Express.js", "MongoDB"].map((tech, key) => (
                            <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition"
                  >
                    {tech}
                  </span>
                        ))}
                    </div>
                </div>

                <div className='p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_20px_8px_rgba(59, 130, 2246, 0.1)] transition-all' >
                    <h2 className='text-xl font-bold mb-4' >AgriCO: Online Bidding Platform </h2>
                    <p className='text-gray-400 mb-4' >
                        Developed AgriCO, a web-based platform connecting farmers and buyers for transparent bidding and seamless agricultural trade. Built an interactive user interface, and integrated real-time updates with Node.js and Socket.io. Managed efficient data storage and retrieval using MySQL. Key features include separate interfaces for farmers, buyers, and an admin panel for authentication and control.
                    </p>
                    <div className='flex flex-wrap gap-2' >
                        {["React", "Tailwind CSS", "Javascript", "Node.js", "Express.js", "MySQL", "Socket.io"].map((tech, key) => (
                            <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition"
                  >
                    {tech}
                  </span>
                        ))}
                    </div>
                </div>

                <div className='p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_20px_8px_rgba(59, 130, 2246, 0.1)] transition-all' >
                    <h2 className='text-xl font-bold mb-4' >Cash Flow Minimizer </h2>
                    <p className='text-gray-400 mb-4' >
                        Executed an algorithm to minimize the number of transactions required to settle debts among individuals. Modeled the problem as a graph and used optimized algorithms to reduce transaction overhead. Implemented heap to efficiently prioritize and manage debts.
                    </p>
                    <div className='flex flex-wrap gap-2' >
                        {["C++", "Data Structres and Algorithms"].map((tech, key) => (
                            <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition"
                  >
                    {tech}
                  </span>
                        ))}
                    </div>
                </div>


            </div>
        </div>
    </section>
  )
}

export default Projects
