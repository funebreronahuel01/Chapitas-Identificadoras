import React, { useState, useEffect } from 'react';
import { ShoppingCart, Heart, Coffee, Star, Menu, X, Instagram, Phone, Mail, Trash2, Plus, Minus, CreditCard, Send } from 'lucide-react';

// --- DATOS DE EJEMPLO (CATÁLOGO) ---
// Aquí puedes editar tus productos, precios e imágenes
const PRODUCTOS_INICIALES = [
  {
    id: 1,
    nombre: "Chapita Huesito",
    precio: 2500,
    categoria: "chapitas",
    descripcion: "Acero inoxidable, grabado láser profundo. Incluye argolla.",
    imagen: "https://placehold.co/400x400/e2e8f0/1e293b?text=Chapita+Hueso",
    requierePersonalizacion: true
  },
  {
    id: 2,
    nombre: "Chapita Círculo",
    precio: 2200,
    categoria: "chapitas",
    descripcion: "Diseño minimalista, varios colores disponibles.",
    imagen: "https://placehold.co/400x400/e2e8f0/1e293b?text=Chapita+Circulo",
    requierePersonalizacion: true
  },
  {
    id: 3,
    nombre: "Chapita Corazón",
    precio: 2500,
    categoria: "chapitas",
    descripcion: "Para los más románticos. Grabado de ambos lados.",
    imagen: "https://placehold.co/400x400/e2e8f0/1e293b?text=Chapita+Corazon",
    requierePersonalizacion: true
  },
  {
    id: 4,
    nombre: "Taza Mágica",
    precio: 5500,
    categoria: "tazas",
    descripcion: "Revela la imagen con el calor. Ideal para regalos sorpresa.",
    imagen: "https://placehold.co/400x400/fff1f2/be123c?text=Taza+Magica",
    requierePersonalizacion: true
  },
  {
    id: 5,
    nombre: "Taza Polímero (Irrompible)",
    precio: 3500,
    categoria: "tazas",
    descripcion: "Ideal para niños o camping. No se rompe, apta microondas.",
    imagen: "https://placehold.co/400x400/fff1f2/be123c?text=Taza+Polimero",
    requierePersonalizacion: true
  },
  {
    id: 6,
    nombre: "Taza Cerámica Premium",
    precio: 4800,
    categoria: "tazas",
    descripcion: "Calidad AAA, colores vibrantes y acabado brillante.",
    imagen: "https://placehold.co/400x400/fff1f2/be123c?text=Taza+Ceramica",
    requierePersonalizacion: true
  }
];

// --- COMPONENTE PRINCIPAL ---
export default function App() {
  const [vista, setVista] = useState('inicio'); // inicio, catalogo, carrito, contacto
  const [carrito, setCarrito] = useState([]);
  const [filtroCategoria, setFiltroCategoria] = useState('todos');
  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false);
  const [notificacion, setNotificacion] = useState(null);

  // Estados para personalización temporal antes de añadir al carrito
  const [textoPersonalizado, setTextoPersonalizado] = useState({});

  // Calcular total del carrito
  const totalCarrito = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

  // Agregar al carrito
  const agregarAlCarrito = (producto) => {
    const personalizacion = textoPersonalizado[producto.id] || "";
    
    if (producto.requierePersonalizacion && !personalizacion.trim()) {
      mostrarNotificacion("Por favor, escribe el nombre o frase para personalizar.", "error");
      return;
    }

    const itemExistente = carrito.find(item => item.id === producto.id && item.personalizacion === personalizacion);

    if (itemExistente) {
      setCarrito(carrito.map(item => 
        (item.id === producto.id && item.personalizacion === personalizacion)
          ? { ...item, cantidad: item.cantidad + 1 } 
          : item
      ));
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1, personalizacion }]);
    }
    
    // Limpiar input y mostrar éxito
    setTextoPersonalizado({ ...textoPersonalizado, [producto.id]: "" });
    mostrarNotificacion(`¡${producto.nombre} agregado al carrito!`, "exito");
  };

  // Eliminar del carrito
  const eliminarDelCarrito = (index) => {
    const nuevoCarrito = [...carrito];
    nuevoCarrito.splice(index, 1);
    setCarrito(nuevoCarrito);
  };

  // Mostrar notificaciones temporales
  const mostrarNotificacion = (mensaje, tipo) => {
    setNotificacion({ mensaje, tipo });
    setTimeout(() => setNotificacion(null), 3000);
  };

  // Generar link de WhatsApp
  const finalizarCompraWhatsApp = () => {
    const telefono = "5491112345678"; // ¡REEMPLAZA ESTO CON TU NÚMERO!
    let mensaje = "Hola! Quiero realizar el siguiente pedido:%0A%0A";
    
    carrito.forEach(item => {
      mensaje += `- ${item.cantidad}x ${item.nombre} ($${item.precio})%0A`;
      if(item.personalizacion) mensaje += `  *Personalizado:* "${item.personalizacion}"%0A`;
    });
    
    mensaje += `%0A*Total: $${totalCarrito}*`;
    mensaje += "%0A%0A¿Cómo podemos coordinar el pago y envío?";
    
    window.open(`https://wa.me/${telefono}?text=${mensaje}`, '_blank');
  };

  // Simular Mercado Pago
  const pagarMercadoPago = () => {
    // Aquí normalmente iría a un link de pago generado o un alias
    alert("Redirigiendo a Mercado Pago... (En una app real, aquí iría tu Link de Pago o Alias)");
    // window.open('TU_LINK_DE_MERCADO_PAGO', '_blank');
  };

  // Renderizado condicional de la vista
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      
      {/* --- HEADER --- */}
      <nav className="bg-teal-600 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo */}
          <div 
            onClick={() => setVista('inicio')} 
            className="flex items-center space-x-2 cursor-pointer hover:opacity-90 transition"
          >
            <div className="bg-white p-1.5 rounded-full text-teal-600">
              <Heart size={20} fill="currentColor" />
            </div>
            <span className="text-xl font-bold tracking-tight">Chapis & Tazas</span>
          </div>

          {/* Menú Desktop */}
          <div className="hidden md:flex space-x-8 font-medium">
            <button onClick={() => setVista('inicio')} className={`hover:text-teal-200 transition ${vista === 'inicio' ? 'text-white' : 'text-teal-100'}`}>Inicio</button>
            <button onClick={() => setVista('catalogo')} className={`hover:text-teal-200 transition ${vista === 'catalogo' ? 'text-white' : 'text-teal-100'}`}>Catálogo</button>
            <button onClick={() => setVista('contacto')} className={`hover:text-teal-200 transition ${vista === 'contacto' ? 'text-white' : 'text-teal-100'}`}>Contacto</button>
          </div>

          {/* Iconos Derecha */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setVista('carrito')}
              className="relative p-2 hover:bg-teal-700 rounded-full transition"
            >
              <ShoppingCart size={24} />
              {carrito.length > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full animate-pulse">
                  {carrito.reduce((acc, item) => acc + item.cantidad, 0)}
                </span>
              )}
            </button>
            
            {/* Botón Menú Móvil */}
            <button 
              className="md:hidden p-1"
              onClick={() => setMenuMovilAbierto(!menuMovilAbierto)}
            >
              {menuMovilAbierto ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Menú Móvil Desplegable */}
        {menuMovilAbierto && (
          <div className="md:hidden bg-teal-700 p-4 space-y-3 shadow-inner">
            <button onClick={() => {setVista('inicio'); setMenuMovilAbierto(false)}} className="block w-full text-left py-2 px-4 hover:bg-teal-800 rounded text-white">Inicio</button>
            <button onClick={() => {setVista('catalogo'); setMenuMovilAbierto(false)}} className="block w-full text-left py-2 px-4 hover:bg-teal-800 rounded text-white">Catálogo</button>
            <button onClick={() => {setVista('contacto'); setMenuMovilAbierto(false)}} className="block w-full text-left py-2 px-4 hover:bg-teal-800 rounded text-white">Contacto</button>
          </div>
        )}
      </nav>

      {/* --- CONTENIDO PRINCIPAL --- */}
      <main className="container mx-auto px-4 py-8 min-h-[80vh]">
        
        {/* NOTIFICACIÓN TOAST */}
        {notificacion && (
          <div className={`fixed bottom-5 right-5 z-50 px-6 py-3 rounded-lg shadow-xl text-white transform transition-all duration-500 flex items-center ${notificacion.tipo === 'error' ? 'bg-red-500' : 'bg-green-600'}`}>
            <span>{notificacion.mensaje}</span>
          </div>
        )}

        {/* VISTA: INICIO */}
        {vista === 'inicio' && (
          <div className="space-y-12">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-teal-500 to-emerald-600 rounded-3xl p-8 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Detalles que enamoran</h1>
                <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-2xl mx-auto">
                  Personalizamos chapitas para la seguridad de tu mascota y tazas únicas para tus momentos especiales.
                </p>
                <button 
                  onClick={() => setVista('catalogo')}
                  className="bg-white text-teal-600 px-8 py-3 rounded-full font-bold text-lg shadow-lg hover:bg-gray-100 transform hover:scale-105 transition duration-300"
                >
                  Ver Catálogo
                </button>
              </div>
              {/* Elementos decorativos de fondo */}
              <Coffee className="absolute top-10 left-10 text-white opacity-10 w-32 h-32 rotate-12" />
              <Heart className="absolute bottom-10 right-10 text-white opacity-10 w-40 h-40 -rotate-12" />
            </div>

            {/* Categorías Destacadas */}
            <div className="grid md:grid-cols-2 gap-8">
              <div 
                onClick={() => { setFiltroCategoria('chapitas'); setVista('catalogo'); }}
                className="group cursor-pointer bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden border border-gray-100"
              >
                <div className="h-48 bg-slate-200 overflow-hidden relative">
                  <img src="https://placehold.co/600x400/e2e8f0/1e293b?text=Mascotas" alt="Mascotas" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center group-hover:bg-opacity-20 transition">
                    <h3 className="text-3xl font-bold text-white flex items-center gap-2"><Heart size={30} className="text-pink-500 fill-current" /> Para Mascotas</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600">Chapitas de identificación grabadas, collares y más.</p>
                </div>
              </div>

              <div 
                onClick={() => { setFiltroCategoria('tazas'); setVista('catalogo'); }}
                className="group cursor-pointer bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden border border-gray-100"
              >
                <div className="h-48 bg-slate-200 overflow-hidden relative">
                  <img src="https://placehold.co/600x400/fff1f2/be123c?text=Tazas+Unicas" alt="Tazas" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center group-hover:bg-opacity-20 transition">
                    <h3 className="text-3xl font-bold text-white flex items-center gap-2"><Coffee size={30} className="text-orange-400" /> Sublimación</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600">Tazas de cerámica, mágicas y polímero con tus fotos.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VISTA: CATÁLOGO */}
        {vista === 'catalogo' && (
          <div>
            <div className="flex flex-col md:flex-row justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4 md:mb-0">Nuestro Catálogo</h2>
              
              {/* Filtros */}
              <div className="flex space-x-2 bg-white p-1 rounded-lg shadow-sm border border-gray-200">
                <button 
                  onClick={() => setFiltroCategoria('todos')}
                  className={`px-4 py-2 rounded-md transition ${filtroCategoria === 'todos' ? 'bg-teal-600 text-white shadow' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  Todos
                </button>
                <button 
                  onClick={() => setFiltroCategoria('chapitas')}
                  className={`px-4 py-2 rounded-md transition ${filtroCategoria === 'chapitas' ? 'bg-teal-600 text-white shadow' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  Chapitas
                </button>
                <button 
                  onClick={() => setFiltroCategoria('tazas')}
                  className={`px-4 py-2 rounded-md transition ${filtroCategoria === 'tazas' ? 'bg-teal-600 text-white shadow' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  Tazas
                </button>
              </div>
            </div>

            {/* Grid de Productos */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PRODUCTOS_INICIALES
                .filter(p => filtroCategoria === 'todos' || p.categoria === filtroCategoria)
                .map(producto => (
                <div key={producto.id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 border border-gray-100 flex flex-col">
                  <div className="h-64 overflow-hidden relative group">
                    <img src={producto.imagen} alt={producto.nombre} className="w-full h-full object-cover transition duration-500 group-hover:scale-110" />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full font-bold text-teal-700 shadow-sm">
                      ${producto.precio}
                    </div>
                  </div>
                  
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">{producto.nombre}</h3>
                    <p className="text-gray-500 text-sm mb-4 flex-grow">{producto.descripcion}</p>
                    
                    {/* Input Personalización */}
                    {producto.requierePersonalizacion && (
                      <div className="mb-4">
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                          {producto.categoria === 'chapitas' ? 'Nombre / Teléfono:' : 'Nombre / Frase:'}
                        </label>
                        <input 
                          type="text" 
                          placeholder="Escribe aquí para personalizar..."
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                          value={textoPersonalizado[producto.id] || ""}
                          onChange={(e) => setTextoPersonalizado({...textoPersonalizado, [producto.id]: e.target.value})}
                        />
                      </div>
                    )}

                    <button 
                      onClick={() => agregarAlCarrito(producto)}
                      className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl transition flex items-center justify-center space-x-2"
                    >
                      <Plus size={18} />
                      <span>Agregar al Carrito</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VISTA: CARRITO */}
        {vista === 'carrito' && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <ShoppingCart className="text-teal-600" /> Tu Carrito
            </h2>

            {carrito.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
                <div className="bg-gray-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 text-gray-400">
                  <ShoppingCart size={40} />
                </div>
                <h3 className="text-xl font-medium text-gray-700 mb-2">Tu carrito está vacío</h3>
                <p className="text-gray-500 mb-6">¡Tenemos cosas hermosas esperando por ti!</p>
                <button 
                  onClick={() => setVista('catalogo')}
                  className="bg-teal-600 text-white px-6 py-2 rounded-full font-medium hover:bg-teal-700 transition"
                >
                  Ir al Catálogo
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-3 gap-8">
                {/* Lista de Items */}
                <div className="md:col-span-2 space-y-4">
                  {carrito.map((item, index) => (
                    <div key={index} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 items-center">
                      <img src={item.imagen} alt={item.nombre} className="w-20 h-20 rounded-lg object-cover bg-gray-100" />
                      <div className="flex-grow">
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold text-gray-800">{item.nombre}</h4>
                          <span className="font-bold text-teal-600">${item.precio * item.cantidad}</span>
                        </div>
                        {item.personalizacion && (
                           <div className="text-sm text-gray-500 mt-1 bg-gray-50 inline-block px-2 py-0.5 rounded border border-gray-100">
                             ✏️ "{item.personalizacion}"
                           </div>
                        )}
                        <div className="flex justify-between items-center mt-3">
                           <span className="text-sm text-gray-500">Precio unitario: ${item.precio}</span>
                           <button 
                            onClick={() => eliminarDelCarrito(index)}
                            className="text-red-500 hover:bg-red-50 p-1 rounded transition"
                            title="Eliminar"
                           >
                             <Trash2 size={18} />
                           </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Resumen de Compra */}
                <div className="md:col-span-1">
                  <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 sticky top-24">
                    <h3 className="text-lg font-bold mb-4 border-b pb-2">Resumen</h3>
                    
                    <div className="space-y-2 mb-6 text-gray-600">
                      <div className="flex justify-between">
                        <span>Productos</span>
                        <span>{carrito.reduce((acc, item) => acc + item.cantidad, 0)}</span>
                      </div>
                      <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t">
                        <span>Total</span>
                        <span>${totalCarrito}</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <button 
                        onClick={finalizarCompraWhatsApp}
                        className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl shadow-lg transition flex items-center justify-center gap-2"
                      >
                        <Send size={20} /> Pedir por WhatsApp
                      </button>
                      
                      <button 
                        onClick={pagarMercadoPago}
                        className="w-full bg-[#009EE3] hover:bg-[#008ED0] text-white font-bold py-3 rounded-xl shadow-lg transition flex items-center justify-center gap-2"
                      >
                        <CreditCard size={20} /> Pagar con Mercado Pago
                      </button>
                      <p className="text-xs text-center text-gray-400 mt-2">
                        Al elegir WhatsApp, coordinaremos el diseño final antes del pago.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* VISTA: CONTACTO */}
        {vista === 'contacto' && (
          <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="bg-teal-600 p-8 text-center text-white">
              <h2 className="text-3xl font-bold mb-2">¡Contáctanos!</h2>
              <p className="opacity-90">¿Tienes una idea especial? ¿Dudas con el diseño?</p>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <a href="#" className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition border border-gray-100">
                  <div className="bg-green-100 text-green-600 p-3 rounded-full">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">WhatsApp</p>
                    <p className="font-bold text-gray-800">+54 9 11 1234 5678</p>
                  </div>
                </a>
                
                <a href="#" className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition border border-gray-100">
                  <div className="bg-pink-100 text-pink-600 p-3 rounded-full">
                    <Instagram size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Instagram</p>
                    <p className="font-bold text-gray-800">@chapis_tazas</p>
                  </div>
                </a>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-bold mb-4 text-gray-800">Envíanos un mensaje directo</h3>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Mensaje enviado (simulado)'); }}>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                    <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mensaje</label>
                    <textarea rows="4" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none" required></textarea>
                  </div>
                  <button type="submit" className="w-full bg-teal-600 text-white font-bold py-3 rounded-xl hover:bg-teal-700 transition">
                    Enviar Consulta
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-gray-800 text-gray-300 py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4 text-white">
              <Heart size={20} className="text-teal-500" />
              <span className="text-xl font-bold">Chapis & Tazas</span>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Creando recuerdos imborrables para tus mascotas y tus mañanas de café. Calidad y amor en cada detalle.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => setVista('inicio')} className="hover:text-teal-400">Inicio</button></li>
              <li><button onClick={() => setVista('catalogo')} className="hover:text-teal-400">Catálogo</button></li>
              <li><button onClick={() => setVista('contacto')} className="hover:text-teal-400">Contacto</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Medios de Pago</h4>
            <div className="flex gap-2">
              <div className="bg-white/10 px-3 py-1 rounded text-xs">Mercado Pago</div>
              <div className="bg-white/10 px-3 py-1 rounded text-xs">Transferencia</div>
              <div className="bg-white/10 px-3 py-1 rounded text-xs">Efectivo</div>
            </div>
            <div className="mt-4 text-xs opacity-50">
              © {new Date().getFullYear()} Chapis & Tazas. Hecho con ♥
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}