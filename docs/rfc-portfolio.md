# RFC · Portfolio web de Walter Mazzella Arleo

| | |
|---|---|
| **Autor** | Walter Mazzella Arleo (Wal) |
| **Estado** | En revisión |
| **Fecha** | A completar |
| **Revisores** | A completar |

---

## 1. Resumen

Proponemos construir una web personal para mostrar el trabajo de Wal como Sr. Conversational AI Designer y UX & Product Designer.

La web va a estar contada como una historia. Cada sección es un capítulo de una pantalla, y la persona avanza con el scroll. Los proyectos más importantes van a tener una página propia, con el proceso, las decisiones y los resultados.

La idea es que alguien entienda en menos de un minuto quién es Wal y qué hace, y que quien quiera más profundidad la encuentre en los casos.

## 2. Problema

El diseño conversacional es difícil de mostrar.

- No siempre hay pantallas lindas para enseñar. Mucho del trabajo es texto, flujos y reglas.
- El valor está en el proceso. Cómo se entendió el problema, qué se decidió y por qué, y cómo se midió.
- Un CV o un perfil de LinkedIn no alcanzan. Cuentan dónde trabajó, pero no cómo piensa ni qué logró.
- Los portfolios clásicos de UX están pensados para pantallas. Si los usamos tal cual, el trabajo conversacional queda chico.

Hace falta un lugar propio que cuente este tipo de trabajo de una forma clara y que se recuerde.

## 3. A quién le habla

| Quién | Qué busca | Cuánto tiempo le dedica |
|---|---|---|
| Recruiters | Saber rápido el rol, la experiencia y cómo contactarlo | Menos de un minuto |
| Equipos de producto y diseño | Ver cómo trabaja, qué decide y qué resultados logra | Varios minutos por caso |

La web tiene que servir a los dos. Una lectura rápida arriba, y profundidad para quien la busca.

## 4. Objetivos

1. En menos de un minuto se entiende quién es Wal, qué hace y dónde trabajó.
2. Cuatro casos con página propia que muestran el proceso y los resultados.
3. Contactar o bajar el CV en un toque, desde cualquier lugar.
4. Que sea accesible, con contraste AA y uso completo con teclado.
5. Que sea liviana y cargue rápido, también en el celular.
6. Que Wal la pueda mantener solo, sin depender de otra persona.
7. Que sea memorable. Que se note que la hizo alguien que diseña experiencias.

## 5. No objetivos

- No es un blog ni va a tener un CMS.
- No va a tener login ni zonas privadas.
- La primera versión va a estar solo en español.
- Un chatbot que responda sobre el trabajo de Wal queda para una etapa futura.

## 6. Propuesta

### 6.1 Narrativa en capítulos

La página principal va a estar armada como una historia en cinco capítulos. Cada uno ocupa una pantalla.

1. **Hola.** Portada con el saludo "Buenas, acá Wal.", el rol y una foto animada.
2. **Sobre mí.** De dónde viene, en tres tarjetas en una sola pantalla.
3. **Proyectos.** Los cuatro casos, uno a la vez.
4. **Curiosidades.** "Lo que no dice mi LinkedIn". Datos personales con reacciones (+1, ❤️, 😂).
5. **Contacto.** "Escribime." Correo, LinkedIn y descarga del CV.

Arriba va a haber un menú fijo con el nombre y los capítulos. Al costado, una línea de progreso que se llena a medida que se lee, para que la persona sepa dónde está y cuánto falta.

### 6.2 Proyectos

La sección de proyectos va a tener una imagen fija y los textos de cada caso que avanzan con el scroll.

- Se ve un caso a la vez. El que se va y el que llega se cruzan, nunca queda vacío.
- Un contador (1/4, 2/4…) muestra en qué caso está la persona.
- Cada caso tiene un botón "Leer el caso" que lleva a su página.

Los cuatro casos propuestos son

| Caso | De qué trata |
|---|---|
| Rediseño del asistente virtual | Nuevos componentes, contenidos y onboarding |
| Agente de ahorro programado | Un agente que permite crear un ahorro desde el chat |
| Clarification Agent | Un agente que clarifica los inputs ambiguos de las personas |
| Base de conocimiento para RAG | Curaduría y estructuración de los artículos que usa el asistente |

### 6.3 Página de cada caso

Todas las páginas de caso van a seguir la misma estructura, para que se lean fácil y se puedan comparar.

- **Ficha** con Mi rol, Canal y Foco.
- **Problema y contexto.**
- **Proceso** en pasos, con íconos y flechas.
- **Chats de ejemplo** para mostrar cómo habla el asistente.
- **Pantallas antes y después**, que se pueden ampliar.
- **Resultados y métricas de evaluación.**
- **Siguiente caso**, para seguir leyendo sin volver atrás.

### 6.4 Estética

- Estética nocturna, con un fondo de luces suaves tipo aurora.
- Tarjetas de vidrio para el contenido.
- Modo oscuro por defecto y modo claro con un botón en el menú. Se respeta la preferencia del navegador y se recuerda la elección.
- El ícono de la pestaña acompaña el modo elegido.
- Una sola fuente, Plus Jakarta Sans.

### 6.5 Design system

Antes de diseñar las secciones, vamos a armar un design system chico, en tres niveles. Cada nivel usa solo lo del nivel anterior.

1. **Base.** Variables de color (oscuro y claro), tamaños de letra, espacios, radio de las esquinas y ancho máximo.
2. **Piezas.** Botones, etiquetas, chips, tarjetas de vidrio, burbujas de chat.
3. **Bloques.** Ficha del caso, proceso en pasos, chat de ejemplo, carrusel de pantallas.

No va a haber un nivel de "pantallas". Las páginas se arman directo con bloques.

Cada valor vive en una sola variable. Si se cambia el relleno de las tarjetas o un tamaño de letra, cambia en todo el sitio.

### 6.6 Tecnología

- HTML, CSS y JavaScript, sin framework y sin paso de build.
- Una página principal y una página por caso.
- Un solo archivo de estilos y uno de comportamiento, compartidos por todas las páginas.
- Código en GitHub y publicación en Vercel.

Elegimos lo más simple porque son pocas páginas, el contenido cambia poco y Wal lo tiene que poder mantener solo.

### 6.7 Celular

- El menú pasa a ser una hamburguesa.
- La foto de la portada queda de fondo, traslúcida.
- Las tarjetas con imagen y las pantallas de los casos pasan a carruseles que se deslizan.
- Un espaciado único para todo el sitio en celular.

### 6.8 Accesibilidad

- Enlace "Saltar al contenido" al principio.
- Foco visible para quien navega con teclado.
- Contraste AA en todas las zonas del fondo, también en el modo claro.
- La foto animada no pasa de un destello por segundo (WCAG 2.3.1).
- Las animaciones se reducen si la persona lo pide en su sistema.
- El contenido se puede leer aunque el JavaScript no cargue.

### 6.9 Medición

Vamos a usar Umami, que no usa cookies y no necesita banner de consentimiento.

Eventos que vamos a medir

- Elegir un caso y pasar al siguiente.
- Leer un caso completo (llegar al final).
- Ampliar una pantalla de un caso.
- Reacciones en Curiosidades.
- Llegar a Contacto.
- Tocar el correo, copiarlo, abrir LinkedIn o bajar el CV.

### 6.10 Compartir

Cuando alguien pegue el link en un chat o una red, se va a ver una vista previa con la foto, el nombre y el rol (Open Graph y tarjeta de X).

## 7. Alternativas consideradas

| Alternativa | A favor | En contra | Decisión |
|---|---|---|---|
| Plantilla en Framer, Webflow o Notion | Rápido de armar | Se ve genérico y hay poco control del detalle | Descartada |
| Framework como React o Next.js | Componentes y rutas listas | Más de lo que hace falta para cinco páginas, y más difícil de mantener solo | Descartada |
| Un solo scroll largo, sin páginas de caso | Todo en un lugar | No alcanza para mostrar el proceso con profundidad | Descartada |
| Google Analytics o Vercel Analytics | Conocidos y gratis | Cookies o eventos más limitados | Descartada, usamos Umami |
| Portfolio clásico en grilla de proyectos | Fácil de escanear | No cuenta una historia y no destaca | Descartada |

## 8. Riesgos y cómo los cuidamos

| Riesgo | Cómo lo cuidamos |
|---|---|
| Las animaciones pueden marear o molestar | Límite de destellos, respetar "reducir movimiento", animaciones suaves |
| El scroll largo cansa en el celular | Carruseles, espaciado único y capítulos cortos |
| Los casos usan información de un banco | Anonimizar datos y no mostrar información interna |
| Sin framework, el CSS puede crecer desordenado | Design system con variables únicas y reglas por nivel |
| Que la foto o el efecto distraigan del contenido | Probar con personas y bajar el efecto si hace falta |

## 9. Plan de construcción por etapas

1. **Base.** Design system (Base, Piezas, Bloques) y estructura de capítulos con el menú y la línea de progreso.
2. **Primera impresión.** Portada con la foto animada y Sobre mí.
3. **Proyectos.** Sección de proyectos y las cuatro páginas de caso.
4. **Cierre.** Curiosidades y Contacto con el CV.
5. **Celular y calidad.** Versión para celular, accesibilidad y revisión completa.
6. **Salida.** Métricas, vista previa al compartir y publicación.

Cada etapa se prueba en el navegador antes de pasar a la siguiente.

## 10. Cómo sabemos que funciona

- Qué parte de las visitas llega al final de al menos un caso.
- Cuántas personas copian el correo, abren LinkedIn o bajan el CV.
- Cuántas llegan a Contacto.
- Qué casos se eligen más y cuáles se abandonan.
- Comentarios de recruiters y equipos que la visitan.

## 11. Preguntas abiertas

- ¿Hace falta una versión en inglés para postular afuera?
- ¿Sumamos un chatbot que responda preguntas sobre el trabajo de Wal? Sería coherente con el rol.
- ¿Usamos un dominio propio o seguimos con el de Vercel?
- ¿Cuántos casos mostramos? Proponemos cuatro, pero podría crecer.
