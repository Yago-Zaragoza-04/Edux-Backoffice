# 🚀 Edux Backoffice - Astro + React# Astro Starter Kit: Minimal



Proyecto moderno construido con **Astro** y **React**, diseñado para crear aplicaciones web rápidas y eficientes.```sh

npm create astro@latest -- --template minimal

## 🛠️ Tecnologías Utilizadas```



- **[Astro](https://astro.build)** - Framework web moderno para crear sitios rápidos> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

- **[React](https://react.dev)** - Biblioteca de JavaScript para interfaces interactivas

- **TypeScript** - JavaScript con tipado estático## 🚀 Project Structure

- **HTML5 & CSS3** - Estructura y estilos modernos

Inside of your Astro project, you'll see the following folders and files:

## ✨ Características

```text

- ⚡ **Rendimiento Óptimo**: Astro genera HTML estático por defecto/

- 🔄 **Hidratación Selectiva**: JavaScript se carga solo cuando es necesario├── public/

- 🎨 **Componentes React**: Usa componentes interactivos de React dentro de Astro├── src/

- 📘 **TypeScript**: Código con tipado estático para mayor seguridad│   └── pages/

- 🎯 **Zero JS por Defecto**: Solo envía JavaScript cuando es necesario│       └── index.astro

└── package.json

## 📦 Estructura del Proyecto```



```Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

/

├── public/              # Archivos estáticos (favicon, imágenes, etc.)There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

├── src/

│   ├── components/      # Componentes React y AstroAny static assets, like images, can be placed in the `public/` directory.

│   │   ├── Counter.tsx      # Componente contador interactivo

│   │   ├── Counter.css      # Estilos del contador## 🧞 Commands

│   │   ├── Welcome.tsx      # Componente de bienvenida

│   │   └── Welcome.css      # Estilos del componenteAll commands are run from the root of the project, from a terminal:

│   └── pages/           # Páginas del sitio

│       └── index.astro      # Página principal| Command                   | Action                                           |

├── astro.config.mjs     # Configuración de Astro| :------------------------ | :----------------------------------------------- |

├── tsconfig.json        # Configuración de TypeScript| `npm install`             | Installs dependencies                            |

└── package.json         # Dependencias del proyecto| `npm run dev`             | Starts local dev server at `localhost:4321`      |

```| `npm run build`           | Build your production site to `./dist/`          |

| `npm run preview`         | Preview your build locally, before deploying     |

## 🚀 Cómo Empezar| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |

| `npm run astro -- --help` | Get help using the Astro CLI                     |

### Requisitos Previos

## 👀 Want to learn more?

- Node.js 18+ instalado

- npm o yarnFeel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).


### Instalación

1. **Instalar dependencias** (si no están instaladas):
   ```bash
   npm install
   ```

2. **Iniciar el servidor de desarrollo**:
   ```bash
   npm run dev
   ```

3. **Abrir en el navegador**:
   - Visita `http://localhost:4321`

## 📜 Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Construye el sitio para producción |
| `npm run preview` | Previsualiza la versión de producción |
| `npm run astro` | Ejecuta comandos de Astro CLI |

## 🎯 Directivas de Cliente en Astro

Los componentes React en este proyecto usan directivas de cliente para controlar la hidratación:

- `client:load` - Hidrata el componente inmediatamente al cargar la página
- `client:idle` - Hidrata cuando el navegador está inactivo
- `client:visible` - Hidrata cuando el componente es visible
- `client:only` - Solo renderiza en el cliente (no en el servidor)

### Ejemplo:
```astro
<Counter client:load />
```

## 📝 Añadir Nuevos Componentes

### Componente React:

```tsx
// src/components/MiComponente.tsx
import { useState } from 'react';

export default function MiComponente() {
  const [estado, setEstado] = useState(0);
  
  return (
    <div>
      <h2>Mi Componente</h2>
      <button onClick={() => setEstado(estado + 1)}>
        Contador: {estado}
      </button>
    </div>
  );
}
```

### Usar en Astro:

```astro
---
import MiComponente from '../components/MiComponente';
---

<MiComponente client:load />
```

## 🔧 Añadir Más Integraciones

Astro soporta muchas integraciones. Para añadir más:

```bash
# Tailwind CSS
npx astro add tailwind

# Vue
npx astro add vue

# Svelte
npx astro add svelte
```

## 🌐 Despliegue

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

### GitHub Pages
Configura el workflow en `.github/workflows/deploy.yml`

## 📚 Recursos

- [Documentación de Astro](https://docs.astro.build)
- [Documentación de React](https://react.dev)
- [Astro Discord](https://astro.build/chat)

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: nueva característica'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👤 Autor

Creado para Edux Backoffice

---

⭐ Si este proyecto te fue útil, considera darle una estrella en GitHub!
