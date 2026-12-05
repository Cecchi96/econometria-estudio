# Auditoría de contenido y orden — Econometría I

Fecha: 5 de diciembre de 2026.

Esta auditoría revisa dos cosas: que el cuaderno siga el hilo de las clases y que la nueva sección de Evaluación incorpore las preguntas de las evaluaciones en un orden reconocible. No reemplaza el mapa de cobertura `docs/COBERTURA-PDFS.md`; lo complementa con una lectura de secuencia.

## 1. Alcance

- 13 unidades publicadas: 01, 02A, 02B, 03A, 03B, 04A, 04B, 05, 06, 07, 08, 09 y 10.
- 102 secciones de teoría, 92 fichas de concepto, 72 ejercicios de práctica, 13 laboratorios de R, 134 preguntas de autoevaluación, 145 fórmulas de repaso y 128 drills (según `COBERTURA-PDFS.md`).
- Nueva sección **Evaluación**, con tres instancias: Primer parcial, Segundo parcial y Finales.
- 10 exámenes, 13 variantes y 94 preguntas con respuesta y guía de resolución.

## 2. Verificación del hilo conductor

La secuencia macro del sitio coincide con la de los documentos de clase:

| Orden | Unidad del sitio | PDF de la cátedra | Verificación |
|---:|---|---|---|
| 1 | 01 · Regresión simple | Clase 1 | Coincide |
| 2 | 02A · Regresión múltiple I | Clase 2, parte 1 | Coincide |
| 3 | 02B · Regresión múltiple II | Clase 2, parte 2 | Coincide |
| 4 | 03A · Inferencia I | Clase 3, primera parte | Coincide |
| 5 | 03B · Inferencia II | Clase 3, segunda parte | Coincide |
| 6 | 04A · Especificación I | Clase 4, primera parte | Coincide |
| 7 | 04B · Especificación II y predicción | Clase 4, segunda parte | Coincide |
| 8 | 05 · Variables ficticias | Clase 5 | Coincide |
| 9 | 06 · Heterocedasticidad | Clase 6 | Coincide |
| 10 | 07 · Series de tiempo | Clase 7 | Coincide en el bloque, con un reordenamiento local |
| 11 | 08 · Autocorrelación | Clase 8 | Coincide |
| 12 | 09 · Endogeneidad y VI | Clase 9 | Coincide, con un tema comprimido |
| 13 | 10 · MC2E | Clase 10 | Coincide |

Las divisiones 02A/02B, 03A/03B y 04A/04B no alteran el orden: separan exactamente las dos partes de los PDF de clase 2, 3 y 4.

### 2.1. Correspondencia sección por sección

| Unidad | Orden de los temas en el PDF | Orden en el sitio | Estado |
|---|---|---|---|
| 01 | Modelo, FRP/FRM, MCO, momentos, propiedades, desvíos, R², Gauss-Markov, insesgamiento, varianza y EE | Idea central, población/muestra, MCO, Gauss-Markov, errores, mapa, profundización con varianza y EE | Coincide en lo esencial; la varianza y los EE se desarrollan en la profundización final |
| 02A | Simple vs múltiple, Frisch-Waugh, sesgo por omisión, varianza/FIV, R² ajustado, Gauss-Markov | Mismo orden | Coincide |
| 02B | Multicolinealidad, matrices, MCO matricial, proyección, insesgamiento y varianza | Mismo orden | Coincide |
| 03A | Problema, MLC, t, valor p, potencia, intervalos | Mismo orden | Coincide |
| 03B | Combinaciones, F, LM, asintótica y consistencia | Mismo orden | Coincide; la multicolinealidad en inferencia se cubre en 02B y en la profundización |
| 04A | Escala, betas, formas funcionales, logs, Cobb-Douglas, cuadráticas | Mismo orden | Coincide |
| 04B | AIC/BIC, forma funcional, RESET, sesgos, predicción | Mismo orden | Coincide |
| 05 | Una dummy, categorías, dummy + continua, logs, pendientes, interacciones, tramos, políticas, Chow | Una dummy, categorías, dummy + continua, interacciones/tramos, logs, políticas/Chow | Coincide en el bloque; el caso log-dummy se presenta después de las interacciones |
| 06 | Hetero, consecuencias, robustos, detección, MCP, MCGF, varianza mal especificada | Mismo orden | Coincide |
| 07 | Series, estacionariedad, modelos, Gauss-Markov, dummies de evento, Chow, índices, tendencia, estacionalidad, rezagos, Koyck | Series, estacionariedad, Gauss-Markov, tendencia, estacionalidad, Chow, rezagos/Koyck | Coincide en el bloque; tendencia y estacionalidad se adelantan a Chow |
| 08 | Propiedades, consecuencias, varianza AR(1), detección, t de ρ, DW, BG, HAC, MCG, CO/PW, comparación, hetero | Mismo orden | Coincide |
| 09 | Endogeneidad, soluciones, proxy, Y rezagada, errores de medida en Y y X, VI, varianza, instrumento débil, R² | Endogeneidad, causas, proxy, errores de medida, VI, instrumento débil, mapa | Coincide; la Y rezagada se trata dentro de proxy como control, no como subtítulo propio |
| 10 | MC2E, estructural/reducida, segunda etapa, multicolinealidad/varianza, Hausman, validez, Sargan | Mismo orden | Coincide |

### 2.2. Desvíos locales detectados

No hay temas fuera del programa ni clases invertidas. Hay tres decisiones de secuencia que conviene registrar:

1. **Clase 1:** la varianza de los estimadores y los errores estándar aparecen en la sección de profundización (07), después de errores frecuentes y mapa. El PDF los presenta inmediatamente después del insesgamiento. Es una decisión didáctica: primero se entiende el estimador y después se mide su precisión. Si se quiere una coincidencia estricta, conviene mover las fórmulas de varianza a la sección 04.
2. **Clase 5:** el caso de dummies cuando Y está en logaritmos se presenta después de interacciones y tramos. El PDF lo ubica antes de las pendientes distintas. El contenido es el mismo; solo cambia el momento de exposición.
3. **Clase 7:** tendencia y estacionalidad se presentan antes de Chow. El PDF pone primero dummies de evento y Chow, y después tendencia, estacionalidad y rezagos. La secuencia del sitio prioriza los componentes de la serie antes del quiebre. No afecta la cobertura, pero es una diferencia de orden visible.

La sección de Evaluación respeta el orden de clases en las etiquetas y enlaces: cada pregunta indica la clase que hay que repasar y las preguntas de cada examen se transcriben en el orden del examen.

## 3. Auditoría de la sección Evaluación

### 3.1. Composición

| Instancia | Exámenes | Variantes | Preguntas |
|---|---:|---:|---:|
| Primer parcial | 3 | 5 | 39 |
| Segundo parcial | 3 | 4 | 34 |
| Finales | 4 | 4 | 21 |
| **Total** | **10** | **13** | **94** |

### 3.2. Fuentes incorporadas

- Primer parcial 2024, Temas 1 y 2: examen y solución orientativa de teoría; práctica con script de R.
- Primer parcial 2025: solución orientativa de teoría.
- Primer parcial 2026, Temas 1 y 2: examen y solución orientativa de teoría; práctica con script de R.
- Segundo parcial 2024, Temas 1 y 2: examen y solución orientativa de teoría; práctica con script de R.
- Segundo parcial 2025, Tema 1: imágenes del examen; respuestas elaboradas.
- Recuperatorio del segundo parcial 2025, Tema 2: imágenes del examen; respuestas elaboradas.
- Primer final 2025: práctica; respuestas elaboradas.
- Segundo, tercer y cuarto final 2026: teoría y práctica; respuestas elaboradas.

No se publican imágenes ni PDFs de los exámenes. Las preguntas se transcriben y las respuestas se explican con el contenido de las clases. Las soluciones oficiales se citan cuando existen; cuando no, la guía se marca como elaborada.

### 3.3. Criterios de respuesta

- Cada pregunta tiene: enunciado, respuesta conceptual, guía de resolución, etiquetas y enlaces a las clases.
- Las preguntas prácticas tienen resolución inciso por inciso y código de R cuando corresponde.
- Las respuestas distinguen supuesto, estimador, contraste e interpretación.
- No se inventan salidas de R: cuando no se dispone de la corrida, se deja el comando y la plantilla de lectura.
- Las preguntas repetidas entre fechas se responden en cada examen y se vinculan con la misma clase, para que el repaso sea acumulativo.

### 3.4. Verificación técnica

- `node --check` pasa en `assets/app.js`, `assets/evaluacion.js` y los cuatro archivos de `content/evaluacion*.js`.
- Los 13 archivos de clase no tienen IDs de sección, bloque o mini-check duplicados; todos los `data-concept` existen en su clase y todas las anclas de la guía usadas en práctica y fuentes existen en `guia/Guía-TP-Eco-I-2026.html`.
- La página carga sin errores de consola.
- Navegación `#evaluacion/primer-parcial`, `#evaluacion/segundo-parcial` y `#evaluacion/finales` funciona.
- Filtros Todo/Teoría/Práctica y Abrir/Cerrar todas funcionan.
- Al volver a una clase, se restaura el título, la barra lateral y el botón de anotaciones.
- No se modificaron las clases existentes ni sus anotaciones.

## 4. Recomendaciones

1. Mantener la secuencia macro actual: es la de los documentos y la que permite estudiar sin saltos.
2. Si se busca una coincidencia literal con el PDF, mover las fórmulas de varianza de la clase 1 a la sección 04 y evaluar el reordenamiento de dummies con log en la clase 5 y de Chow/tendencia en la clase 7.
3. Actualizar `COBERTURA-PDFS.md` cuando se mueva una sección, porque el mapa usa números de sección.
4. Revisar las guías de los exámenes 2025–2026 con la corrección de la cátedra cuando esté disponible; hoy las respuestas son elaboradas.
5. Incorporar al buscador global los textos de Evaluación si se quiere encontrar una pregunta desde `Ctrl/Cmd + K`.

## 5. Archivos nuevos

- `content/evaluacion.js`: presentación de la sección.
- `content/evaluacion-1p.js`: primer parcial.
- `content/evaluacion-2p.js`: segundo parcial y recuperatorio.
- `content/evaluacion-finales.js`: finales.
- `assets/evaluacion.js`: render, filtros, pestañas y expansión.
- `assets/evaluacion.css`: estilos de la sección.
