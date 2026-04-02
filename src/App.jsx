import { Code, Briefcase, GraduationCap, User } from 'lucide-react';
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

function App() {
    return (
        <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50">
            <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-sm shadow-sm z-50">
                <div className="max-w-6xl mx-auto px-6 py-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-bold text-slate-800">Portfolio</h1>
                        <div className="flex gap-6">
                            <a href="#about" className="text-slate-600 hover:text-blue-600 transition-colors">Tentang</a>
                            <a href="#skills" className="text-slate-600 hover:text-blue-600 transition-colors">Keahlian</a>
                            <a href="#projects" className="text-slate-600 hover:text-blue-600 transition-colors">Proyek</a>
                            <a href="#contact" className="text-slate-600 hover:text-blue-600 transition-colors">Kontak</a>
                        </div>
                    </div>
                </div>
            </nav>

            <section className="min-h-screen flex items-center justify-center pt-20">
                <div className="max-w-6xl mx-auto px-6 py-20 text-center">
                    <div className="inline-block mb-6 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                        Halo, Nama Saya
                    </div>
                    <h1 className="text-6xl font-bold text-slate-800 mb-4">
                        Fajer Ibrahim
                    </h1>
                    <p className="text-2xl text-slate-600 mb-8">
                        Full Stack Developer & UI/UX Designer
                    </p>
                    <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed">
                        Passionate about creating beautiful, functional, and user-centered digital experiences.
                        Specialized in modern web technologies and design principles.
                    </p>
                    <div className="flex gap-4 justify-center">
                        <a href="#contact" className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all hover:shadow-lg">
                            Hubungi Saya
                        </a>
                        <a href="#projects" className="px-8 py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all">
                            Lihat Karya
                        </a>
                    </div>
                </div>
            </section>

            <section id="about" className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="flex items-center gap-3 mb-12">
                        <User className="text-blue-600" size={32} />
                        <h2 className="text-4xl font-bold text-slate-800">Tentang Saya</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-12">
                        <div>
                            <p className="text-lg text-slate-600 leading-relaxed mb-6">
                                Saya adalah seorang developer yang berdedikasi dengan pengalaman dalam membangun
                                aplikasi web modern. Saya senang mengubah ide-ide kompleks menjadi solusi digital
                                yang sederhana dan elegan.
                            </p>
                            <p className="text-lg text-slate-600 leading-relaxed">
                                Dengan latar belakang di bidang teknologi dan desain, saya membawa perspektif
                                unik dalam setiap proyek yang saya kerjakan, selalu fokus pada pengalaman
                                pengguna dan kualitas kode.
                            </p>
                        </div>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-blue-100 rounded-lg">
                                    <GraduationCap className="text-blue-600" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Pendidikan</h3>
                                    <p className="text-slate-600">SMK Wikrama Bogor</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-blue-100 rounded-lg">
                                    <Briefcase className="text-blue-600" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Pengalaman</h3>
                                    <p className="text-slate-600">2+ tahun sebagai Full Stack Developer</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="skills" className="py-20 bg-slate-50">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="flex items-center gap-3 mb-12">
                        <Code className="text-blue-600" size={32} />
                        <h2 className="text-4xl font-bold text-slate-800">Keahlian</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-xl font-semibold text-slate-800 mb-4">Frontend</h3>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">React</span>
                                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">Tailwind CSS</span>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-xl font-semibold text-slate-800 mb-4">Backend</h3>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Node.js</span>
                                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Python</span>
                                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">PostgreSQL</span>
                                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">MongoDB</span>
                                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Express</span>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-xl font-semibold text-slate-800 mb-4">Tools & Others</h3>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">Git</span>
                                <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">Figma</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="projects" className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="flex items-center gap-3 mb-12">
                        <Briefcase className="text-blue-600" size={32} />
                        <h2 className="text-4xl font-bold text-slate-800">Proyek Terbaru</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="group bg-slate-50 rounded-xl overflow-hidden hover:shadow-xl transition-all">
                            <div className="h-48 bg-linear-to-br from-blue-400 to-cyan-400"></div>
                            <div className="p-6">
                                <h3 className="text-2xl font-semibold text-slate-800 mb-3">E-Commerce Platform</h3>
                                <p className="text-slate-600 mb-4">
                                    Platform e-commerce modern dengan fitur keranjang belanja, payment gateway,
                                    dan dashboard admin yang lengkap.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full text-sm">React</span>
                                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full text-sm">Node.js</span>
                                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full text-sm">PostgreSQL</span>
                                </div>
                                <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                                    Lihat Detail →
                                </a>
                            </div>
                        </div>

                        <div className="group bg-slate-50 rounded-xl overflow-hidden hover:shadow-xl transition-all">
                            <div className="h-48 bg-linear-to-br from-emerald-400 to-teal-400"></div>
                            <div className="p-6">
                                <h3 className="text-2xl font-semibold text-slate-800 mb-3">Task Management App</h3>
                                <p className="text-slate-600 mb-4">
                                    Aplikasi manajemen tugas dengan fitur real-time collaboration,
                                    timeline view, dan notifikasi otomatis.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full text-sm">Next.js</span>
                                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full text-sm">Supabase</span>
                                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full text-sm">TypeScript</span>
                                </div>
                                <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                                    Lihat Detail →
                                </a>
                            </div>
                        </div>

                        <div className="group bg-slate-50 rounded-xl overflow-hidden hover:shadow-xl transition-all">
                            <div className="h-48 bg-linear-to-br from-orange-400 to-rose-400"></div>
                            <div className="p-6">
                                <h3 className="text-2xl font-semibold text-slate-800 mb-3">Portfolio CMS</h3>
                                <p className="text-slate-600 mb-4">
                                    Content Management System untuk portfolio dengan drag & drop builder
                                    dan preview real-time.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full text-sm">React</span>
                                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full text-sm">MongoDB</span>
                                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full text-sm">Express</span>
                                </div>
                                <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                                    Lihat Detail →
                                </a>
                            </div>
                        </div>

                        <div className="group bg-slate-50 rounded-xl overflow-hidden hover:shadow-xl transition-all">
                            <div className="h-48 bg-linear-to-br from-violet-400 to-fuchsia-400"></div>
                            <div className="p-6">
                                <h3 className="text-2xl font-semibold text-slate-800 mb-3">Social Media Dashboard</h3>
                                <p className="text-slate-600 mb-4">
                                    Dashboard analytics untuk media sosial dengan visualisasi data
                                    dan automated reporting.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full text-sm">Vue.js</span>
                                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full text-sm">Python</span>
                                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full text-sm">Chart.js</span>
                                </div>
                                <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                                    Lihat Detail →
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* PROJECTS TETAP (TIDAK DIUBAH) */}

            <section id="contact" className="py-20 bg-slate-50">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="flex items-center gap-3 mb-12">
                        <HiOutlineMail className="text-blue-600" size={32} />
                        <h2 className="text-4xl font-bold text-slate-800">Hubungi Saya</h2>
                    </div>

                    <div className="max-w-3xl mx-auto text-center">
                        <p className="text-lg text-slate-600 mb-12">
                            Tertarik untuk bekerja sama atau sekadar ingin ngobrol?
                            Jangan ragu untuk menghubungi saya!
                        </p>

                        <div className="flex flex-wrap justify-center gap-6 mb-12">

                            <a
                                href="https://mail.google.com/mail/?view=cm&fs=1&to=fajeribrahim64@gmail.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 px-6 py-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all"
                            >
                                <HiOutlineMail className="text-blue-600" size={24} />
                                <span className="text-slate-700">fajeribrahim64@gmail.com</span>
                            </a>

                            <a
                                href="https://github.com/fu-fufajer"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 px-6 py-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all"
                            >
                                <FaGithub className="text-slate-700" size={24} />
                                <span className="text-slate-700">GitHub</span>
                            </a>

                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 px-6 py-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all"
                            >
                                <FaLinkedin className="text-blue-600" size={24} />
                                <span className="text-slate-700">LinkedIn</span>
                            </a>

                        </div>
                    </div>
                </div>
            </section>

            <footer className="bg-slate-800 text-white py-8">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <p className="text-slate-400">
                        © 2026 Portfolio. Fajer Ibrahim
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default App;