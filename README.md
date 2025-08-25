# Weather App

Aplicación web moderna para consultar el clima de cualquier ciudad del mundo, desarrollada con React, TypeScript, TailwindCSS y Vite.

## Características

- Búsqueda de ciudades con input intuitivo
- Información detallada del clima (temperatura, descripción, humedad, viento)
- Diseño responsive y moderno
- Manejo elegante de errores y estados de carga
- Soporte para tema oscuro/claro automático

## Tecnologías

- **Frontend**: React 18, TypeScript, TailwindCSS
- **Build Tool**: Vite
- **Componentes**: Radix UI, Lucide React
- **Testing**: Vitest, Testing Library
- **Calidad**: ESLint, Prettier, Husky

## Instalación

### Prerrequisitos
- Node.js 18+
- npm o yarn

### Pasos

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd weather-app
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar API key**
   ```bash
   cp .env.example .env.local
   ```
   
   Editar `.env.local` con tu API key de WeatherAPI:
   ```env
   VITE_WEATHER_API_KEY=tu_api_key_aqui
   VITE_WEATHER_API_BASE_URL=http://api.weatherapi.com/v1
   ```

4. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```

5. **Abrir en navegador**
   ```
   http://localhost:5173
   ```

## Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run preview      # Previsualizar build
npm run test         # Ejecutar pruebas
npm run test:ui      # Interfaz de pruebas
npm run test:coverage # Cobertura de pruebas
npm run lint         # Linting
npm run format       # Formateo de código
```

## Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── atoms/          # Componentes atómicos
│   ├── molecules/      # Componentes moleculares
│   └── ui/             # Componentes base de UI
├── hooks/               # Custom hooks
├── pages/               # Páginas de la aplicación
├── services/            # Servicios de API
├── types/               # Definiciones de tipos
├── lib/                 # Utilidades
└── test/                # Configuración de testing
```

## API Externa

La aplicación utiliza **WeatherAPI** para obtener datos del clima:

- **Endpoint**: `/current.json`
- **Parámetros**: `q` (ciudad), `key` (API key)
- **Respuesta**: Información completa del clima en tiempo real

## Testing

- **Pruebas unitarias**: Componentes y hooks
- **Pruebas de integración**: Flujos completos
- **Cobertura**: Objetivo del 85%+

## Despliegue

```bash
npm run build
```

La aplicación se puede desplegar en Vercel, Netlify o cualquier plataforma que soporte aplicaciones estáticas.
