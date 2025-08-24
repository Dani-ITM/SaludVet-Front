# Sistema de Login React con Autenticación Mock

Este proyecto implementa un sistema de login completo en React con las mejores prácticas, incluyendo autenticación simulada para desarrollo y pruebas.

## 🚀 Características

- ✅ **Sistema de autenticación completo** con React Context
- ✅ **Componentes reutilizables** (Button, Input) con estilos modernos
- ✅ **Validación de formularios** en tiempo real
- ✅ **Gestión de estado centralizada** con hooks personalizados
- ✅ **Autenticación mock** para desarrollo sin backend
- ✅ **Diseño responsive** y accesible
- ✅ **Protección de rutas** con AuthWrapper
- ✅ **Persistencia de sesión** con localStorage

## 🏗️ Estructura del Proyecto

```
src/
├── /api                 # Llamadas a la API
│   └── auth.js         # Funciones de autenticación
├── /components         # Componentes reutilizables
│   ├── Button.js       # Botón personalizable
│   ├── Input.js        # Campo de entrada
│   └── CredentialsInfo.js # Info de credenciales de prueba
├── /features           # Lógica de negocio
│   └── /auth          # Sistema de autenticación
│       ├── components/ # Componentes de auth
│       ├── hooks/      # Hooks personalizados
│       ├── context/    # Contexto de autenticación
│       └── pages/      # Páginas de auth
├── /hooks              # Hooks globales
│   └── useLocalStorage.js
└── /utils              # Utilidades
    └── validation.js   # Funciones de validación
```

## 🎯 Cómo Usar

### 1. Instalación

```bash
npm install
npm start
```

### 2. Registro de Usuarios

El sistema no incluye usuarios predefinidos. Debes registrar usuarios desde cero para poder hacer login.

### 3. Registro de Nuevos Usuarios

Puedes registrar nuevos usuarios usando el formulario de registro. Los usuarios registrados se almacenan en memoria (mock) y puedes hacer login con ellos inmediatamente después del registro.

**Proceso:**
1. Ve a la página de registro
2. Completa el formulario con tus datos
3. Haz clic en "Crear Cuenta"
4. El usuario se registrará y verás un mensaje de éxito
5. Haz clic en "Ir al Login" para ir a la página de login
6. Usa las credenciales que acabas de crear para hacer login

**Nota:** Los usuarios registrados se mantienen solo durante la sesión actual. Al recargar la página, la lista se reiniciará y deberás registrar usuarios nuevamente.

### 5. Gestión de Usuarios (Modo Desarrollo)

En la página de registro, encontrarás una sección que muestra todos los usuarios registrados con las siguientes funcionalidades:

- **Ver credenciales:** Muestra email, contraseña, identificación y teléfono de cada usuario
- **Eliminar usuario individual:** Botón rojo para eliminar un usuario específico
- **Eliminar todos los usuarios:** Botón para limpiar toda la lista de usuarios
- **Confirmación:** Se solicita confirmación antes de eliminar usuarios

**Uso:** Perfecto para mantener la lista limpia durante las pruebas de desarrollo.

### 6. Modo Mock vs API Real

**Por defecto, el sistema funciona en modo MOCK** (sin backend).

Para cambiar a API real, crea un archivo `.env` en la raíz:

```env
REACT_APP_USE_MOCK=false
REACT_APP_API_URL=http://tu-api.com/api
```

## 🔧 Configuración

### Variables de Entorno

- `REACT_APP_USE_MOCK`: Habilita/deshabilita el modo mock (default: true)
- `REACT_APP_API_URL`: URL de la API real (default: http://localhost:3001/api)

### Personalización

- **Colores**: Modifica las variables CSS en los archivos `.css`
- **Validaciones**: Ajusta las reglas en `src/utils/validation.js`
- **Usuarios mock**: Edita `src/utils/mockData.js`

## 📱 Componentes Principales

### LoginForm
Formulario de login con validación en tiempo real.

### AuthWrapper
Protege rutas y maneja la autenticación.

### useAuth
Hook personalizado para acceder al contexto de autenticación.

## 🎨 Estilos

- **CSS Modules** para encapsulación de estilos
- **Diseño responsive** con breakpoints móviles
- **Tema claro/oscuro** automático
- **Animaciones** suaves y transiciones

## 🔒 Seguridad

- **Validación del lado del cliente** para UX
- **Tokens JWT** simulados
- **Persistencia segura** en localStorage
- **Manejo de errores** robusto

## 🚀 Próximos Pasos

1. **Implementar registro de usuarios**
2. **Añadir recuperación de contraseña**
3. **Integrar con backend real**
4. **Añadir tests unitarios**
5. **Implementar refresh tokens**

## 📝 Notas de Desarrollo

- El sistema mock simula delays de red para una experiencia realista
- Los tokens JWT son simulados y no son criptográficamente seguros
- El localStorage se usa para persistencia (en producción considera cookies HttpOnly)

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.
