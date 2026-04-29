import React, { useState } from 'react';
import { 
  Building2, 
  Calculator, 
  IdCard, 
  LineChart, 
  Users, 
  ChevronRight, 
  Phone, 
  Mail, 
  Menu, 
  X, 
  ShieldCheck, 
  Globe2, 
  CheckCircle2, 
  ArrowRight,
  ChevronDown,
  FileText
} from 'lucide-react';

/**
 * 🛠️ PANEL DE CONFIGURACIÓN DE MARCA Y CONTENIDOS
 */
const CONFIG = {
  logoUrl: "https://i.imgur.com/yIh3faQ.png", 
  nombrePrincipal: "EverTrue",
  apellidoMarca: "Tax Advisors",            
  eslogan: "Trusted Financial Solutions",
  
  // Títulos de Secciones
  heroTitle: "Estrategia Sin Fronteras",
  leadershipTitle: "Experiencia y Confianza",
  
  // Información de Contacto
  whatsappNumber: "6363778894", // Agregado para el redireccionamiento
  phone: "636-377-8894",
  email: "financial@everttax.com",
  
  // 📄 CONTENIDOS LEGALES EDITABLES
  legalTexts: {
    privacidad: {
      titulo: "Privacidad de Datos",
      cuerpo: "En EverTrue Tax Advisors, la confidencialidad es nuestra norma absoluta. Manejamos sus datos de identificación (SSN, ITIN, EIN) bajo protocolos de encriptación de grado bancario. Su información solo se utiliza para trámites oficiales ante el IRS y agencias estatales, nunca se comparte con terceros para fines comerciales o de publicidad."
    },
    terminos: {
      titulo: "Términos del Servicio",
      cuerpo: "Nuestra asesoría se basa exclusivamente en la documentación e información proporcionada por el cliente. No somos responsables por errores derivados de omisiones o información inexacta entregada por el usuario. Los tiempos de respuesta del IRS son externos a nuestra gestión operativa y pueden variar según la temporada."
    },
    politicaDatos: {
      titulo: "Política de Manejo de Datos",
      cuerpo: "Esta política describe cómo recolectamos y almacenamos la información financiera de su empresa. Los registros contables (Bookkeeping) se mantienen en servidores seguros y solo personal autorizado tiene acceso para la preparación de reportes. Usted puede solicitar la revisión o eliminación de sus datos en cualquier momento."
    }
  },

  colorNavy: "#002855",
  colorRed: "#C41230"
};

/**
 * Componente Modal para Documentación Legal
 */
const Modal = ({ isOpen, onClose, type }) => {
  if (!isOpen || !type) return null;
  const content = CONFIG.legalTexts[type];

  return (
    <div className="fixed inset-0 z- flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300 text-left">
      <div className="bg-white rounded-[2.5rem] max-w-2xl w-full p-8 md:p-12 shadow-2xl relative animate-in zoom-in-95 duration-300">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors">
          <X size={24} />
        </button>
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 bg-slate-50 rounded-xl text-[#C41230]"><FileText size={24} /></div>
          <h3 className="text-3xl font-display font-bold text-[#002855]">{content.titulo}</h3>
        </div>
        <div className="text-slate-600 leading-relaxed space-y-4 max-h-[50vh] overflow-y-auto pr-4 custom-scrollbar">
          <p>{content.cuerpo}</p>
        </div>
        <button onClick={onClose} className="mt-8 w-full py-4 bg-[#002855] text-white rounded-full font-bold uppercase tracking-widest text-sm hover:bg-[#001d3d] transition-colors">
          Cerrar
        </button>
      </div>
    </div>
  );
};

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [modalType, setModalType] = useState(null);

  // ESTADO PARA EL FORMULARIO (Agregado para WhatsApp)
  const [formData, setFormData] = useState({
    nombre: '',
    servicio: 'Empresas / LLC'
  });

  // LÓGICA DE ENVÍO (Agregado para WhatsApp)
  const handleWhatsAppRedirect = (e) => {
    e.preventDefault();
    const mensaje = `Hola EverTrue, mi nombre es ${formData.nombre}. Estoy interesado en el servicio de: ${formData.servicio}. Por favor, contáctenme para una asesoría.`;
    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  };

  const services = [
    {
      title: 'Formación de Empresas',
      subtitle: 'Business Formation',
      desc: 'Configuración de LLC y Corporaciones con enfoque en protección de activos.',
      icon: <Building2 className="w-8 h-8" />
    },
    {
      title: 'Preparación de Impuestos',
      subtitle: 'Tax Preparation',
      desc: 'Estrategias fiscales personalizadas para minimizar su carga tributaria legal.',
      icon: <Calculator className="w-8 h-8" />
    },
    {
      title: 'Servicios de ITIN',
      subtitle: 'Identificación Fiscal',
      desc: 'Gestión profesional para obtener o renovar su número de identificación fiscal.',
      icon: <IdCard className="w-8 h-8" />
    },
    {
      title: 'Contabilidad Integral',
      subtitle: 'Bookkeeping',
      desc: 'Control financiero mensual y reportes listos para la temporada de impuestos.',
      icon: <LineChart className="w-8 h-8" />
    },
    {
      title: 'Gestión de Nómina',
      subtitle: 'Payroll Services',
      desc: 'Administración de salarios y cumplimiento laboral estatal y federal.',
      icon: <Users className="w-8 h-8" />
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 overflow-x-hidden">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Playfair+Display:wght@700;800&display=swap');
          :root { --navy: ${CONFIG.colorNavy}; --red: ${CONFIG.colorRed}; }
          .font-display { font-family: 'Playfair Display', serif; }
          .font-sans { font-family: 'Montserrat', sans-serif; }
          * { font-style: normal !important; }
          html { scroll-behavior: smooth; }
          .custom-scrollbar::-webkit-scrollbar { width: 4px; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
          
          .logo-blend {
            mix-blend-mode: multiply;
          }

          .service-card-relief {
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          }
          .service-card-relief:hover {
            transform: translateY(-12px) scale(1.02);
            box-shadow: 0 25px 50px -12px rgba(0, 40, 85, 0.15);
            border-color: rgba(196, 18, 48, 0.3);
          }
        `}
      </style>

      {/* Navegación */}
      <nav className="fixed w-full z-50 bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-28">
            <div className="flex items-center gap-6">
              <img src={CONFIG.logoUrl} alt="Logo" className="h-20 w-auto object-contain logo-blend" />
              <div className="hidden lg:block border-l border-slate-200 pl-6 py-2 leading-tight text-left">
                <span className="block text-2xl font-extrabold tracking-tighter text-[#002855] uppercase">{CONFIG.nombrePrincipal}</span>
                <span className="block text-[11px] tracking-[0.3em] text-[#C41230] font-bold uppercase mt-1">{CONFIG.apellidoMarca}</span>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-10 text-xs font-bold uppercase tracking-widest text-slate-500">
              <a href="#inicio" className="hover:text-[#002855] transition-colors">Inicio</a>
              <a href="#servicios" className="hover:text-[#002855] transition-colors">Servicios</a>
              <a href="#liderazgo" className="hover:text-[#002855] transition-colors">Liderazgo</a>
              <a href="#contacto" className="px-8 py-3 bg-[#C41230] text-white rounded-full hover:scale-105 transition-all shadow-lg">Consulta Gratuita</a>
            </div>

            <button className="md:hidden p-2 text-[#002855]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 px-6 py-8 space-y-6 shadow-xl animate-in slide-in-from-top duration-300 text-left">
            <a href="#inicio" onClick={() => setIsMenuOpen(false)} className="block text-sm font-bold uppercase tracking-widest text-slate-600">Inicio</a>
            <a href="#servicios" onClick={() => setIsMenuOpen(false)} className="block text-sm font-bold uppercase tracking-widest text-slate-600">Servicios</a>
            <a href="#liderazgo" onClick={() => setIsMenuOpen(false)} className="block text-sm font-bold uppercase tracking-widest text-slate-600">Liderazgo</a>
            <a href="#contacto" onClick={() => setIsMenuOpen(false)} className="block text-sm font-bold uppercase tracking-widest text-[#C41230]">Contacto</a>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="inicio" className="relative pt-48 pb-24 bg-[#002855] text-white overflow-hidden text-left">
        <div className="absolute top-0 right-0 w-1/4 h-full bg-white/5 -skew-x-12 translate-x-1/3" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <h1 className="text-5xl md:text-7xl font-display font-extrabold leading-tight mb-8 max-w-4xl">{CONFIG.heroTitle}</h1>
          <p className="text-xl text-slate-300 mb-12 max-w-2xl font-medium">Excelencia financiera y cumplimiento fiscal bilingüe para su empresa en los Estados Unidos.</p>
          <a href="#contacto" className="inline-flex px-12 py-6 bg-[#C41230] rounded-full font-bold uppercase text-sm tracking-widest shadow-2xl hover:scale-105 transition-all">Iniciar Asesoría</a>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center mb-20">
          <h2 className="text-[#C41230] text-[12px] font-extrabold uppercase tracking-[0.4em] mb-6">Nuestras Soluciones</h2>
          <h3 className="text-4xl md:text-5xl font-display text-[#002855] font-bold">Servicios Corporativos</h3>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-wrap justify-center gap-10">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card-relief w-full md:w-[calc(50%-20px)] lg:w-[calc(33.33%-27px)] p-12 bg-white border border-slate-100 rounded-[3rem] shadow-premium text-center flex flex-col items-center cursor-default"
            >
              <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center text-[#002855] mb-8 transition-colors group-hover:bg-[#002855] group-hover:text-white">
                {service.icon}
              </div>
              <h4 className="text-[11px] font-extrabold text-[#C41230] mb-3 uppercase tracking-widest">{service.subtitle}</h4>
              <h5 className="text-2xl font-bold text-[#002855] mb-5">{service.title}</h5>
              <p className="text-slate-600 leading-relaxed font-medium text-sm">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Liderazgo */}
      <section id="liderazgo" className="py-32 bg-white border-t border-slate-50 text-left">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-[12px] font-extrabold tracking-[0.4em] text-[#C41230] mb-6 uppercase">Trayectoria</h2>
            <h3 className="text-4xl md:text-6xl font-display text-[#002855] font-bold mb-10 leading-tight">{CONFIG.leadershipTitle}</h3>
            <p className="text-xl text-slate-600 font-medium leading-relaxed mb-12">Un liderazgo comprometido con la transparencia y el éxito financiero de cada cliente.</p>
            <div className="space-y-6">
              <div className="flex items-center gap-4"><ShieldCheck className="text-[#C41230]" /><span className="font-bold text-[#002855]">Cumplimiento con el IRS</span></div>
              <div className="flex items-center gap-4"><Globe2 className="text-[#C41230]" /><span className="font-bold text-[#002855]">Soporte Global Bilingüe</span></div>
            </div>
          </div>
          <div className="bg-[#002855] p-16 rounded-[4rem] text-white shadow-2xl relative">
            <p className="text-2xl font-display italic leading-relaxed">"Convertimos obligaciones fiscales en oportunidades estratégicas para su negocio."</p>
          </div>
        </div>
      </section>

      {/* Contacto (WhatsApp Integrado) */}
      <section id="contacto" className="py-32 bg-white text-left">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-[#002855] rounded-[5rem] p-10 md:p-24 grid grid-cols-1 lg:grid-cols-2 gap-20 text-white shadow-2xl">
            <div>
              <h3 className="text-5xl md:text-7xl font-display font-bold mb-8 leading-tight">Contacto</h3>
              <p className="text-white/60 text-xl mb-12 leading-relaxed">Estamos listos para construir su base financiera en los Estados Unidos.</p>
              <div className="space-y-8">
                <div className="flex items-center gap-6"><Phone className="text-[#C41230]" /><span className="text-xl font-bold">{CONFIG.phone}</span></div>
                <div className="flex items-center gap-6"><Mail className="text-[#C41230]" /><span className="text-xl font-bold lowercase">{CONFIG.email}</span></div>
              </div>
            </div>
            <div className="bg-white p-12 rounded-[4rem] text-slate-900 shadow-xl">
              <form className="space-y-8" onSubmit={handleWhatsAppRedirect}>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Nombre Completo</label>
                  <input 
                    type="text" 
                    required
                    value={formData.nombre}
                    onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                    className="w-full px-6 py-4 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-[#002855] outline-none font-medium" 
                    placeholder="Su nombre" 
                  />
                </div>
                <div className="space-y-2 relative">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Servicio de Interés</label>
                  <div className="relative">
                    <select 
                      value={formData.servicio}
                      onChange={(e) => setFormData({...formData, servicio: e.target.value})}
                      className="w-full px-8 py-5 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-[#002855] outline-none appearance-none cursor-pointer font-medium"
                    >
                      <option>Empresas / LLC</option>
                      <option>Taxes / Impuestos</option>
                      <option>ITIN</option>
                      <option>Bookkeeping / Nómina</option>
                    </select>
                    <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>
                </div>
                <button type="submit" className="w-full py-6 bg-[#25D366] text-white rounded-full font-bold uppercase tracking-widest shadow-xl flex items-center justify-center gap-3 hover:scale-[1.02] transition-all text-lg shadow-[#25D366]/20">
                  Enviar a WhatsApp <ArrowRight size={24} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 bg-white border-t border-slate-100 text-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <img 
            src={CONFIG.logoUrl} 
            alt="Footer Logo" 
            className="h-44 mx-auto mb-12 hover:scale-105 transition-transform logo-blend" 
          />
          <div className="flex flex-wrap justify-center gap-8 md:gap-12 text-xs font-bold text-slate-400 uppercase tracking-widest mb-12">
            <button onClick={() => setModalType('privacidad')} className="hover:text-[#C41230] transition-colors">Privacidad</button>
            <button onClick={() => setModalType('terminos')} className="hover:text-[#C41230] transition-colors">Términos</button>
            <button onClick={() => setModalType('politicaDatos')} className="hover:text-[#C41230] transition-colors">Política de Datos</button>
            <span className="text-[#002855]">MO & FL, USA</span>
          </div>
          <p className="text-[10px] text-slate-300 font-bold uppercase tracking-[0.4em]">© {new Date().getFullYear()} EverTrue Tax Advisors LLC. Todos los derechos reservados.</p>
        </div>
      </footer>

      {/* Componente Modal */}
      <Modal 
        isOpen={!!modalType} 
        onClose={() => setModalType(null)} 
        type={modalType} 
      />
    </div>
  );
};

export default App;