(() => {
  const C = (href, label) => ({ href, label });
  const CL1 = C("#clase-01", "Clase 1 · Regresión simple");
  const CL2A = C("#clase-02a", "Clase 2A · Regresión múltiple I");
  const CL2B = C("#clase-02b", "Clase 2B · Álgebra matricial");
  const CL3A = C("#clase-03a", "Clase 3A · Inferencia");
  const CL3B = C("#clase-03b", "Clase 3B · Restricciones y F");
  const CL4A = C("#clase-04a", "Clase 4A · Formas funcionales");
  const CL4B = C("#clase-04b", "Clase 4B · Predicción");
  const CL5 = C("#clase-05", "Clase 5 · Dummies y Chow");
  const CL6 = C("#clase-06", "Clase 6 · Heterocedasticidad");
  const CL7 = C("#clase-07", "Clase 7 · Series de tiempo");
  const CL8 = C("#clase-08", "Clase 8 · Autocorrelación");
  const CL9 = C("#clase-09", "Clase 9 · Endogeneidad y VI");
  const CL10 = C("#clase-10", "Clase 10 · MC2E");

  window.EVALUACION.sections.push({
    id: "finales",
    label: "Finales",
    short: "F",
    title: "Finales",
    scope: "Todo el programa",
    lead: "El final combina teoría acumulada con práctica integradora. Las preguntas repetidas entre fechas muestran qué núcleos importan: MCO, heterocedasticidad, autocorrelación, errores de medida y endogeneidad.",
    intro: "En los finales la teoría pesa tanto como la práctica. Muchas preguntas se repiten con variantes: insesgamiento, varianza, Ω, cuasi-diferencias, MCP y errores de medida. Esta sección las ordena por fecha y marca los temas que conviene tener escritos de memoria.",
    checklist: [
      "Antes de resolver, identificá qué clase responde cada pregunta; el final mezcla todo el programa.",
      "En teoría, escribí la fórmula, el supuesto y la consecuencia; no solo el nombre del concepto.",
      "En práctica, dejá expresados el modelo teórico, el estimado, la hipótesis y la distribución.",
      "Si el ejercicio pide comparar métodos, armá una tabla con coeficientes, ee y decisión.",
      "No inventes salidas de R: si no corrés la base, dejá el comando y la guía de lectura."
    ],
    map: [
      { n: "01", title: "MCO y álgebra", text: "FOC, insesgamiento, varianza y matrices. Clases 1 y 2B.", href: "#clase-01" },
      { n: "02", title: "Inferencia", text: "t, F, restricciones y asintótica. Clases 3A y 3B.", href: "#clase-03a" },
      { n: "03", title: "Formas funcionales", text: "Logs, elasticidades, cuadráticas y predicción. Clases 4A y 4B.", href: "#clase-04a" },
      { n: "04", title: "Errores no esféricos", text: "Heterocedasticidad, autocorrelación, MCP/MCG y HAC. Clases 6 y 8.", href: "#clase-06" },
      { n: "05", title: "Endogeneidad", text: "Proxy, errores de medida, VI y MC2E. Clases 9 y 10.", href: "#clase-09" }
    ],
    exams: [
      {
        id: "final-1-2025",
        title: "Primer final 2025",
        date: "23/02/26",
        source: "Examen de cátedra. Solo se dispone de la práctica; las respuestas son una guía elaborada a partir de las clases 6 a 8.",
        note: "Práctica de calidad del aire: heterocedasticidad, tendencia, autocorrelación y Prais-Winsten.",
        variants: [
          {
            id: "final-1-2025-p",
            name: "Práctica",
            theory: [],
            practice: [
              {
                id: "f1-25-p1",
                num: "6",
                title: "calidad_aire.rda: determinantes de la calidad del aire",
                dataset: "calidad_aire.rda",
                tags: ["R", "Heterocedasticidad", "F", "Reparametrización"],
                statement: "<p>Observaciones de áreas metropolitanas de EE.UU. para 1973. Se explica <i>airq</i> (menor es mejor) por valor agregado de las empresas (<i>vala</i>), lluvias (<i>rain</i>), costa (<i>coas</i>), densidad (<i>dens</i>) e ingreso promedio (<i>medi</i>).</p>",
                answer: "<p>El ejercicio combina interpretación de una dummy, contrastes conjuntos, reparametrización para comparar coeficientes y diagnóstico de heterocedasticidad. Es una práctica típica de final.</p>",
                incisos: [
                  { label: "a", ask: "Interprete el coeficiente de coas y escriba las esperanzas condicionales.", answer: "<i>coas</i> es una dummy de costa. Su coeficiente mide <i>E(airq|coas=1,X)−E(airq|coas=0,X)</i>, manteniendo constantes vala, rain, dens y medi. Si el signo es negativo, las áreas costeras tienen, en promedio, menor contaminación condicional. No es una diferencia bruta: controla por las otras variables.", code: "mod <- lm(airq ~ vala + rain + coas + dens + medi, data = calidad_aire)\nsummary(mod)" },
                  { label: "b", ask: "Contraste que las primeras cuatro variables no tienen efecto sobre la calidad del aire.", answer: "<i>H<sub>0</sub>: β<sub>vala</sub>=β<sub>rain</sub>=β<sub>coas</sub>=β<sub>dens</sub>=0</i> (q=4). Usá un F conjunto: <code>linearHypothesis(mod, c(\"vala=0\",\"rain=0\",\"coas=0\",\"dens=0\"))</code>. Si rechazás, al menos una aporta información.", code: "library(car)\nlinearHypothesis(mod, c(\"vala=0\", \"rain=0\", \"coas=0\", \"dens=0\"))" },
                  { label: "c", ask: "Contraste que vala y medi tienen el mismo efecto. Reparametrice y concluya.", answer: "<i>H<sub>0</sub>: β<sub>vala</sub>=β<sub>medi</sub></i>. Definí <i>γ=β<sub>vala</sub>−β<sub>medi</sub></i>; reparametrizá estimando con <i>vala</i> y <i>medi−vala</i>, o usá <code>linearHypothesis(mod, \"vala - medi = 0\")</code>. El t de γ prueba la igualdad; si no rechazás, no hay evidencia de efectos distintos.", code: "library(car)\nlinearHypothesis(mod, \"vala - medi = 0\")" },
                  { label: "d", ask: "Heterocedasticidad: gráfico con medi y pruebas formales. Concluya.", answer: "Graficá residuos vs <i>medi</i> y vs ajustados; un patrón de embudo sugiere hetero. Confirmá con Breusch-Pagan y White. H0: homocedasticidad; si p&lt;0,05, rechazás y usás robustos o MCGF.", code: "plot(calidad_aire$medi, resid(mod))\nlibrary(lmtest)\nbptest(mod)\nbptest(mod, ~ fitted(mod) + I(fitted(mod)^2))" }
                ],
                guide: ["Dummy: diferencia condicional.", "F conjunto para varias restricciones.", "Reparametrización para una igualdad.", "BP/White para hetero."],
                classes: [CL3B, CL5, CL6],
                source: "Práctica final 2025; guía elaborada"
              },
              {
                id: "f1-25-p2",
                num: "7",
                title: "calidad_aire_st.rda: serie diaria de Nueva York",
                dataset: "calidad_aire_st.rda",
                tags: ["R", "Series", "Autocorrelación", "Prais-Winsten"],
                statement: "<p>Datos diarios de Nueva York del 1/5/1973 al 30/9/1973. Se explica la temperatura (<i>Temp</i>) por viento, ozono y radiación solar.</p>",
                answer: "<p>El ejercicio pide decidir si incluir una tendencia temporal, leer residuos en el tiempo y en el lag plot, contrastar heterocedasticidad con errores robustos y corregir autocorrelación con Prais-Winsten.</p>",
                incisos: [
                  { label: "a", ask: "Estime el efecto del viento, ozono y radiación sobre la temperatura. ¿Debe incluir Time? Contraste y concluya.", answer: "Estimá el modelo con y sin <i>Time</i>; contrastá el coeficiente de Time con un t o un F. Si es significativo, hay tendencia lineal y conviene incluirla; si no, no hay evidencia. En una serie de mayo a septiembre, Time puede capturar el calentamiento estacional.", code: "library(dynlm)\nbase_ts <- ts(calidad_aire_st, start = c(1973,121), frequency = 365)\nmod <- dynlm(Temp ~ Wind + Ozone + Solar.R, data = base_ts)\nmod_t <- dynlm(Temp ~ Wind + Ozone + Solar.R + time(base_ts), data = base_ts)\nsummary(mod_t)" },
                  { label: "b", ask: "Interprete los gráficos de residuos en el tiempo y contra su primer rezago.", answer: "En el tiempo, buscá ciclos, rachas o cambios de nivel; en el lag plot, una nube alargada con pendiente positiva indica autocorrelación positiva, y una con pendiente negativa, negativa. Si los residuos se dispersan en forma de embudo, hay hetero. No alcanza con el gráfico: acompañá con un test.", code: "res <- residuals(mod)\nplot(res)\nlag.plot(res, do.lines = FALSE)" },
                  { label: "c", ask: "Considerando variables estrictamente exógenas, realice un contraste robusto a la heterocedasticidad. Concluya.", answer: "Con exogeneidad estricta, podés usar Breusch-Pagan/White para detectar hetero y errores HAC para autocorrelación. Si el contraste rechaza homocedasticidad, los ee MCO no son válidos; usá robustos/HAC.", code: "library(lmtest)\nbptest(mod)\ncoeftest(mod, vcov = vcovHAC)" },
                  { label: "d", ask: "Estime por Prais-Winsten, deje ρ estimado y concluya sobre la significancia.", answer: "Usá <code>prais_winsten</code> con el índice temporal; reportá ρ̂ y compará los ee con MCO. Si ρ̂ es alto, la corrección puede cambiar la significancia de Wind, Ozone o Solar.R.", code: "library(prais)\npw <- prais_winsten(Temp ~ Wind + Ozone + Solar.R, data = calidad_aire_st, index = \"time\")\nsummary(pw)" }
                ],
                guide: ["Time: t o F.", "Residuos: tiempo y lag plot.", "Hetero: BP/White; autocorr: HAC.", "Prais-Winsten conserva la primera observación."],
                classes: [CL7, CL8],
                source: "Práctica final 2025; guía elaborada"
              }
            ]
          }
        ]
      },
      {
        id: "final-2-2026",
        title: "Segundo final 2026",
        date: "20/03/26",
        source: "Examen de cátedra. Respuestas elaboradas a partir de las clases 1 a 9.",
        note: "Teoría de estimadores MCO, σ², heterocedasticidad, autocorrelación y endogeneidad.",
        variants: [
          {
            id: "final-2-2026-t",
            name: "Teoría",
            theory: [
              {
                id: "f2-26-q1",
                num: "1",
                title: "Estimadores MCO: FOC, deducción, insesgamiento y varianza",
                tags: ["MCO", "Matrices"],
                statement: "<p><b>a.</b> Exprese en forma matricial las condiciones de primer orden y explique qué implican.</p><p><b>b.</b> Deduzca matricialmente la expresión de los estimadores MCO, partiendo de <i>û=Y−Xβ̂</i>.</p><p><b>c.</b> Demuestre que son insesgados y deduzca la expresión de su varianza.</p>",
                answer: "<p><b>a.</b> La SCR es <i>û′û=(Y−Xβ̂)′(Y−Xβ̂)</i>. La FOC es <i>X′û=0</i>, es decir, <i>X′Y=X′Xβ̂</i>. Implica que los residuos son ortogonales a cada columna de X: la suma de residuos es cero y cada regresor está incorrelacionado con el residuo muestral.</p><p><b>b.</b> De <i>X′(Y−Xβ̂)=0</i> sale <i>X′Y=X′Xβ̂</i>; si <i>X′X</i> es invertible, <i>β̂=(X′X)<sup>−1</sup>X′Y</i>.</p><p><b>c.</b> <i>β̂=β+(X′X)<sup>−1</sup>X′u</i>. Con <i>E(u|X)=0</i>, <i>E(β̂|X)=β</i>. La varianza es <i>Var(β̂|X)=(X′X)<sup>−1</sup>X′E(uu′|X)X(X′X)<sup>−1</sup></i>; bajo homocedasticidad y no autocorrelación, <i>σ<sup>2</sup>(X′X)<sup>−1</sup></i>.</p>",
                guide: ["Derivá la SCR matricial.", "Igualá a cero y despejá β̂.", "Sustituí Y y aplicá esperanza/varianza."],
                classes: [CL1, CL2B],
                source: "Guía elaborada a partir de las clases 1 y 2B"
              },
              {
                id: "f2-26-q2",
                num: "2",
                title: "σ² y σ̂²: diferencia y grados de libertad",
                tags: ["Varianza", "Grados de libertad"],
                statement: "<p>Escriba las expresiones de <i>σ<sup>2</sup></i> y de <i>σ̂<sup>2</sup></i>. Explique la diferencia y por qué tienen distintos grados de libertad.</p>",
                answer: "<p><i>σ<sup>2</sup>=Var(u<sub>i</sub>|X)=E(u<sub>i</sub><sup>2</sup>|X)</i> es el parámetro poblacional, desconocido. <i>σ̂<sup>2</sup>=SCR/(n−k−1)=Σû<sub>i</sub><sup>2</sup>/(n−k−1)</i> es el estimador insesgado. Se divide por <i>n−k−1</i> y no por <i>n</i> porque los residuos satisfacen <i>k+1</i> restricciones lineales (las FOC), lo que reduce la información libre. Usar <i>n</i> daría un estimador sesgado hacia abajo. En el modelo simple, <i>n−2</i>.</p>",
                guide: ["Distinguí parámetro de estimador.", "Escribí SCR/(n−k−1).", "Explicá las k+1 restricciones de los residuos."],
                classes: [CL1, CL2B],
                source: "Guía elaborada a partir de las clases 1 y 2B"
              },
              {
                id: "f2-26-q3",
                num: "3",
                title: "Heterocedasticidad: qué es y varianza robusta",
                tags: ["Heterocedasticidad", "White"],
                statement: "<p><b>a.</b> ¿Qué son los errores heterocedásticos? ¿Cómo se verían gráficamente? Explique.</p><p><b>b.</b> Explique qué representa <i>Var(β̂<sub>1</sub>)=Σ(X<sub>i</sub>−X̄)<sup>2</sup>û<sub>i</sub><sup>2</sup>/SCT<sub>x</sub><sup>2</sup></i> y su relación con la inferencia.</p>",
                answer: "<p><b>a.</b> Son errores cuya varianza condicional no es constante: <i>Var(u<sub>i</sub>|X)=σ<sup>2</sup>h<sub>i</sub></i>. Gráficamente, al plotear residuos contra ajustados o contra una X, la dispersión cambia: embudo, expansión o contracción. No es un patrón de media, sino de varianza.</p><p><b>b.</b> Es el estimador robusto de White de la varianza de la pendiente en el modelo simple. Reemplaza <i>σ<sup>2</sup></i> por <i>û<sub>i</sub><sup>2</sup></i> y pondera por la variación de X. Su raíz cuadrada es el error estándar robusto; con él se construyen t, intervalos y contrastes válidos aunque haya heterocedasticidad. No vuelve eficiente a MCO ni corrige endogeneidad.</p>",
                guide: ["Definí hetero y describí el gráfico.", "Escribí la varianza robusta.", "Relacioná con ee robustos e inferencia."],
                classes: [CL6],
                source: "Guía elaborada a partir de la clase 6"
              },
              {
                id: "f2-26-q4",
                num: "4",
                title: "Autocorrelación AR(1) y primera observación",
                tags: ["Autocorrelación", "ELIO"],
                statement: "<p><b>a.</b> Explique qué representa <i>Var(u<sub>t</sub>)=σ<sub>e</sub><sup>2</sup>/(1−ρ<sup>2</sup>) &gt; Var(e<sub>t</sub>)=σ<sub>e</sub><sup>2</sup></i>.</p><p><b>b.</b> Con errores AR(1) y variables transformadas en cuasi-diferencias, demuestre cómo recuperar la primera observación para que el estimador sea ELIO (ρ conocido y X estrictamente exógena).</p>",
                answer: "<p><b>a.</b> En un AR(1) estacionario, el error de cada período acumula los shocks pasados; por eso su varianza es mayor que la del shock puro <i>e<sub>t</sub></i>. El factor <i>1/(1−ρ<sup>2</sup>)</i> amplifica la varianza cuando ρ se acerca a 1. No es heterocedasticidad: la varianza es constante en t, pero hay correlación serial.</p><p><b>b.</b> La cuasi-diferencia para <i>t=2,…,n</i> es <i>Y<sub>t</sub>−ρY<sub>t−1</sub>=β<sub>0</sub>(1−ρ)+β<sub>1</sub>(X<sub>t</sub>−ρX<sub>t−1</sub>)+e<sub>t</sub></i>. La primera observación no tiene rezago; para que su error tenga la misma varianza <i>σ<sub>e</sub><sup>2</sup></i>, se multiplica por <i>√(1−ρ<sup>2</sup>)</i>: <i>√(1−ρ<sup>2</sup>)Y<sub>1</sub>=β<sub>0</sub>√(1−ρ<sup>2</sup>)+β<sub>1</sub>√(1−ρ<sup>2</sup>)X<sub>1</sub>+√(1−ρ<sup>2</sup>)u<sub>1</sub></i>. Así todas las observaciones transformadas tienen error con varianza <i>σ<sub>e</sub><sup>2</sup></i> y el estimador MCG es ELIO.</p>",
                guide: ["Interpretá la varianza del AR(1).", "Escribí la cuasi-diferencia.", "Multiplicá la primera observación por √(1−ρ²)."],
                classes: [CL8],
                source: "Guía elaborada a partir de la clase 8"
              },
              {
                id: "f2-26-q5",
                num: "5",
                title: "Endogeneidad de la dummy de política y proxy versus VI",
                tags: ["Endogeneidad", "Proxy", "VI"],
                statement: "<p><b>a.</b> Explique por qué, al evaluar políticas, la variable ficticia que mide la participación en el programa es endógena.</p><p><b>b.</b> Explique la diferencia entre estimar por MCO con una variable proxy y estimar por VI. Ejemplifique y detalle las propiedades de los estimadores en cada caso.</p>",
                answer: "<p><b>a.</b> La participación no se asigna aleatoriamente: quienes entran al programa pueden tener más motivación, más necesidad o más información, y esas variables no observadas afectan el resultado y la participación. La dummy queda correlacionada con el error; además, puede haber causalidad inversa (el programa se dirige a los más afectados). Por eso MCO no identifica el efecto causal.</p><p><b>b.</b> El proxy reemplaza una variable no observada por una observable correlacionada; reduce el sesgo por omisión si <i>E(X*|X,proxy)</i> es lineal y el proxy captura la parte relevante, pero no corrige endogeneidad de otros regresores y no garantiza consistencia. La VI usa una variable correlacionada con el regresor endógeno y no correlacionada con el error; es consistente bajo relevancia y exogeneidad, pero menos eficiente y frágil si el instrumento es débil. Ejemplo: habilidad no observada; un test de habilidad es proxy; un sorteo o una reforma institucional es instrumento.</p>",
                guide: ["Explicá autoselección y causalidad inversa.", "Proxy: controla omitida, no endogeneidad general.", "VI: relevancia + exclusión, consistente pero menos eficiente."],
                classes: [CL9, CL10],
                source: "Guía elaborada a partir de las clases 9 y 10"
              }
            ],
            practice: []
          }
        ]
      },
      {
        id: "final-3-2026",
        title: "Tercer final 2026",
        date: "31/08/26",
        source: "Examen de cátedra. Respuestas elaboradas a partir de las clases 1 a 10.",
        note: "Teoría de MCO, varianza múltiple, heterocedasticidad, autocorrelación, errores de medida y endogeneidad; práctica con basquet y syp.",
        variants: [
          {
            id: "final-3-2026-t",
            name: "Teoría",
            theory: [
              {
                id: "f3-26-q1",
                num: "1",
                title: "FOC, supuestos de Gauss-Markov y sesgo de atenuación",
                tags: ["MCO", "Gauss-Markov", "Errores de medida"],
                statement: "<p><b>a.</b> Exprese en forma matricial las condiciones de primer orden y explique qué implican.</p><p><b>b.</b> Enuncie los supuestos de Gauss-Markov con notación matricial. En cada caso, detalle la propiedad que pierden los estimadores o sus errores estándar cuando no se cumple.</p><p><b>c.</b> Explique qué implica <i>plim β̂<sub>1</sub>=β<sub>1</sub>+Cov(X<sub>1</sub>,u)/Var(X<sub>1</sub>)</i>.</p>",
                answer: "<p><b>a.</b> <i>X′û=0</i>; implican ortogonalidad de residuos con los regresores y normal equations <i>X′Y=X′Xβ̂</i>.</p><p><b>b.</b> Con <i>Y=Xβ+u</i>, los supuestos se escriben: <i>X</i> de rango completo (no colinealidad); <i>E(u|X)=0</i> (media condicional nula); <i>Var(u|X)=σ<sup>2</sup>I</i> (homocedasticidad y ausencia de autocorrelación); muestra aleatoria/observaciones independientes; y linealidad en los parámetros. Si falla la linealidad, el modelo está mal especificado y MCO estima otra cosa. Si falla la muestra aleatoria, los ee y la inferencia no son válidos. Si falla el rango completo, <i>X′X</i> no es invertible y el estimador no es único. Si falla la media condicional nula, MCO es sesgado e inconsistente. Si falla la homocedasticidad o la ausencia de autocorrelación, MCO sigue insesgado bajo exogeneidad pero no es eficiente y los ee usuales son inválidos.</p><p><b>c.</b> Es la fórmula del sesgo asintótico por variable omitida o por endogeneidad: si <i>Cov(X<sub>1</sub>,u)≠0</i>, el estimador converge a β1 más un término distinto de cero. En errores de medida clásicos en X, el sesgo es hacia cero (atenuación): <i>plim β̂<sub>1</sub>=β<sub>1</sub>·Var(X*)/(Var(X*)+Var(v))</i>.</p>",
                guide: ["FOC y normal equations.", "Recorré cada supuesto y su propiedad.", "Interpretá el término de sesgo asintótico."],
                classes: [CL1, CL2B, CL9],
                source: "Guía elaborada a partir de las clases 1, 2B y 9"
              },
              {
                id: "f3-26-q2",
                num: "2",
                title: "Varianza de β1 en regresión múltiple",
                tags: ["Varianza", "Multicolinealidad"],
                statement: "<p>Escriba la expresión de <i>Var(β̂<sub>1</sub>)</i> en un modelo de regresión múltiple. Explique qué representa cada uno de sus tres componentes.</p>",
                answer: "<p><i>Var(β̂<sub>1</sub>|X)=σ<sup>2</sup>/[SCT<sub>1</sub>(1−R<sup>2</sup><sub>1</sub>)]</i>, donde <i>SCT<sub>1</sub>=Σ(X<sub>1i</sub>−X̄<sub>1</sub>)<sup>2</sup></i> y <i>R<sup>2</sup><sub>1</sub></i> es el R² de regresar X1 sobre las demás X. Los tres componentes: <b>σ²</b>, la varianza del error (más ruido, más varianza); <b>SCT<sub>1</sub></b>, la variación de X1 (más variación, menos varianza); <b>1/(1−R²<sub>1</sub>)</b>, el factor de inflación por multicolinealidad (si X1 se explica mucho por las otras X, el denominador se achica y la varianza crece).</p>",
                guide: ["Escribí la fórmula con SCT y R² auxiliar.", "Interpretá los tres componentes.", "Relacioná 1/(1−R²) con el FIV."],
                classes: [CL2A, CL2B],
                source: "Guía elaborada a partir de las clases 2A y 2B"
              },
              {
                id: "f3-26-q3",
                num: "3",
                title: "Heterocedasticidad y prueba de MCG",
                tags: ["Heterocedasticidad", "MCG"],
                statement: "<p><b>a.</b> ¿Qué son los errores heterocedásticos? ¿Cómo se detectan gráficamente? Explique.</p><p><b>b.</b> Demuestre que estimando por MCG los errores resultan homocedásticos. Detalle en qué caso puede aplicarse este método.</p>",
                answer: "<p><b>a.</b> Son errores con <i>Var(u<sub>i</sub>|X)=σ<sup>2</sup>h<sub>i</sub></i>. Gráficamente, residuos vs ajustados o vs X muestran dispersión cambiante (embudo).</p><p><b>b.</b> Si se transforma <i>u<sub>i</sub>*=u<sub>i</sub>/√h<sub>i</sub></i>, <i>Var(u<sub>i</sub>*|X)=σ<sup>2</sup>h<sub>i</sub>/h<sub>i</sub>=σ<sup>2</sup></i>. MCG aplica esa transformación y estima por MCO sobre las variables divididas por <i>√h<sub>i</sub></i>. Puede aplicarse cuando <i>h<sub>i</sub></i> es conocida (MCG) o estimada (MCGF); requiere exogeneidad y que la forma de la varianza sea correcta para la eficiencia. Si la forma está mal, el estimador sigue consistente bajo exogeneidad, pero no eficiente.</p>",
                guide: ["Definí h_i y el gráfico.", "Transformá dividiendo por √h_i.", "Distinguí MCG de MCGF."],
                classes: [CL6],
                source: "Guía elaborada a partir de la clase 6"
              },
              {
                id: "f3-26-q4",
                num: "4",
                title: "Autocorrelación AR(1) y cuasi-diferencias",
                tags: ["Autocorrelación", "ELIO"],
                statement: "<p><b>a.</b> Explique qué representa <i>Var(u<sub>t</sub>)=σ<sub>e</sub><sup>2</sup>/(1−ρ<sup>2</sup>) &gt; Var(e<sub>t</sub>)=σ<sub>e</sub><sup>2</sup></i>.</p><p><b>b.</b> Con errores AR(1) y variables en cuasi-diferencias, demuestre cómo recuperar la primera observación para que el estimador sea ELIO (ρ conocido y X estrictamente exógena).</p>",
                answer: "<p><b>a.</b> El error AR(1) acumula shocks; su varianza es mayor que la del shock puro. La desigualdad muestra la persistencia: cuanto más cerca de 1 está ρ, más grande es la varianza del error y más fuerte la correlación serial.</p><p><b>b.</b> Se aplica la misma transformación que en el final anterior: <i>Y<sub>t</sub>−ρY<sub>t−1</sub></i> para <i>t≥2</i>, y la primera observación se multiplica por <i>√(1−ρ<sup>2</sup>)</i>. Así <i>Var(√(1−ρ<sup>2</sup>)u<sub>1</sub>)=σ<sub>e</sub><sup>2</sup></i> y todas las observaciones transformadas tienen la misma varianza; MCG es ELIO.</p>",
                guide: ["Interpretá la persistencia.", "Cuasi-diferencia.", "Primera observación por √(1−ρ²)."],
                classes: [CL8],
                source: "Guía elaborada a partir de la clase 8"
              },
              {
                id: "f3-26-q5",
                num: "5",
                title: "Errores de medida en la variable dependiente",
                tags: ["Errores de medida", "Endogeneidad"],
                statement: "<p>Desarrolle el caso de errores de medida en la variable dependiente. Exprese claramente los supuestos sobre el comportamiento del error de medida y sus consecuencias.</p>",
                answer: "<p>Sea <i>Y=Y*+e</i>, donde <i>Y*</i> es la variable verdadera y <i>e</i> el error de medida. Supuesto clásico: <i>E(e)=0</i>, <i>Var(e)=σ<sub>e</sub><sup>2</sup></i>, <i>Cov(e,Y*)=0</i>, <i>Cov(e,X)=0</i> y <i>Cov(e,u)=0</i>. Si se estima <i>Y</i> sobre X, el error compuesto es <i>u−e</i>; como <i>e</i> no está correlacionado con X, MCO sigue siendo insesgado y consistente, pero la varianza del error aumenta y los estimadores son menos precisos. Si el error de medida está correlacionado con X, con Y* o con u, aparece sesgo. En la variable dependiente, el problema típico es pérdida de precisión, no atenuación del slope; la atenuación es característica del error de medida en X.</p>",
                guide: ["Escribí Y=Y*+e.", "Enumerá supuestos clásicos.", "Consecuencia: insesgado pero menos preciso; sesgo si se viola independencia."],
                classes: [CL9],
                source: "Guía elaborada a partir de la clase 9"
              },
              {
                id: "f3-26-q6",
                num: "6",
                title: "Verdadero o falso: los residuos y la endogeneidad",
                tags: ["V/F", "Endogeneidad"],
                statement: "<p>«Los residuos no permiten contrastar la existencia de endogeneidad en el modelo». ¿Es verdadera o falsa? Justifique.</p>",
                answer: "<p><b>Verdadera, con matices.</b> Los residuos MCO son ortogonales a las X incluidas por construcción, así que mirar su correlación con esas X no puede revelar endogeneidad. Para contrastarla hace falta información externa: un instrumento, los residuos de una primera etapa o una comparación MCO/VI (Hausman). En un test de control, los residuos de la primera etapa sí se usan, pero no son los residuos MCO de la ecuación estructural. Por eso la afirmación es correcta si se refiere a los residuos MCO crudos; es falsa si se refiere a residuos auxiliares de una primera etapa.</p>",
                guide: ["Recordá ortogonalidad por construcción.", "Endogeneidad requiere información externa.", "Distinguí residuos MCO de residuos de primera etapa."],
                classes: [CL9, CL10],
                source: "Guía elaborada a partir de las clases 9 y 10"
              }
            ],
            practice: [
              {
                id: "f3-26-p1",
                num: "7",
                title: "basquet.rda: salario, experiencia y heterocedasticidad",
                dataset: "basquet.rda",
                tags: ["R", "Cuadrática", "Interacción", "FGLS"],
                statement: "<p>Jugadores profesionales de básquet de Serbia. Se explica <i>log(wage)</i> por experiencia, experiencia², asistencias, allstar, raza y posición (forward es la base).</p>",
                answer: "<p>El ejercicio combina término cuadrático, interacción con una dummy, lectura de coeficientes de posición y diagnóstico/corrección de heterocedasticidad.</p>",
                incisos: [
                  { label: "a", ask: "Interprete el coeficiente de guard y escriba las esperanzas condicionales.", answer: "Con forward como base, el coeficiente de guard mide <i>E(log wage|guard=1,X)−E(log wage|forward=1,X)</i>. En porcentaje aproximado, <i>100β̂<sub>guard</sub></i>; exacto, <i>100(e<sup>β̂</sup>−1)</i>. Es una diferencia condicional, no bruta.", code: "mod <- lm(log(wage) ~ exper + I(exper^2) + assists + allstar + black + center + guard, data = basquet)\nsummary(mod)" },
                  { label: "b", ask: "Contraste si la experiencia tiene un efecto no lineal. ¿A partir de cuántos años cambia el efecto? ¿Cuántos jugadores superan ese umbral?", answer: "Contrastá el coeficiente de <i>exper²</i> con un t. El efecto marginal es <i>β<sub>exper</sub>+2β<sub>exper2</sub>exper</i>; el vértice es <i>−β<sub>exper</sub>/(2β<sub>exper2</sub>)</i>. Si <i>β<sub>exper2</sub>&lt;0</i>, el efecto crece hasta el vértice y luego decrece. Contá <code>sum(exper > vertice)</code>.", code: "vertice <- -coef(mod)[\"exper\"]/(2*coef(mod)[\"I(exper^2)\"])\nsum(basquet$exper > vertice)" },
                  { label: "c", ask: "Contraste si el efecto de las asistencias difiere si el jugador es estrella. Interprete y concluya.", answer: "Agregá la interacción <i>assists×allstar</i>. El coeficiente de la interacción mide cuánto cambia la pendiente de asistencias para estrellas respecto de no estrellas. Contrastá su t; si es significativo, el efecto depende de la condición de estrella. Interpretá el coeficiente principal como el efecto para no estrellas.", code: "mod_int <- lm(log(wage) ~ exper + I(exper^2) + assists*allstar + black + center + guard, data = basquet)\nsummary(mod_int)" },
                  { label: "d", ask: "Contraste formas lineales de heterocedasticidad y, si corresponde, estime por MCGF.", answer: "BP y White; si rechazás homocedasticidad, estimá la auxiliar log(res²) ~ X, calculá ĥ y corré WLS con 1/ĥ. Compará ee con MCO y robustos.", code: "library(lmtest)\nbptest(mod)\nbptest(mod, ~ fitted(mod) + I(fitted(mod)^2))\naux <- lm(log(resid(mod)^2) ~ exper + I(exper^2) + assists + allstar + black + center + guard, data = basquet)\nhhat <- exp(fitted(aux))\nmod_wls <- lm(log(wage) ~ exper + I(exper^2) + assists + allstar + black + center + guard, data = basquet, weights = 1/hhat)" }
                ],
                guide: ["Posición: base forward.", "Cuadrática: vértice y efecto marginal.", "Interacción: pendiente distinta por grupo.", "Hetero: BP/White y WLS."],
                classes: [CL4A, CL5, CL6],
                source: "Práctica final 2026; guía elaborada"
              },
              {
                id: "f3-26-p2",
                num: "8",
                title: "syp.rda: S&P 500, tendencia y quiebre",
                dataset: "syp.rda",
                tags: ["R", "Series", "Autocorrelación", "Chow"],
                statement: "<p>Datos mensuales de rentabilidad del S&P 500, tasa de letras a 3 meses y producción industrial, en logs. Se pide modelo, tendencia cúbica, diagnóstico de autocorrelación, FGLS y quiebre en noviembre de 1976.</p>",
                answer: "<p>El ejercicio integra tendencia, estacionalidad/autocorrelación, FGLS y Chow. La clave es no confundir tendencia determinística con persistencia de los errores.</p>",
                incisos: [
                  { label: "a", ask: "Escriba el modelo teórico y el estimado. Evalúe la posibilidad de incorporar una tendencia cúbica. Justifique.", answer: "<i>log(sp500)=β<sub>0</sub>+β<sub>1</sub>log(i3)+β<sub>2</sub>log(ip)+u</i>. Agregá <i>t</i>, <i>t²</i>, <i>t³</i> y contrastá su significancia conjunta. Una tendencia cúbica puede capturar aceleraciones/desaceleraciones; justificá con el gráfico y con el F, no solo con el ajuste.", code: "library(dynlm)\nmod <- dynlm(log(sp500) ~ log(i3) + log(ip), data = syp_ts)\nmod_t <- dynlm(log(sp500) ~ log(i3) + log(ip) + time + I(time^2) + I(time^3), data = syp_ts)\nsummary(mod_t)\nanova(mod, mod_t)" },
                  { label: "b", ask: "Con los gráficos de residuos, ¿hay autocorrelación? Describa patrones y concluya. Luego contraste heterocedasticidad robusta.", answer: "En el tiempo, ciclos o rachas; en el lag plot, pendiente positiva. Confirmá con BG/DW. Para hetero, BP/White con errores HAC. Si rechazás, usá robustos y corregí autocorrelación.", code: "res <- residuals(mod)\nplot(res)\nlag.plot(res, do.lines = FALSE)\nlibrary(lmtest)\nbgtest(mod, order = 1)\nbptest(mod)\ncoeftest(mod, vcov = vcovHAC)" },
                  { label: "c", ask: "Estime con ρ desconocido, deje el modelo, el procedimiento y ρ estimado.", answer: "Prais-Winsten o Cochrane-Orcutt. Reportá ρ̂, el modelo transformado y compará ee. Si ρ̂ es alto, la corrección cambia la precisión.", code: "library(prais)\npw <- prais_winsten(log(sp500) ~ log(i3) + log(ip), data = syp, index = \"time\")\nsummary(pw)" },
                  { label: "d", ask: "Contraste si hay un quiebre en noviembre de 1976. Concluya.", answer: "Chow en ese punto: estimá el modelo restringido y las dos submuestras, calculá el F y compará con la crítica. H0: mismos coeficientes. Si rechazás, hay cambio estructural.", code: "library(strucchange)\nsctest(log(sp500) ~ log(i3) + log(ip), type = \"Chow\", point = 1976 + 10/12)" }
                ],
                guide: ["Tendencia: F conjunto.", "Residuos: tiempo y lag plot.", "FGLS con ρ estimado.", "Chow con fecha conocida."],
                classes: [CL7, CL8],
                source: "Práctica final 2026; guía elaborada"
              }
            ]
          }
        ]
      },
      {
        id: "final-4-2026",
        title: "Cuarto final 2026",
        date: "25/09/26",
        source: "Examen de cátedra. Respuestas elaboradas a partir de las clases 1 a 9.",
        note: "Teoría de MCO, errores y residuos, varianza múltiple, MCP, autocorrelación y errores de medida.",
        variants: [
          {
            id: "final-4-2026-t",
            name: "Teoría",
            theory: [
              {
                id: "f4-26-q1",
                num: "1",
                title: "Deducción de MCO y matriz de varianza-covarianza",
                tags: ["MCO", "Matrices"],
                statement: "<p><b>a.</b> Deduzca matricialmente los estimadores MCO y la matriz de varianza-covarianza.</p><p><b>b.</b> ¿La matriz de varianza-covarianza es simétrica? ¿Qué implica que sea de rango completo?</p>",
                answer: "<p><b>a.</b> Minimizá <i>SCR=(Y−Xβ)′(Y−Xβ)</i>; FOC <i>−2X′(Y−Xβ̂)=0</i> → <i>β̂=(X′X)<sup>−1</sup>X′Y</i>. Con <i>Y=Xβ+u</i>, <i>β̂=β+(X′X)<sup>−1</sup>X′u</i>; <i>Var(β̂|X)=σ<sup>2</sup>(X′X)<sup>−1</sup></i> bajo homocedasticidad y no autocorrelación.</p><p><b>b.</b> Sí, es simétrica: <i>(X′X)<sup>−1</sup></i> es simétrica porque <i>X′X</i> lo es, y su inversa también. Rango completo significa que <i>X′X</i> es invertible, no hay colinealidad perfecta y los coeficientes están identificados; si no, no existe una solución única.</p>",
                guide: ["Derivá la SCR matricial.", "FOC y despeje.", "Simetría y rango completo."],
                classes: [CL2B],
                source: "Guía elaborada a partir de la clase 2B"
              },
              {
                id: "f4-26-q2",
                num: "2",
                title: "Errores, residuos y grados de libertad",
                tags: ["Errores", "Residuos", "Grados de libertad"],
                statement: "<p>Explique la diferencia entre los grados de libertad de errores y residuos de un modelo. Escriba las expresiones de <i>σ<sup>2</sup></i> y <i>σ̂<sup>2</sup></i>.</p>",
                answer: "<p>El error <i>u</i> es la perturbación poblacional no observada; el residuo <i>û</i> es su contraparte muestral. El modelo tiene <i>n</i> observaciones y estima <i>k+1</i> parámetros; las FOC imponen <i>k+1</i> restricciones, por lo que quedan <i>n−k−1</i> grados de libertad para estimar la varianza. <i>σ<sup>2</sup>=E(u<sub>i</sub><sup>2</sup>|X)</i>; <i>σ̂<sup>2</sup>=Σû<sub>i</sub><sup>2</sup>/(n−k−1)</i>. Dividir por <i>n</i> daría un estimador sesgado.</p>",
                guide: ["Error vs residuo.", "k+1 parámetros y FOC.", "σ² vs SCR/(n−k−1)."],
                classes: [CL1, CL2B],
                source: "Guía elaborada a partir de las clases 1 y 2B"
              },
              {
                id: "f4-26-q3",
                num: "3",
                title: "Varianza de βj y sus tres componentes",
                tags: ["Varianza", "Multicolinealidad"],
                statement: "<p>Escriba la expresión analítica de <i>Var(β̂<sub>j</sub>)</i> en un modelo de regresión múltiple. Explique qué representa cada uno de los tres componentes y cómo influyen en la varianza.</p>",
                answer: "<p><i>Var(β̂<sub>j</sub>|X)=σ<sup>2</sup>/[SCT<sub>j</sub>(1−R<sup>2</sup><sub>j</sub>)]</i>. <b>σ²</b>: ruido del modelo; más ruido, más varianza. <b>SCT<sub>j</sub></b>: variación de Xj; más variación, menos varianza. <b>1/(1−R²<sub>j</sub>)</b>: factor de inflación por multicolinealidad, donde <i>R²<sub>j</sub></i> sale de regresar Xj sobre las demás X; si es alto, la varianza se infla. Es el mismo FIV de la clase 2.</p>",
                guide: ["Fórmula con SCT y R² auxiliar.", "Interpretá cada componente.", "Relacioná con FIV."],
                classes: [CL2A, CL2B],
                source: "Guía elaborada a partir de las clases 2A y 2B"
              },
              {
                id: "f4-26-q4",
                num: "4",
                title: "Por qué MCP es MCG/MCGF con heterocedasticidad",
                tags: ["MCP", "Heterocedasticidad"],
                statement: "<p>Explique por qué se denomina MCP a la aplicación de MCG/MCGF en condiciones de heterocedasticidad.</p>",
                answer: "<p>Porque MCP minimiza la suma de residuos al cuadrado ponderada por <i>1/h<sub>i</sub></i>: da más peso a las observaciones con menor varianza y menos a las más volátiles. Cuando <i>Ω</i> es diagonal con <i>Var(u<sub>i</sub>)=σ<sup>2</sup>h<sub>i</sub></i>, la transformación de MCG divide cada variable por <i>√h<sub>i</sub></i>; eso equivale a estimar por MCO con ponderadores <i>w<sub>i</sub>=1/h<sub>i</sub></i>. Si <i>h<sub>i</sub></i> es conocida, es MCG; si se estima, MCGF. El nombre “ponderados” describe la forma de la matriz de pesos.</p>",
                guide: ["Explicá los pesos 1/h_i.", "Relacioná con la transformación por √h_i.", "Distinguí MCG y MCGF."],
                classes: [CL6],
                source: "Guía elaborada a partir de la clase 6"
              },
              {
                id: "f4-26-q5",
                num: "5",
                title: "Autocorrelación: detección gráfica y MCG/MCGF",
                tags: ["Autocorrelación", "MCG"],
                statement: "<p><b>a.</b> ¿Cómo se detectan gráficamente errores con autocorrelación? Explique el patrón que indica presencia y ausencia.</p><p><b>b.</b> Compare las propiedades del estimador MCG y MCGF en autocorrelación. Escriba su expresión matricial.</p>",
                answer: "<p><b>a.</b> En el gráfico de residuos contra tiempo, la presencia se ve como rachas, ciclos o tendencias locales; la ausencia, como una nube sin patrón. En el lag plot, una pendiente positiva indica autocorrelación positiva y una negativa, negativa; una nube redonda sugiere ausencia. Siempre conviene acompañar con DW o Breusch-Godfrey.</p><p><b>b.</b> MCG usa <i>Ω</i> conocida: <i>β̂<sub>MCG</sub>=(X′Ω<sup>−1</sup>X)<sup>−1</sup>X′Ω<sup>−1</sup>Y</i>, es insesgado, eficiente y ELIO si se cumplen los supuestos. MCGF reemplaza <i>Ω</i> por <i>Ω̂</i> estimada (por ejemplo, con ρ̂): es consistente y asintóticamente eficiente si el modelo de autocorrelación es correcto; en muestras chicas puede perder algo de eficiencia y sus ee dependen de la estimación de ρ. Ambos requieren exogeneidad; no corrigen endogeneidad.</p>",
                guide: ["Patrones en tiempo y lag plot.", "MCG con Ω conocida; MCGF con Ω̂.", "Propiedades y límites."],
                classes: [CL8],
                source: "Guía elaborada a partir de la clase 8"
              },
              {
                id: "f4-26-q6",
                num: "6",
                title: "Errores de medida en la variable dependiente",
                tags: ["Errores de medida"],
                statement: "<p>Desarrolle el caso de errores de medida en la variable dependiente. Exprese los supuestos y las consecuencias.</p>",
                answer: "<p>Si <i>Y=Y*+e</i> con <i>e</i> clásico (media cero, independiente de <i>Y*</i>, <i>X</i> y <i>u</i>), el error compuesto es <i>u−e</i>. MCO sigue siendo insesgado y consistente porque <i>e</i> no se correlaciona con X, pero la varianza del error aumenta y los estimadores son menos precisos. Si el error de medida está correlacionado con X, con Y* o con u, hay sesgo. A diferencia del error en X, el error en Y no produce atenuación del coeficiente: afecta principalmente la precisión.</p>",
                guide: ["Y=Y*+e y supuestos.", "Error compuesto u−e.", "Consecuencia: precisión; sesgo solo si se viola independencia."],
                classes: [CL9],
                source: "Guía elaborada a partir de la clase 9"
              }
            ],
            practice: []
          }
        ]
      }
    ]
  });
})();
