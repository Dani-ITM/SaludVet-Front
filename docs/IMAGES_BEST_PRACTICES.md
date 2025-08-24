# 🖼️ Mejores Prácticas para Imágenes en React

## 📁 Estructura de Carpetas

```
src/
├── assets/           # Recursos estáticos
│   ├── images/       # Imágenes
│   │   ├── logos/    # Logos de la empresa
│   │   ├── icons/    # Iconos
│   │   ├── backgrounds/ # Fondos
│   │   └── ui/       # Elementos de interfaz
│   ├── fonts/        # Fuentes personalizadas
│   └── icons/        # Iconos SVG
```

## 🎯 Convenciones de Nomenclatura

### **Archivos de Imagen:**
- **kebab-case**: `saludvet-logo.svg`
- **Descriptivo**: `logo-primary.svg`, `hero-background.jpg`
- **Versiones**: `logo-dark.svg`, `logo-light.svg`
- **Tamaños**: `icon-16px.png`, `icon-32px.png`

### **Variables en JavaScript:**
```javascript
export const LOGOS = {
  PRIMARY: '/src/assets/images/logos/saludvet-logo.svg',
  DARK: '/src/assets/images/logos/saludvet-logo-dark.svg',
  LIGHT: '/src/assets/images/logos/saludvet-logo-light.svg'
};
```

## 🔧 Formatos Recomendados

### **SVG (Recomendado para logos e iconos):**
- ✅ **Ventajas**: Escalable, ligero, editable
- ✅ **Casos de uso**: Logos, iconos, gráficos simples
- ❌ **Desventajas**: No para fotos complejas

### **WebP (Recomendado para fotos):**
- ✅ **Ventajas**: Mejor compresión que JPG/PNG
- ✅ **Casos de uso**: Fotos, imágenes complejas
- ❌ **Desventajas**: Soporte limitado en navegadores antiguos

### **PNG:**
- ✅ **Ventajas**: Transparencia, sin pérdida de calidad
- ✅ **Casos de uso**: Logos con transparencia, capturas de pantalla
- ❌ **Desventajas**: Archivos más pesados

### **JPG:**
- ✅ **Ventajas**: Compresión eficiente
- ✅ **Casos de uso**: Fotos sin transparencia
- ❌ **Desventajas**: Pérdida de calidad, no transparencia

## 📱 Optimización de Imágenes

### **Tamaños Responsivos:**
```css
.logo-img {
  width: 120px;
  height: 120px;
  object-fit: contain; /* Mantiene proporción */
}

@media (max-width: 768px) {
  .logo-img {
    width: 80px;
    height: 80px;
  }
}
```

### **Lazy Loading:**
```jsx
<img 
  src={logoPath} 
  alt="Logo" 
  loading="lazy" 
  className="logo-img"
/>
```

### **Compresión:**
- **SVG**: Optimizar con herramientas como SVGO
- **Raster**: Comprimir con herramientas como TinyPNG
- **WebP**: Usar herramientas como Squoosh

## 🚀 Implementación en el Proyecto

### **1. Importar desde el archivo centralizado:**
```javascript
import { LOGOS, ICONS } from '../../../assets/images';

// Usar en el componente
<img src={LOGOS.PRIMARY} alt="Logo" />
```

### **2. Rutas condicionales:**
```javascript
const getImagePath = (imageName, theme = 'light') => {
  return theme === 'dark' ? LOGOS.DARK : LOGOS.LIGHT;
};
```

### **3. Fallbacks para imágenes:**
```javascript
const [imageError, setImageError] = useState(false);

<img 
  src={imageError ? LOGOS.FALLBACK : LOGOS.PRIMARY}
  onError={() => setImageError(true)}
  alt="Logo"
/>
```

## 📊 Tamaños Recomendados

### **Logos:**
- **Header**: 120x120px (SVG)
- **Footer**: 80x80px (SVG)
- **Favicon**: 32x32px (ICO/PNG)

### **Iconos:**
- **UI**: 16x16px, 24x24px, 32x32px (SVG)
- **Social**: 48x48px (PNG)

### **Fondos:**
- **Hero**: 1920x1080px (WebP)
- **Cards**: 400x300px (WebP)

## 🔍 Accesibilidad

### **Alt Text Descriptivo:**
```jsx
// ❌ Malo
<img src={logo} alt="Logo" />

// ✅ Bueno
<img src={logo} alt="SaludVet+ - Logo de veterinaria" />
```

### **Contraste:**
- Asegurar que las imágenes tengan suficiente contraste
- Proporcionar alternativas para usuarios con discapacidad visual

## 🧪 Testing

### **Verificar Carga:**
```javascript
test('logo se carga correctamente', () => {
  render(<Logo />);
  const logo = screen.getByAltText('SaludVet+ Logo');
  expect(logo).toBeInTheDocument();
  expect(logo.src).toContain('saludvet-logo.svg');
});
```

### **Verificar Fallbacks:**
```javascript
test('muestra fallback en caso de error', () => {
  // Simular error de carga
  // Verificar que se muestre imagen de respaldo
});
```

## 📝 Checklist de Implementación

- [ ] Imagen optimizada y comprimida
- [ ] Nombre descriptivo del archivo
- [ ] Importado desde archivo centralizado
- [ ] Alt text apropiado
- [ ] Responsive design implementado
- [ ] Fallback configurado
- [ ] Lazy loading implementado
- [ ] Testing configurado

## 🆘 Solución de Problemas

### **Imagen no se muestra:**
1. Verificar ruta del archivo
2. Verificar que el archivo existe
3. Verificar permisos del archivo
4. Verificar consola del navegador

### **Imagen muy pesada:**
1. Comprimir con herramientas online
2. Convertir a formato más eficiente
3. Implementar lazy loading
4. Usar CDN para imágenes grandes

### **Imagen no responsive:**
1. Verificar CSS media queries
2. Usar `object-fit: contain`
3. Implementar `srcset` para diferentes tamaños 