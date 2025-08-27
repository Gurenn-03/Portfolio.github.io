import { useState } from 'react';

export default function Projects() {
    const [hoveredProject, setHoveredProject] = useState(null);

    const projects = [
        {
            id: 1,
            title: '“AUTOMATED  RECYCLABLE MATERIALS SEGREGATOR AND COMPACTOR MACHINE WITH  HAND SANITIZER AND MONITORING SYSTEM USING IoT ”',
            description: 'Develop and construct waste bins equipped with an automatic waste segregator for proper solid waste management:',
            image: '/storage/projects/thesis pic.png',
            tags: ['C++', 'Arduino IDE', 'Esp 32 microcontroller', 'Ultrasonic Sensor', 'Inductive Sensor', 'Infrared Proximity Sensor'],
            link: '#',
            category: 'Thesis project'
        },
        {
            id: 2,
            title: 'Personal Portfolio',
            description: 'Showcasing my work and projects.',
            image: '/storage/projects/profile-pic.jpg',
            tags: ['React -Main UI library', 'Tailwind', 'Laravel', 'JavaScript', 'Inertia- SPA navigation', 'Php', 'HTML', 'Vite -Build tool'],
            link: '#',
            category: 'Web Development'
        }
       
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">My Projects</h1>
                    <p className="text-gray-600">bla bla ble ble blu blu</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="group bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:-translate-y-2"
                            onMouseEnter={() => setHoveredProject(project.id)}
                            onMouseLeave={() => setHoveredProject(null)}
                        >
                            <div className="relative h-48">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        e.target.src = '/storage/projects/default.jpg';
                                    }}
                                />
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-75 transition-all duration-300 flex items-center justify-center">
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="opacity-0 group-hover:opacity-100 text-white bg-blue-600 px-6 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300"
                                    >
                                        View Project
                                    </a>
                                </div>
                            </div>
                            <div className="p-6">
                                <span className="text-sm text-blue-600 font-medium">{project.category}</span>
                                <h3 className="text-sm font-bold text-gray-800 mb-2">{project.title}</h3>
                                <p className="text-gray-600 mb-4">{project.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag, index) => (
                                        <span
                                            key={index}
                                            className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
