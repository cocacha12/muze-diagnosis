# Guía de Despliegue en Vercel - Muze AI Diagnosis

## 🚀 Pasos para Desplegar en Vercel

### 1. Preparación del Repositorio
Asegúrate de que tu código esté en un repositorio de Git (GitHub, GitLab, o Bitbucket).

### 2. Configuración de Variables de Entorno
Antes del despliegue, necesitas configurar tu API key de Gemini:

1. Ve a [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Genera tu API key de Gemini
3. Guárdala para el siguiente paso

### 3. Despliegue en Vercel

#### Opción A: Desde el Dashboard de Vercel
1. Ve a [vercel.com](https://vercel.com) e inicia sesión
2. Haz clic en "New Project"
3. Importa tu repositorio
4. Vercel detectará automáticamente que es un proyecto Vite
5. En "Environment Variables", agrega:
   - **Name**: `GEMINI_API_KEY`
   - **Value**: Tu API key de Gemini
6. Haz clic en "Deploy"

#### Opción B: Desde la CLI de Vercel
```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel

# Configurar variables de entorno
vercel env add GEMINI_API_KEY
```

### 4. Configuración Post-Despliegue

#### Variables de Entorno en Vercel
1. Ve a tu proyecto en el dashboard de Vercel
2. Settings → Environment Variables
3. Agrega las siguientes variables:
   - `GEMINI_API_KEY`: Tu API key de Google Gemini

#### Dominios Personalizados (Opcional)
1. En Settings → Domains
2. Agrega tu dominio personalizado
3. Configura los DNS según las instrucciones

### 5. Verificación del Despliegue

Después del despliegue, verifica que:
- ✅ La aplicación carga correctamente
- ✅ El cuestionario funciona
- ✅ La generación de diagnósticos funciona
- ✅ El envío de emails funciona

### 6. Actualizaciones Automáticas

Vercel se conecta automáticamente a tu repositorio:
- Cada push a la rama principal despliega automáticamente
- Los pull requests crean previews automáticos
- Puedes configurar diferentes ramas para diferentes entornos

## 🔧 Configuración Técnica

### Archivos de Configuración Incluidos
- `vercel.json`: Configuración específica de Vercel
- `vite.config.ts`: Optimizado para producción
- `.env.example`: Plantilla de variables de entorno

### Optimizaciones Implementadas
- ✅ Minificación con Terser
- ✅ Code splitting automático
- ✅ Optimización de dependencias
- ✅ Configuración de headers CORS
- ✅ Rewrites para SPA

## 🐛 Solución de Problemas

### Error: "GEMINI_API_KEY is not defined"
- Verifica que hayas configurado la variable de entorno en Vercel
- Asegúrate de que el nombre sea exactamente `GEMINI_API_KEY`

### Error de Build
- Revisa los logs en el dashboard de Vercel
- Verifica que todas las dependencias estén en `package.json`

### Problemas de CORS
- La configuración en `vercel.json` debería resolver esto
- Si persiste, verifica los headers en Network tab del navegador

## 📞 Soporte

Si encuentras problemas:
1. Revisa los logs en el dashboard de Vercel
2. Verifica la configuración de variables de entorno
3. Asegúrate de que tu API key de Gemini sea válida

## 🔄 Actualizaciones Futuras

Para actualizar la aplicación:
1. Haz cambios en tu código local
2. Commit y push a tu repositorio
3. Vercel desplegará automáticamente los cambios

¡Tu aplicación Muze AI Diagnosis está lista para producción! 🎉