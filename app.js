/* ==========================================================
   Sign Builder Pro — Lógica principal (React + JSX)
   Compilado en el navegador por Babel Standalone.
   No requiere build step.
   ========================================================== */

const { useState, useEffect, useRef } = React;

/* ----------------------------------------------------------
   Adaptador de Lucide
   La librería Lucide UMD expone los íconos como objetos
   { "icon-name": [...nodes...] }. Creamos un wrapper que
   devuelve un componente React para cada nombre de ícono,
   imitando la API de lucide-react.
   ---------------------------------------------------------- */
const createLucideIcon = (name) => {
  return ({ size = 24, strokeWidth = 2, fill = 'none', color = 'currentColor', className = '', style = {}, ...props }) => {
    const ref = useRef(null);
    useEffect(() => {
      if (!ref.current) return;
      ref.current.innerHTML = '';
      const iconData = window.lucide.icons[name];
      if (!iconData) return;
      const svg = window.lucide.createElement(iconData);
      svg.setAttribute('width', size);
      svg.setAttribute('height', size);
      svg.setAttribute('stroke-width', strokeWidth);
      svg.setAttribute('fill', fill);
      svg.setAttribute('stroke', color);
      ref.current.appendChild(svg);
    }, [size, strokeWidth, fill, color]);

    return React.createElement('span', {
      ref,
      className: 'inline-flex items-center justify-center ' + className,
      style: { width: size, height: size, lineHeight: 0, ...style },
      ...props
    });
  };
};

// Mapeo de nombres (React PascalCase -> Lucide kebab-case)
const Plus = createLucideIcon('plus');
const X = createLucideIcon('x');
const Trash2 = createLucideIcon('trash-2');
const DollarSign = createLucideIcon('dollar-sign');
const Moon = createLucideIcon('moon');
const Sun = createLucideIcon('sun');
const ChevronLeft = createLucideIcon('chevron-left');
const ChevronRight = createLucideIcon('chevron-right');
const ChevronDown = createLucideIcon('chevron-down');
const ImageIcon = createLucideIcon('image');
const Loader2 = createLucideIcon('loader-2');
const Sparkles = createLucideIcon('sparkles');
const RefreshCcw = createLucideIcon('refresh-ccw');
const Box = createLucideIcon('box');
const Upload = createLucideIcon('upload');
const Type = createLucideIcon('type');
const Layers = createLucideIcon('layers');
const MousePointer2 = createLucideIcon('mouse-pointer-2');
const Circle = createLucideIcon('circle');
const Square = createLucideIcon('square');
const RectangleHorizontal = createLucideIcon('rectangle-horizontal');
const Heart = createLucideIcon('heart');
const Star = createLucideIcon('star');
const Triangle = createLucideIcon('triangle');
const Hexagon = createLucideIcon('hexagon');
const Send = createLucideIcon('send');
const User = createLucideIcon('user');
const Mail = createLucideIcon('mail');
const Palette = createLucideIcon('palette');
const Ruler = createLucideIcon('ruler');

/* ----------------------------------------------------------
   Componente principal de la aplicación
   ---------------------------------------------------------- */
const App = () => {
  // --- Catálogos de Configuración ---
  const fontOptions = [
    { name: 'Impact (Narrow Bold)', family: '"Impact", sans-serif' },
    { name: 'Archivo Narrow', family: '"Archivo Narrow", sans-serif' },
    { name: 'Inter Black (Heavy)', family: '"Inter", sans-serif', weight: '900' },
    { name: 'Montserrat Bold', family: '"Montserrat", sans-serif', weight: '700' },
    { name: 'Playfair Display (Serif)', family: '"Playfair Display", serif', weight: '700' },
    { name: 'Libre Baskerville', family: '"Libre Baskerville", serif' },
    { name: 'Oswald Bold', family: '"Oswald", sans-serif', weight: '700' },
    { name: 'Bebas Neue (Narrow)', family: '"Bebas Neue", sans-serif' },
    { name: 'Pacifico (Cursiva)', family: '"Pacifico", cursive' },
    { name: 'Lobster (Cursiva Ancha)', family: '"Lobster", cursive' },
    { name: 'Abril Fatface', family: '"Abril Fatface", serif' },
    { name: 'Permanent Marker', family: '"Permanent Marker", cursive' }
  ];

  const colorOptions = [
    { name: 'Blanco', hex: '#ffffff' },
    { name: 'Negro', hex: '#1a1a1a' },
    { name: 'Plata/Gris', hex: '#b0b0b0' },
    { name: 'Rojo Vivo', hex: '#ff0000' },
    { name: 'Azul Real', hex: '#0047ab' },
    { name: 'Azul Navy', hex: '#000080' },
    { name: 'Verde', hex: '#008000' },
    { name: 'Amarillo', hex: '#ffff00' },
    { name: 'Naranja', hex: '#ff8c00' },
    { name: 'Rosa', hex: '#ff69b4' },
    { name: 'Morado', hex: '#800080' },
    { name: 'Dorado', hex: '#d4af37' }
  ];

  const wallImages = [
    { url: 'https://texcosigns.com/wp-content/uploads/customizer_bk/sign_custom_bk0.webp', desc: 'modern storefront' },
    { url: 'https://texcosigns.com/wp-content/uploads/customizer_bk/sign_custom_bk1.webp', desc: 'clean facade' },
    { url: 'https://texcosigns.com/wp-content/uploads/customizer_bk/sign_custom_bk2.webp', desc: 'contemporary building' },
    { url: 'https://texcosigns.com/wp-content/uploads/customizer_bk/sign_custom_bk3.webp', desc: 'contemporary building' },
    { url: 'https://texcosigns.com/wp-content/uploads/customizer_bk/sign_custom_bk4.webp', desc: 'contemporary building' },
    { url: 'https://texcosigns.com/wp-content/uploads/customizer_bk/sign_custom_bk5.webp', desc: 'contemporary building' },
    { url: 'https://texcosigns.com/wp-content/uploads/customizer_bk/sign_custom_bk6.webp', desc: 'contemporary building' },
    { url: 'https://texcosigns.com/wp-content/uploads/customizer_bk/sign_custom_bk7.webp', desc: 'contemporary building' },
    { url: 'https://texcosigns.com/wp-content/uploads/customizer_bk/sign_custom_bk8.webp', desc: 'contemporary building' },
    
  ];

  // --- Estado Global ---
  const [elements, setElements] = useState([
    { 
      id: 'initial-text', 
      type: 'text', 
      content: 'MY SIGN', 
      x: 0, 
      y: -50, 
      fontSize: 16, 
      font: fontOptions[2], 
      faceColor: colorOptions[0], 
      trimColor: colorOptions[1], 
      coilColor: colorOptions[1] 
    }
  ]);
  
  const [selectedId, setSelectedId] = useState('initial-text');
  const [useWireway, setUseWireway] = useState(false);
  const [activeWall, setActiveWall] = useState(wallImages[0]);
  const [isNight, setIsNight] = useState(false);
  const [isPanelOpen, setIsPanelOpen] = useState(true);
  const [showMeasurements, setShowMeasurements] = useState(true);
  const [wallImageError, setWallImageError] = useState(false);
  const [wallImageLoaded, setWallImageLoaded] = useState(false);
  
  // Estado de secciones colapsables del panel
  const [openSections, setOpenSections] = useState({
    elements: true,
    add: false,
    editor: true,
    mounting: false,
    quote: false
  });
  
  const toggleSection = (key) => {
    setOpenSections(prev => ({ ...prev, [key]: !prev[key] }));
  };
  
  // Refs para medir tamaños reales en DOM
  const elementRefs = useRef({});
  const [elementSizes, setElementSizes] = useState({});
  
  // Estados de Cotización
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  
  // IA
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiRenderedImage, setAiRenderedImage] = useState(null);
  const apiKey = "";

  // --- Refs y Cálculos ---
  const dragStart = useRef({ x: 0, y: 0, initialElemX: 0, initialElemY: 0 });
  const [interactionMode, setInteractionMode] = useState(null);
  const PIXELS_PER_INCH = 4.4;
  const PRICE_PER_INCH = 10;

  // Generar opciones de tamaño (8 a 36, de 2 en 2)
  const sizeOptions = [];
  for (let i = 8; i <= 36; i += 2) {
    sizeOptions.push(i);
  }

  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Archivo+Narrow:wght@700&family=Bebas+Neue&family=Inter:wght@900&family=Libre+Baskerville:wght@700&family=Lobster&family=Montserrat:wght@700&family=Oswald:wght@700&family=Pacifico&family=Permanent+Marker&family=Playfair+Display:wght@700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  // Detector de carga/error de imagen de fondo
  useEffect(() => {
    setWallImageError(false);
    setWallImageLoaded(false);
    const img = new Image();
    img.onload = () => {
      setWallImageLoaded(true);
      setWallImageError(false);
    };
    img.onerror = () => {
      setWallImageError(true);
      setWallImageLoaded(false);
    };
    img.src = activeWall.url;
  }, [activeWall]);
  useEffect(() => {
    const measureElements = () => {
      const sizes = {};
      elements.forEach(el => {
        const node = elementRefs.current[el.id];
        if (node) {
          const rect = node.getBoundingClientRect();
          sizes[el.id] = {
            width: rect.width,
            height: rect.height,
            widthInches: rect.width / PIXELS_PER_INCH,
            heightInches: rect.height / PIXELS_PER_INCH
          };
        }
      });
      setElementSizes(sizes);
    };
    // Dar tiempo al DOM a renderizar con fuentes cargadas
    const timer = setTimeout(measureElements, 50);
    // Re-medir cuando se carguen fuentes
    if (document.fonts) {
      document.fonts.ready.then(measureElements);
    }
    return () => clearTimeout(timer);
  }, [elements]);

  const selectedElement = elements.find(el => el.id === selectedId);

  // --- Manejo de Elementos ---
  const addTextElement = () => {
    const newId = `text-${Date.now()}`;
    const newElement = {
      id: newId, type: 'text', content: 'Nuevo Aviso', x: 0, y: 50, fontSize: 12, 
      font: fontOptions[0], faceColor: colorOptions[0], trimColor: colorOptions[1], coilColor: colorOptions[1]
    };
    setElements([...elements, newElement]);
    setSelectedId(newId);
  };

  const addShapeElement = (shapeType) => {
    const newId = `shape-${Date.now()}`;
    const newElement = {
      id: newId, type: 'shape', shapeType: shapeType, x: 0, y: 0, fontSize: 16, 
      faceColor: colorOptions[0], trimColor: colorOptions[1], coilColor: colorOptions[2]
    };
    setElements([...elements, newElement]);
    setSelectedId(newId);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && (file.type === "image/png" || file.type === "image/svg+xml")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newId = `img-${Date.now()}`;
        const newElement = {
          id: newId, type: 'image', content: event.target.result, x: 0, y: 0, fontSize: 16, 
          faceColor: colorOptions[0], trimColor: colorOptions[1], coilColor: colorOptions[2]
        };
        setElements([...elements, newElement]);
        setSelectedId(newId);
      };
      reader.readAsDataURL(file);
    }
  };

  const updateSelected = (updates) => {
    setElements(elements.map(el => el.id === selectedId ? { ...el, ...updates } : el));
  };

  const removeElement = (id) => {
    const newElements = elements.filter(el => el.id !== id);
    setElements(newElements);
    if (selectedId === id) setSelectedId(newElements[0]?.id || null);
  };

  // --- Precios y Medidas ---
  const totalStats = elements.reduce((acc, el) => {
    const charCount = el.type === 'text' ? el.content.replace(/\s/g, '').length : 3.0;
    const price = charCount * el.fontSize * PRICE_PER_INCH;
    return { price: acc.price + price };
  }, { price: useWireway ? 150 : 0 });

  // --- Interacción ---
  const handleStartDrag = (e, id) => {
    e.stopPropagation();
    setSelectedId(id);
    setInteractionMode('drag');
    const el = elements.find(item => item.id === id);
    dragStart.current = { x: e.clientX, y: e.clientY, initialElemX: el.x, initialElemY: el.y };
  };

  const handleGlobalMouseMove = (e) => {
    if (interactionMode === 'drag' && selectedId) {
      const deltaX = e.clientX - dragStart.current.x;
      const deltaY = e.clientY - dragStart.current.y;
      updateSelected({
        x: dragStart.current.initialElemX + deltaX,
        y: dragStart.current.initialElemY + deltaY
      });
    }
  };

  const generateAiRender = async () => {
    setIsAiLoading(true);
    const textDesc = elements.filter(el => el.type === 'text').map(el => `"${el.content}"`).join(', ');
    const prompt = `Realistic commercial sign for "Texas Commercial Signs" on facade. Premium 3D channel letters: ${textDesc}. High quality architecture photography, neon illumination night scene.`;
    
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image-preview:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseModalities: ['TEXT', 'IMAGE'] }
        })
      });
      const result = await response.json();
      const base64 = result.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData?.data;
      if (base64) {
        setAiRenderedImage(`data:image/png;base64,${base64}`);
        setIsNight(true);
      }
    } catch (error) {
      console.error("AI Render failed", error);
    }
    setIsAiLoading(false);
  };

  // --- Renderizadores de Efectos Visuales 3D ---
  const getTextShadow = (el) => {
    const face = el.faceColor?.hex || '#fff';
    const trim = el.trimColor?.hex || '#000';
    const coil = el.coilColor?.hex || '#888';
    if (isNight) return `0 0 15px ${face}aa, 0 0 30px ${face}66, 0 0 0 3px ${trim}`;
    return `-1px -1px 0 ${trim}, 1px -1px 0 ${trim}, -1px 1px 0 ${trim}, 1px 1px 0 ${trim}, 
            1px 1px 0 ${coil}, 2px 2px 0 ${coil}, 3px 3px 0 ${coil}, 4px 4px 0 ${coil}, 
            5px 5px 6px rgba(0,0,0,0.5)`;
  };

  const getDropShadowFilter = (el) => {
    const face = el.faceColor?.hex || '#fff';
    const trim = el.trimColor?.hex || '#000';
    const coil = el.coilColor?.hex || '#888';
    if (isNight) return `drop-shadow(0 0 10px ${face}) drop-shadow(0 0 20px ${face})`;
    return `drop-shadow(1px 1px 0 ${trim}) drop-shadow(-1px -1px 0 ${trim}) drop-shadow(1px -1px 0 ${trim}) drop-shadow(-1px 1px 0 ${trim}) 
            drop-shadow(2px 2px 0 ${coil}) drop-shadow(3px 3px 0 ${coil}) drop-shadow(4px 4px 0 ${coil}) drop-shadow(5px 5px 4px rgba(0,0,0,0.4))`;
  };

  // Renderiza una forma del paquete SIGN_SHAPES como SVG React.
  // Compatibilidad hacia atrás: 'rectangle' se mapea a 'squareRounded' y 'star' a 'star5'.
  const renderShapeIcon = (type, sizeProps = {}) => {
    const { size = 24, fill = 'currentColor' } = sizeProps;
    const aliases = { rectangle: 'squareRounded', star: 'star5' };
    const key = aliases[type] || type;
    const shape = window.SIGN_SHAPES?.[key];
    if (!shape) {
      // Fallback visual si la forma no existe (cuadrado sólido)
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="4" width="92" height="92" fill={fill} />
        </svg>
      );
    }
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        style={{ color: fill, display: 'block' }}
        dangerouslySetInnerHTML={{ __html: shape.path }}
      />
    );
  };

  // Lista de claves de formas disponibles, en orden de categoría
  const availableShapes = window.SIGN_SHAPES
    ? Object.keys(window.SIGN_SHAPES)
    : ['circle', 'square', 'rectangle', 'heart', 'star', 'triangle', 'hexagon'];

  // --- Calcular Bounding Box Global del Aviso Completo ---
  // En coordenadas de pantalla (relativas al centro del canvas)
  const getOverallBounds = () => {
    if (elements.length === 0) return null;
    
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    
    elements.forEach(el => {
      const size = elementSizes[el.id];
      if (!size) return;
      const halfW = size.width / 2;
      const halfH = size.height / 2;
      minX = Math.min(minX, el.x - halfW);
      maxX = Math.max(maxX, el.x + halfW);
      minY = Math.min(minY, el.y - halfH);
      maxY = Math.max(maxY, el.y + halfH);
    });
    
    if (!isFinite(minX)) return null;
    
    const width = maxX - minX;
    const height = maxY - minY;
    
    return {
      minX, maxX, minY, maxY,
      width, height,
      widthInches: width / PIXELS_PER_INCH,
      heightInches: height / PIXELS_PER_INCH,
      centerX: (minX + maxX) / 2,
      centerY: (minY + maxY) / 2
    };
  };

  const overallBounds = getOverallBounds();

  // Dimensiones para canaleta
  const getGroupBounds = () => {
    if (elements.length === 0) return { centerX: 0, centerY: 0, width: 0, height: 0 };
    const minX = Math.min(...elements.map(e => e.x));
    const maxX = Math.max(...elements.map(e => e.x));
    const minY = Math.min(...elements.map(e => e.y));
    const maxY = Math.max(...elements.map(e => e.y));
    return { 
      centerX: (minX + maxX) / 2, 
      centerY: (minY + maxY) / 2,
      width: Math.abs(maxX - minX) + 200, 
    };
  };
  const { centerX: groupCenterX, centerY: groupCenterY, width: groupWidth } = getGroupBounds();

  // Formateador de pulgadas a pies+pulgadas para medidas grandes
  const formatInches = (inches) => {
    const rounded = Math.round(inches * 10) / 10;
    if (rounded >= 12) {
      const feet = Math.floor(rounded / 12);
      const remainInches = Math.round((rounded - feet * 12) * 10) / 10;
      if (remainInches === 0) return `${feet}' (${rounded}")`;
      return `${feet}'${remainInches}" (${rounded}")`;
    }
    return `${rounded}"`;
  };

  return (
    <div 
      className="relative h-screen w-full bg-slate-950 font-sans text-slate-900 overflow-hidden select-none"
      onMouseMove={handleGlobalMouseMove}
      onMouseUp={() => setInteractionMode(null)}
    >
      {/* Fondo Arquitectónico */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{ 
          backgroundImage: aiRenderedImage 
            ? `url(${aiRenderedImage})` 
            : (wallImageError 
                ? 'linear-gradient(180deg, #64748b 0%, #475569 55%, #334155 55%, #1e293b 100%)' 
                : `url(${activeWall.url})`),
          filter: (isNight && !aiRenderedImage) ? 'brightness(0.35)' : 'none'
        }}
      />
      
      {/* Líneas arquitectónicas del fallback (ladrillos/divisiones) */}
      {wallImageError && !aiRenderedImage && (
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 80px, rgba(0,0,0,0.3) 80px 82px), repeating-linear-gradient(90deg, transparent 0 200px, rgba(0,0,0,0.2) 200px 202px)'
          }} />
          <div className="absolute bottom-0 left-0 right-0 h-[45%] bg-gradient-to-t from-slate-900/40 to-transparent" />
        </div>
      )}
      
      {/* Aviso de carga fallida (solo en desarrollo) */}
      {wallImageError && !aiRenderedImage && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-[45] bg-amber-500/90 backdrop-blur-md text-white px-4 py-2 rounded-xl text-xs font-bold shadow-xl flex items-center gap-2 border border-amber-400">
          <span className="inline-block w-2 h-2 rounded-full bg-white animate-pulse" />
          Fondo no disponible — usando fallback. Verifica CORS en {new URL(activeWall.url).hostname}
        </div>
      )}

      {/* MARCA DE AGUA */}
      <div className="absolute inset-0 pointer-events-none z-30 flex items-center justify-center overflow-hidden opacity-10 mix-blend-overlay">
        <div className="text-[12vw] font-black text-white whitespace-nowrap -rotate-12 uppercase tracking-widest text-center leading-none select-none">
          Texas Commercial<br/>Signs
        </div>
      </div>

      {/* Header Superior */}
      <div className="header-toolbar">
        {aiRenderedImage && (
          <button onClick={() => setAiRenderedImage(null)} className="btn-editor-return">
            <RefreshCcw size={14} /> Editor
          </button>
        )}
        <button
          onClick={() => setShowMeasurements(!showMeasurements)}
          className={`btn-icon-square ${showMeasurements ? 'btn-icon-square--active' : 'btn-icon-square--inactive'}`}
          title="Mostrar/Ocultar Medidas"
        >
          <Ruler size={20} />
        </button>
        <button disabled={isAiLoading} onClick={generateAiRender} className="btn-ai-render">
          {isAiLoading ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
          <span>Render IA</span>
        </button>
        <button onClick={() => setIsNight(!isNight)} className={`btn-icon-square ${isNight ? 'btn-icon-square--night' : 'btn-icon-square--inactive'}`}>
          {isNight ? <Moon size={20} fill="currentColor" /> : <Sun size={20} />}
        </button>
        <div className="budget-widget">
          <div className="budget-icon"><DollarSign size={24} strokeWidth={3} /></div>
          <div>
            <p className="text-[10px] font-black text-blue-600 uppercase mb-1">Presupuesto</p>
            <p className="text-2xl font-black text-slate-800 font-mono">${totalStats.price.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Botón abrir panel (visible solo cuando está cerrado) */}
      {!isPanelOpen && (
        <button onClick={() => setIsPanelOpen(true)} className="btn-panel-toggle btn-panel-open">
          <ChevronRight size={20} />
        </button>
      )}

      {/* Panel Lateral Izquierdo */}
      <aside className={`absolute left-0 top-0 bottom-0 z-40 transition-transform duration-500 ${isPanelOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full w-80 bg-slate-900 border-r border-white/10 overflow-y-auto relative scrollbar-hide flex flex-col">
          <button onClick={() => setIsPanelOpen(false)} className="btn-panel-toggle btn-panel-close">
            <ChevronLeft size={20} />
          </button>

          {/* Header del panel */}
          <div className="px-5 pt-5 pb-4 flex items-center gap-2 border-b border-white/5">
            <div className="p-2 bg-blue-600 rounded-lg"><ImageIcon size={18} className="text-white" /></div>
            <div>
              <h1 className="text-base font-black text-white uppercase italic tracking-tighter leading-none">Texas Commercial</h1>
              <p className="text-[10px] text-blue-400 font-mono">Sign Builder Pro</p>
            </div>
          </div>

          {/* Medidas totales — SIMPLIFICADO: solo pulgadas en una línea */}
          {overallBounds && (
            <div className="px-5 pt-3 pb-2">
              <div className="bg-blue-600/10 border border-blue-500/30 rounded-xl px-3 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Ruler size={12} className="text-blue-400" />
                  <span className="text-[9px] font-bold text-blue-400 uppercase tracking-widest">Total</span>
                </div>
                <p className="text-sm font-black text-white font-mono">
                  {overallBounds.widthInches.toFixed(1)}" × {overallBounds.heightInches.toFixed(1)}"
                </p>
              </div>
            </div>
          )}

          {/* Contenido scrolleable del panel */}
          <div className="flex-1 overflow-y-auto scrollbar-hide">

            {/* ACORDEÓN: Elementos */}
            <div className="border-b border-white/5">
              <button 
                onClick={() => toggleSection('elements')}
                className="accordion-trigger"
              >
                <div className="flex items-center gap-2">
                  <Layers size={13} className="text-slate-400" />
                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Elementos</span>
                  <span className="bg-slate-700 text-slate-300 text-[9px] font-bold px-1.5 py-0.5 rounded-full font-mono">{elements.length}</span>
                </div>
                <ChevronDown size={14} className={`text-slate-500 transition-transform ${openSections.elements ? 'rotate-180' : ''}`} />
              </button>
              {openSections.elements && (
                <div className="px-5 pb-4 space-y-1.5">
                  {elements.map((el) => (
                    <div 
                      key={el.id} 
                      onClick={() => setSelectedId(el.id)}
                      className={`element-item ${selectedId === el.id ? 'element-item--active' : 'element-item--idle'}`}
                    >
                      <div className={`element-type-icon ${selectedId === el.id ? 'element-type-icon--active' : 'element-type-icon--idle'}`}>
                        {el.type === 'text' ? <Type size={12} /> : el.type === 'shape' ? <Star size={12} /> : <ImageIcon size={12} />}
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <p className="text-[11px] font-bold text-white truncate">{el.type === 'text' ? el.content : el.type === 'shape' ? `Forma: ${el.shapeType}` : 'Logotipo'}</p>
                        {elementSizes[el.id] && (
                          <p className="text-[9px] text-blue-400 font-mono">
                            {elementSizes[el.id].widthInches.toFixed(1)}" × {elementSizes[el.id].heightInches.toFixed(1)}"
                          </p>
                        )}
                      </div>
                      <button onClick={(e) => { e.stopPropagation(); removeElement(el.id); }} className="btn-delete-element">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ACORDEÓN: Añadir */}
            <div className="border-b border-white/5">
              <button 
                onClick={() => toggleSection('add')}
                className="accordion-trigger"
              >
                <div className="flex items-center gap-2">
                  <Plus size={13} className="text-slate-400" />
                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Añadir</span>
                </div>
                <ChevronDown size={14} className={`text-slate-500 transition-transform ${openSections.add ? 'rotate-180' : ''}`} />
              </button>
              {openSections.add && (
                <div className="px-5 pb-4">
                  <div className="flex gap-2 mb-2">
                    <button onClick={addTextElement} className="btn-add-item">
                      <Plus size={12}/> Texto
                    </button>
                    <label className="btn-add-item">
                      <Upload size={12}/> Logo
                      <input type="file" className="hidden" accept=".png,.svg" onChange={handleFileUpload} />
                    </label>
                  </div>
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Formas</p>
                  {window.SIGN_SHAPES_BY_CATEGORY ? (
                    <div className="space-y-2">
                      {Object.entries(window.SIGN_SHAPES_BY_CATEGORY).map(([category, shapes]) => (
                        <div key={category}>
                          <p className="text-[8px] font-bold text-slate-600 uppercase mb-1 capitalize">{category}</p>
                          <div className="flex flex-wrap gap-1">
                            {shapes.map(({ key, label }) => (
                              <button 
                                key={key} 
                                onClick={() => addShapeElement(key)} 
                                className="btn-shape"
                                title={label}
                              >
                                {renderShapeIcon(key, { size: 16 })}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {['circle', 'square', 'rectangle', 'heart', 'star', 'triangle', 'hexagon'].map(shape => (
                        <button key={shape} onClick={() => addShapeElement(shape)} className="btn-shape" title={shape}>
                          {renderShapeIcon(shape, { size: 14 })}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* ACORDEÓN: Editor de selección */}
            {selectedElement && (
              <div className="border-b border-white/5">
                <button 
                  onClick={() => toggleSection('editor')}
                  className="accordion-trigger"
                >
                  <div className="flex items-center gap-2">
                    <Palette size={13} className="text-blue-400" />
                    <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Editar Selección</span>
                  </div>
                  <ChevronDown size={14} className={`text-slate-500 transition-transform ${openSections.editor ? 'rotate-180' : ''}`} />
                </button>
                {openSections.editor && (
                  <div className="px-5 pb-4 space-y-3">
                    {selectedElement.type === 'text' && (
                      <>
                        <textarea
                          className="panel-textarea"
                          rows="2" value={selectedElement.content} onChange={(e) => updateSelected({ content: e.target.value })}
                        />
                        <select
                          value={fontOptions.findIndex(f => f.name === selectedElement.font.name)}
                          onChange={(e) => updateSelected({ font: fontOptions[e.target.value] })}
                          className="panel-input"
                        >
                          {fontOptions.map((f, i) => <option key={i} value={i}>{f.name}</option>)}
                        </select>
                      </>
                    )}

                    <div>
                      <label className="text-[9px] font-bold text-slate-500 uppercase mb-1 block">Altura (Pulgadas)</label>
                      <select
                        value={selectedElement.fontSize} onChange={(e) => updateSelected({ fontSize: Number(e.target.value) })}
                        className="panel-input"
                      >
                        {sizeOptions.map(size => <option key={size} value={size}>{size}"</option>)}
                      </select>
                    </div>

                    {/* Colores compactos */}
                    <div className="colors-panel">
                      <div>
                        <label className="text-[9px] font-bold text-slate-500 uppercase mb-1 flex justify-between">
                          <span>Cara (Acrílico)</span> <span style={{color: selectedElement.faceColor.hex}}>●</span>
                        </label>
                        <div className="flex gap-1 overflow-x-auto py-1 scrollbar-hide">
                          {colorOptions.map(o => (
                            <button key={o.hex} onClick={() => updateSelected({ faceColor: o })} className={`color-swatch ${selectedElement.faceColor?.hex === o.hex ? 'color-swatch--active' : ''}`} style={{ backgroundColor: o.hex }} />
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="text-[9px] font-bold text-slate-500 uppercase mb-1 flex justify-between">
                          <span>Trimcap (Borde)</span> <span style={{color: selectedElement.trimColor.hex}}>●</span>
                        </label>
                        <div className="flex gap-1 overflow-x-auto py-1 scrollbar-hide">
                          {colorOptions.slice(0,6).map(o => (
                            <button key={o.hex} onClick={() => updateSelected({ trimColor: o })} className={`color-swatch ${selectedElement.trimColor?.hex === o.hex ? 'color-swatch--active' : ''}`} style={{ backgroundColor: o.hex }} />
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="text-[9px] font-bold text-slate-500 uppercase mb-1 flex justify-between">
                          <span>Cuerpo (Coil 3D)</span> <span style={{color: selectedElement.coilColor.hex}}>●</span>
                        </label>
                        <div className="flex gap-1 overflow-x-auto py-1 scrollbar-hide">
                          {colorOptions.map(o => (
                            <button key={o.hex} onClick={() => updateSelected({ coilColor: o })} className={`color-swatch ${selectedElement.coilColor?.hex === o.hex ? 'color-swatch--active' : ''}`} style={{ backgroundColor: o.hex }} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ACORDEÓN: Montaje */}
            <div className="border-b border-white/5">
              <button 
                onClick={() => toggleSection('mounting')}
                className="accordion-trigger"
              >
                <div className="flex items-center gap-2">
                  <Box size={13} className="text-slate-400" />
                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Montaje</span>
                  {useWireway && <span className="bg-blue-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">ON</span>}
                </div>
                <ChevronDown size={14} className={`text-slate-500 transition-transform ${openSections.mounting ? 'rotate-180' : ''}`} />
              </button>
              {openSections.mounting && (
                <div className="px-5 pb-4">
                  <button onClick={() => setUseWireway(!useWireway)} className={`btn-wireway ${useWireway ? 'btn-wireway--active' : 'btn-wireway--inactive'}`}>
                    <div className="flex items-center gap-2"><Box size={14} /> <span className="text-xs font-bold uppercase tracking-tighter">Usar Canaleta</span></div>
                    <div className={`w-4 h-4 rounded-full border-2 ${useWireway ? 'bg-white border-white' : 'border-slate-600'}`}></div>
                  </button>
                </div>
              )}
            </div>

            {/* ACORDEÓN: Cotización */}
            <div className="border-b border-white/5">
              <button 
                onClick={() => toggleSection('quote')}
                className="accordion-trigger"
              >
                <div className="flex items-center gap-2">
                  <Send size={13} className="text-green-400" />
                  <span className="text-[10px] font-black text-green-400 uppercase tracking-widest">Cotización</span>
                </div>
                <ChevronDown size={14} className={`text-slate-500 transition-transform ${openSections.quote ? 'rotate-180' : ''}`} />
              </button>
              {openSections.quote && (
                <div className="px-5 pb-4 space-y-2">
                  <div className="panel-input-icon">
                    <span className="input-icon"><User size={14} /></span>
                    <input type="text" placeholder="Tu Nombre" value={customerName} onChange={e => setCustomerName(e.target.value)} />
                  </div>
                  <div className="panel-input-icon">
                    <span className="input-icon"><Mail size={14} /></span>
                    <input type="email" placeholder="Tu Email" value={customerEmail} onChange={e => setCustomerEmail(e.target.value)} />
                  </div>
                  <button className="btn-send-quote">
                    <Send size={14} /> Enviar a Texas Signs
                  </button>
                </div>
              )}
            </div>

          </div>

        </div>
      </aside>

      {/* Área de Visualización Canvas */}
      {!aiRenderedImage && (
        <div className={`absolute inset-0 transition-all ${isPanelOpen ? 'pl-80' : 'pl-0'}`}>
          <div className="relative w-full h-full flex items-center justify-center">
            
            {/* Canaleta (Wireway) simulada bajo los elementos */}
            {useWireway && elements.length > 0 && (
              <div 
                className="absolute bg-slate-200/50 border border-white shadow-2xl backdrop-blur-[2px] transition-all z-0"
                style={{
                  width: `${Math.max(groupWidth, 200)}px`,
                  height: '40px',
                  transform: `translate(${groupCenterX}px, ${groupCenterY}px)`,
                  borderRadius: '4px'
                }}
              />
            )}

            {/* Elementos Renderizados */}
            {elements.map((el) => {
              const isSelected = selectedId === el.id;
              
              return (
                <div 
                  key={el.id}
                  className={`canvas-element ${isSelected ? 'z-50' : 'z-10'}`}
                  style={{ 
                    left: `calc(50% + ${el.x}px)`, 
                    top: `calc(50% + ${el.y}px)`,
                    transform: 'translate(-50%, -50%)',
                    outline: isSelected ? '2px dashed rgba(59, 130, 246, 0.5)' : 'none',
                    outlineOffset: '8px'
                  }}
                  onMouseDown={(e) => handleStartDrag(e, el.id)}
                >
                  <button onClick={(e) => { e.stopPropagation(); removeElement(el.id); }} className="btn-delete-canvas">
                    <X size={12} strokeWidth={3} />
                  </button>

                  {/* Medida individual del elemento seleccionado (ancho) */}
                  {isSelected && showMeasurements && elementSizes[el.id] && (
                    <div
                      className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
                      style={{ bottom: '-32px' }}
                    >
                      <div className="bg-blue-600 text-white text-[10px] font-black font-mono px-2 py-0.5 rounded shadow-lg whitespace-nowrap">
                        {elementSizes[el.id].widthInches.toFixed(1)}"
                      </div>
                    </div>
                  )}

                  {el.type === 'text' && (
                    <div 
                      ref={(node) => { elementRefs.current[el.id] = node; }}
                      className="whitespace-pre tracking-tight text-center leading-none px-2"
                      style={{ 
                        fontSize: `${el.fontSize * PIXELS_PER_INCH}px`,
                        color: el.faceColor?.hex || '#ffffff',
                        fontFamily: el.font?.family || 'sans-serif',
                        fontWeight: el.font?.weight || 'normal',
                        textShadow: getTextShadow(el)
                      }}
                    >
                      {el.content}
                    </div>
                  )}

                  {el.type === 'shape' && (
                    <div 
                      ref={(node) => { elementRefs.current[el.id] = node; }}
                      style={{ filter: getDropShadowFilter(el), color: el.faceColor?.hex || '#ffffff' }}
                    >
                      {renderShapeIcon(el.shapeType, { size: el.fontSize * PIXELS_PER_INCH, fill: el.faceColor?.hex || '#ffffff' })}
                    </div>
                  )}

                  {el.type === 'image' && (
                    <img 
                      ref={(node) => { elementRefs.current[el.id] = node; }}
                      src={el.content} 
                      alt="Logo"
                      draggable={false}
                      style={{ 
                        width: `${el.fontSize * 2 * PIXELS_PER_INCH}px`,
                        filter: getDropShadowFilter(el)
                      }} 
                    />
                  )}
                </div>
              );
            })}

            {/* ==== OVERLAY DE MEDIDAS TIPO PLANO TÉCNICO ==== */}
            {showMeasurements && overallBounds && (
              <svg 
                className="absolute pointer-events-none z-[45]"
                style={{
                  left: `calc(50% + ${overallBounds.minX}px - 60px)`,
                  top: `calc(50% + ${overallBounds.minY}px - 60px)`,
                  width: `${overallBounds.width + 120}px`,
                  height: `${overallBounds.height + 120}px`,
                }}
                viewBox={`0 0 ${overallBounds.width + 120} ${overallBounds.height + 120}`}
              >
                <defs>
                  <marker id="arrow-start" markerWidth="10" markerHeight="10" refX="0" refY="5" orient="auto">
                    <path d="M10,0 L0,5 L10,10" fill="none" stroke="#3b82f6" strokeWidth="2" />
                  </marker>
                  <marker id="arrow-end" markerWidth="10" markerHeight="10" refX="10" refY="5" orient="auto">
                    <path d="M0,0 L10,5 L0,10" fill="none" stroke="#3b82f6" strokeWidth="2" />
                  </marker>
                </defs>

                {/* Rectángulo de bounding box (punteado) */}
                <rect
                  x={60}
                  y={60}
                  width={overallBounds.width}
                  height={overallBounds.height}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                  opacity="0.7"
                />

                {/* Tick marks en esquinas (verticales para ancho arriba/abajo) */}
                <line x1={60} y1={overallBounds.height + 70} x2={60} y2={overallBounds.height + 95} stroke="#3b82f6" strokeWidth="1.5" />
                <line x1={60 + overallBounds.width} y1={overallBounds.height + 70} x2={60 + overallBounds.width} y2={overallBounds.height + 95} stroke="#3b82f6" strokeWidth="1.5" />

                {/* Tick marks en esquinas (horizontales para alto derecha) */}
                <line x1={overallBounds.width + 70} y1={60} x2={overallBounds.width + 95} y2={60} stroke="#3b82f6" strokeWidth="1.5" />
                <line x1={overallBounds.width + 70} y1={60 + overallBounds.height} x2={overallBounds.width + 95} y2={60 + overallBounds.height} stroke="#3b82f6" strokeWidth="1.5" />

                {/* Línea de dimensión ANCHO (debajo) */}
                <line
                  x1={60}
                  y1={overallBounds.height + 85}
                  x2={60 + overallBounds.width}
                  y2={overallBounds.height + 85}
                  stroke="#3b82f6"
                  strokeWidth="1.5"
                  markerStart="url(#arrow-start)"
                  markerEnd="url(#arrow-end)"
                />

                {/* Línea de dimensión ALTO (derecha) */}
                <line
                  x1={overallBounds.width + 85}
                  y1={60}
                  x2={overallBounds.width + 85}
                  y2={60 + overallBounds.height}
                  stroke="#3b82f6"
                  strokeWidth="1.5"
                  markerStart="url(#arrow-start)"
                  markerEnd="url(#arrow-end)"
                />

                {/* Etiqueta ANCHO */}
                <g transform={`translate(${60 + overallBounds.width / 2}, ${overallBounds.height + 85})`}>
                  <rect x="-45" y="-10" width="90" height="20" rx="4" fill="#3b82f6" />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fill="white"
                    fontSize="12"
                    fontWeight="900"
                    fontFamily="monospace"
                  >
                    {overallBounds.widthInches.toFixed(1)}"
                  </text>
                </g>

                {/* Etiqueta ALTO */}
                <g transform={`translate(${overallBounds.width + 85}, ${60 + overallBounds.height / 2}) rotate(90)`}>
                  <rect x="-45" y="-10" width="90" height="20" rx="4" fill="#3b82f6" />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fill="white"
                    fontSize="12"
                    fontWeight="900"
                    fontFamily="monospace"
                  >
                    {overallBounds.heightInches.toFixed(1)}"
                  </text>
                </g>
              </svg>
            )}

          </div>
        </div>
      )}

      {/* Fondos */}
      <div className="wall-strip">
        {wallImages.map((wall, idx) => (
          <button
            key={idx}
            onClick={() => { setActiveWall(wall); setAiRenderedImage(null); }}
            className={`wall-thumb ${activeWall.url === wall.url ? 'wall-thumb--active' : ''}`}
          >
            <img src={wall.url} alt="Fondo" />
          </button>
        ))}
      </div>
    </div>
  );
};


/* ----------------------------------------------------------
   Montaje en el DOM
   ---------------------------------------------------------- */
const loader = document.getElementById('loading-screen');
if (loader) loader.style.display = 'none';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
