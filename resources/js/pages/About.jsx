export default function About() {
    const skills = [
        { name: 'Php', level: 55 },
        { name: 'React', level: 35 },               
        { name: 'Laravel', level: 55 },
        { name: 'JavaScript', level: 45 },
        { name: 'UI/UX Design', level: 40 },
        { name: 'Bootstrap', level: 60 },
        { name: 'Mysql(xampp)', level: 65 },
        { name: 'Git', level: 50 },
        { name: 'Visual Studio', level: 70 },
    ];

    const Networking = [
        { name: 'IP Addressing', level: 45 },
        { name: 'Subnetting', level: 40 },
        { name: 'VLANs', level: 40 },
        { name: 'Routing Protocols', level: 40 },
    ];
    const Othertools = [
        {name: 'Autocad', level: 50},
        {name: 'VNC(remote)', level: 80},
        {name: 'Canva', level: 60},
        {name: 'Capcut', level: 70}
    ];

    const certificates = [
        {
            id: 1,
            title: 'ICpEP Certificate',
            image: '/storage/certificates/cert.jpg', 
            date: '2025'
        },
        {
            id: 2,
            title: 'ICpEP Certificate',
            image: '/storage/certificates/cert2.jpg',
            date: '2022'
        },
        {
            id: 3,
            title: 'ICpEP Certificate',
            image: '/storage/certificates/cert3.jpg',
            date: '2023'
        },
        {
            id: 4,
            title: 'ICpEP Certificate',
            image: '/storage/certificates/cert4.jpg',
            date: '2021'
        },
        {
            id: 5,
            title: 'ICpEP Certificate',
            image: '/storage/certificates/cert5.jpg',
            date: '2021'
        },
        {
            id: 6,
            title: 'ICpEP Certificate',
            image: '/storage/certificates/cert6.jpg',
            date: '2023'
        },
        {
            id: 7,
            title: 'ICpEP Certificate',
            image: '/storage/certificates/cert7.jpg',
            date: '2024'
        },
         {
            id: 8,
            title: ' “ADVANCE ANALYTICS: HARDNESSING THE POWER OF POWER BI AND AZURE DATABRICKS”',
            image: '/storage/certificates/cert8.jpg',
            date: '2024'
        },
        {
            id: 9,
            title: '“Exploring Web Development: Innovations, Strategies and Best Practices”',
            image: '/storage/certificates/cert9.jpg',
            date: '2024'
        },
        {
            id: 10,
            title: '“CORE DATABASE KNOWLEDGE AND AI INTEGRATION SKILLS FOR THE FUTURE WORKPLACE”',
            image: '/storage/certificates/cert10.jpg',
            date: '2024'
        },
        {
            id: 11,
            title: '"WESTERN DIGITAL: EMPOWERING THE WORLD WITH UNMATCHED DATA STORAGE SOLUTIONS"',
            image: '/storage/certificates/cert11.jpg',
            date: '2024'
        },
        
    ];

    // Add image error handling function
    const handleImageError = (e) => {
        e.target.src = '/storage/placeholder.jpg'; // Fallback image
        console.error('Failed to load certificate image');
    };

    const getSkillColor = (level) => {
        if (level >= 80) return 'bg-green-400';
        if (level >= 60) return 'bg-blue-300';
        if (level >= 40) return 'bg-red-200';
        return 'bg-green-100';
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-earth-50 to-earth-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto space-y-12">
               
                <section className="bg-white/90 rounded-2xl shadow-xl p-8 backdrop-blur-sm transition-all duration-500 hover:shadow-earth-300/20 animate-fadeIn">
                    <h2 className="text-3xl font-bold text-gray-800 mb-6">About Me</h2>
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div className="space-y-4">
                            <p className="text-gray-1000 leading-relaxed">
                                Hello! I'm Glenn C. Magsumbol, Im not good at programming but I love you.
                            </p>
                        </div>
                        <div className="relative">
                            <img
                                src="/storage/profile-pic.jpg"
                                alt="Profile"
                                className="rounded-lg shadow-2xl w-full object-cover transform transition-transform duration-300 hover:scale-105"
                            />
                        </div>
                    </div>
                </section>

                
                <section className="bg-white/90 rounded-2xl shadow-xl p-8">
                    <h2 className="text-3xl font-bold text-earth-400 mb-6">Technical Skills</h2>
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">Programming</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                        {skills.map((skill, index) => (
                            <div key={skill.name} className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-gray-800 font-medium">{skill.name}</span>
                                    <span className="text-gray-800">{skill.level}%</span>
                                </div>
                                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                    <div 
                                        className={`h-full ${getSkillColor(skill.level)} rounded-full transition-all duration-1000 ease-out animate-slideRight`}
                                        style={{ width: `${skill.level}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                    <br />
                    <br />
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">Networking</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                        {Networking.map((skill, index) => (
                            <div key={skill.name} className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-gray-800 font-medium">{skill.name}</span>
                                    <span className="text-gray-800">{skill.level}%</span>
                                </div>
                                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                    <div 
                                        className={`h-full ${getSkillColor(skill.level)} rounded-full transition-all duration-1000 ease-out animate-slideRight`}
                                        style={{ width: `${skill.level}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                    <br />
                    <br />

                    <h3 className="text-xl font-semibold text-gray-800 mb-4">Other Tools</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                        {Othertools.map((skill, index) => (
                            <div key={skill.name} className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-gray-800 font-medium">{skill.name}</span>
                                    <span className="text-gray-800">{skill.level}%</span>
                                </div>
                               <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                    <div 
                                        className={`h-full ${getSkillColor(skill.level)} rounded-full transition-all duration-1000 ease-out animate-slideRight`}
                                        style={{ width: `${skill.level}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

               
                <section className="bg-white/90 rounded-2xl shadow-xl p-8">
                    <h2 className="text-3xl font-bold text-gray-800 mb-6">Experience</h2>
                    <div className="space-y-6">
                        <div className="border-l-4 border-blue-500 pl-4">
                            <h3 className="text-xl font-semibold text-gray-800">IT Support </h3>
                            <p className="text-gray-600 font-semibold">Bank of Makati • 2025 - Present</p>
                            <p className="text-gray-600 font-semibold">(Internship Program)</p>
                            <p className="text-gray-1000 mt-2">
                              <h4>&nbsp;• Set up and configured desktop PCs with required operating systems and company-specific software.</h4>
                              <h4>&nbsp;• Installed and configured Trend Micro Agent for endpoint protection, ensuring antivirus policies and scanning configurations met organizational standards.</h4>
                              <h4>&nbsp;• Deployed and configured Elastic Agent on both Windows and Linux systems for log monitoring and endpoint visibility.</h4>
                              <h4>&nbsp;• Provided application and network troubleshooting across various environments, including Windows and basic Linux server systems.</h4>
                              <h4>&nbsp;• Managed network settings including IP addressing, subnetting, and configuring routers/switches.</h4>
                              <h4>&nbsp;• Supported network security policies through firewall configuration and endpoint protection measures.</h4>
                            </p>
                        </div>
                    </div>
                </section>
                 <section className="bg-white/90 rounded-2xl shadow-xl p-8">
                    <h2 className="text-3xl font-bold text-gray-800 mb-6">Seminars Attended with Certificates</h2>
                    <div className="space-y-6">
                        <div className="border-l-4 border-blue-500 pl-4">
                            <h3 className="text-s font-semibold text-gray-800">
                                “Innovating with ICpEP. Building a Future in Computer Engineering” Institute of Computer Engineers of the Philippines- Student Edition Region 4A(General Assemble and CpE Challenge). </h3>
                                <br />
                                “Exploring Web Development: Innovations, Strategies and Best Practices”
                                <br />
                                MSEUFCI-2024
                                <br />
                                <br />
                                “CORE DATABASE KNOWLEDGE AND AI INTEGRATION SKILLS FOR THE FUTURE WORKPLACE”
                                <br />
                                MSEUFCI-2024
                                <br />
                                <br />
                                “ADVANCE ANALYTICS: HARDNESSING THE POWER OF POWER BI AND AZURE DATABRICKS”
                                <br />
                                MSEUFCI-SEPTEMBER 6 2024
                                <br />
                                <br />
                                "WESTERN DIGITAL: EMPOWERING THE WORLD WITH UNMATCHED DATA STORAGE SOLUTIONS"
                                <br />
                                MSEUFCI-SEPTEMBER 26 2024
                                <br />
                                <br />
                                "BYTE 2025: BUILDING YOUNG TECH EXPERTS FOR A SMARTER FUTURE"
                                <br />
                                MSEUFCI-MAY 9 2025
                                
                        </div>
                    </div>
                </section>

                {/* Certificates Gallery Section */}
                <section className="bg-white/90 rounded-2xl shadow-xl p-8">
                    <h2 className="text-3xl font-bold text-earth-400 mb-6">Certificates Gallery</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {certificates.map((cert) => (
                            <div 
                                key={cert.id}
                                className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-earth-300/30 transition-all duration-300"
                            >
                                <img
                                    src={cert.image}
                                    alt={cert.title}
                                    onError={handleImageError}
                                    className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-earth-400 bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
                                    <div className="text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <h3 className="text-white font-bold text-lg">{cert.title}</h3>
                                        <p className="text-gray-200">{cert.date}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}

