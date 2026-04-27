// import removed due to missing social icons in newer lucide-react versions

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a] py-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <p className="text-white font-bold text-lg mb-2">do my project</p>
          <p className="text-sm text-gray-500">Empowering students with expert solutions.</p>
        </div>
        
        <div className="flex flex-col items-center md:items-start text-sm text-gray-400 gap-1">
          <a href="mailto:domyprojectbd@gmail.com" className="hover:text-primary transition-colors">
            domyprojectbd@gmail.com
          </a>
          <a href="tel:+8801857753934" className="hover:text-primary transition-colors">
            +880 1857-753934
          </a>
        </div>

        <div className="flex items-center gap-4">
          <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-primary hover:text-black transition-all group">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-hover:text-black"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
          </a>
          <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-primary hover:text-black transition-all group">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-hover:text-black"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
          </a>
          <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-primary hover:text-black transition-all group">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-hover:text-black"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path></svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
