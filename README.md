# MAVERICK PRESALES

Plataforma corporativa de ingeniería de preventa especializada en **Check Point Software** y **F5 Networks**.

> **Nota sobre el entorno actual:** Esta primera fase opera 100% en modo local con **datos simulados** claramente etiquetados en la interfaz (`Datos simulados` / `Respuesta simulada`). No incluye credenciales reales, llamadas a APIs externas ni publicación en Internet.

---

## Stack Tecnológico

- **React 19** + **TypeScript**
- **Vite** (entorno de desarrollo y empaquetado)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide Icons** (`lucide-react`)
- **Fase posterior (planificada):** **Firebase** (persistencia Firestore y autenticación) y **n8n** (motor de automatización y orquestación de flujos IA)

---

## Módulos Implementados

1. **Dashboard Ejecutivo** (`src/modules/dashboard/DashboardModule.tsx`)
   - KPIs de pipeline activo, valor ponderado, proyectos totales, POCs en ejecución y actividades pendientes.
   - Embudo de oportunidades por etapa (`Discovery`, `Architecture`, `POC`, `Proposal`, `Closed Won`).
   - Mix de pipeline por fabricante (`Check Point`, `F5 Networks`, `Multi-Vendor`), avance de POCs y checklist interactivo de actividades.
2. **Chat Centralizado con Inteligencia Artificial** (`src/modules/ai-chat/AiChatModule.tsx`)
   - Historial de sesiones, selector de agente especializado y vinculación con oportunidades activas.
   - Prompts sugeridos por dominio y motor local simulado (`src/services/simulatedAiEngine.ts`).
3. **Gestión de Proyectos y Oportunidades** (`src/modules/projects/ProjectsModule.tsx`)
   - Vista en **Tabla** y vista **Pipeline (Kanban)** con búsqueda y filtros por fabricante/etapa.
   - Modal de detalle para actualizar etapa, estado/porcentaje de POC, criterios de éxito y abrir análisis directo con un agente.
   - Modal para registrar nuevas oportunidades simuladas en sesión.
4. **Centro de Agentes Especializados** (`src/modules/agents/AgentsModule.tsx`)
   - **Check Point Technical Architect**
   - **F5 Technical Architect**
   - **Business Development**
   - **Cyber Intelligence**
   - **Project Manager**
   - **Technical Academy**
   - Incluye capacidades, métricas simuladas, lanzamiento directo al chat y editor de `systemPrompt` en sesión.
5. **Biblioteca de Conocimiento** (`src/modules/knowledge/KnowledgeModule.tsx`)
   - Guías de sizing, playbooks de POC, matrices RFP/Compliance, battlecards y arquitecturas de referencia Check Point & F5.
   - Búsqueda por texto/etiquetas, visor detallado y creación de nuevos documentos en memoria.
6. **Configuración** (`src/modules/settings/SettingsModule.tsx`)
   - Perfil del ingeniero, preferencias de interfaz (sidebar compacto, badges de datos simulados, agente por defecto), reinicio de datos demo y tarjetas de preparación para **Firebase** y **n8n** (desconectados en Fase 1).

---

## Arquitectura del Proyecto

```text
src/
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx          # Menú lateral izquierdo responsive (desktop/tablet/móvil)
│   │   └── Topbar.tsx           # Cabecera contextual y acceso rápido
│   └── ui/
│       ├── AgentIcon.tsx        # Mapeo uniforme de iconos y estilos por agente
│       └── Primitives.tsx       # Card, Button, KpiCard, Badges, Modal, SectionHeader
├── context/
│   └── AppContext.tsx           # Estado global desacoplado para futura capa Firebase/n8n
├── data/
│   └── mockData.ts              # Datos simulados marcados explícitamente
├── modules/
│   ├── agents/
│   ├── ai-chat/
│   ├── dashboard/
│   ├── knowledge/
│   ├── projects/
│   └── settings/
├── services/
│   └── simulatedAiEngine.ts     # Generador local de respuestas simuladas
├── types/
│   └── domain.ts                # Tipos TypeScript del dominio
├── App.tsx
├── index.css
└── main.tsx
```

---

## Ejecución y Validación Local

```bash
# Instalar dependencias (solo dentro de la carpeta del proyecto)
npm install

# Ejecutar servidor de desarrollo local
npm run dev

# Validar reglas ESLint
npm run lint

# Compilar TypeScript y generar build de producción
npm run build
```

---

## Hoja de Ruta — Fase Posterior

- **Firebase:** reemplazo del estado inicial en `AppContext` por repositorios en Firestore, reglas de seguridad por rol y autenticación corporativa.
- **n8n:** conexión de webhooks desde el Chat Centralizado y Eventos de POC para automatizar resúmenes ejecutivos, alertas de riesgo y enriquecimiento de Threat Intelligence.
