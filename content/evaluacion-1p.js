(() => {
  const C = (href, label) => ({ href, label });
  const CL1 = C("#clase-01", "Clase 1 · Regresión simple");
  const CL2A = C("#clase-02a", "Clase 2A · Regresión múltiple I");
  const CL2B = C("#clase-02b", "Clase 2B · Álgebra matricial");
  const CL3A = C("#clase-03a", "Clase 3A · Inferencia individual");
  const CL3B = C("#clase-03b", "Clase 3B · Restricciones y F");
  const CL4A = C("#clase-04a", "Clase 4A · Formas funcionales");
  const CL4B = C("#clase-04b", "Clase 4B · Predicción y especificación");
  const CL5 = C("#clase-05", "Clase 5 · Variables ficticias");
  const CL6 = C("#clase-06", "Clase 6 · Heterocedasticidad");
  const CL9 = C("#clase-09", "Clase 9 · Endogeneidad");

  window.EVALUACION.sections.push({
    id: "primer-parcial",
    label: "Primer parcial",
    short: "1P",
    title: "Primer parcial",
    scope: "Clases 1 a 5",
    lead: "Modelo simple, regresión múltiple, inferencia, formas funcionales, predicción y variables ficticias. Es la instancia donde más peso tiene la demostración y la lectura de la salida de R.",
    intro: "El primer parcial mezcla teoría y práctica en la misma hoja. En teoría aparecen verdadero/falso, demostraciones y contrastes; en práctica, una base de datos con varios incisos que recorren todo el programa de la primera mitad. La secuencia de esta sección sigue el orden de las clases: primero el modelo y MCO, después inferencia, especificación y dummies.",
    checklist: [
      "Escribí siempre el modelo teórico, el estimado y la hipótesis nula antes de calcular.",
      "En las demostraciones, separá claramente población, muestra y supuesto usado en cada paso.",
      "En los contrastes, informá estadístico, grados de libertad, distribución y decisión.",
      "En R, no pegues solo la salida: interpretá el coeficiente, el intervalo y el ajuste en una frase.",
      "Si el inciso pide «cómo resolverlo», alcanza con dejar planteado el comando y la decisión; si pide un número, dejá el cálculo en la hoja."
    ],
    map: [
      { n: "01", title: "Modelo y MCO", text: "Clases 1 y 2. FOC, insesgamiento, varianza, álgebra matricial y multicolinealidad.", href: "#clase-01" },
      { n: "02", title: "Inferencia", text: "Clases 3A y 3B. t, intervalos, F, restricciones lineales y propiedades asintóticas.", href: "#clase-03a" },
      { n: "03", title: "Formas funcionales", text: "Clase 4A. Logaritmos, elasticidades, cuadráticas y coeficientes beta.", href: "#clase-04a" },
      { n: "04", title: "Predicción y especificación", text: "Clase 4B. AIC/BIC, RESET, sesgos y intervalos de predicción.", href: "#clase-04b" },
      { n: "05", title: "Dummies", text: "Clase 5. Grupos, interacciones, Chow y autoselección.", href: "#clase-05" }
    ],
    exams: [
      {
        id: "1p-2024",
        title: "Primer parcial 2024",
        date: "22/10/24",
        source: "Examen de cátedra. La solución orientativa oficial cubre la teoría; la práctica se resuelve con el script de R de la cátedra.",
        note: "Dos temas con la misma estructura: teoría de demostración y una base de datos de trabajadoras o trabajadores suizos.",
        variants: [
          {
            id: "1p-2024-t1",
            name: "Tema 1",
            theory: [
              {
                id: "1p24-t1-q1",
                num: "1",
                title: "Verdadero o falso: residuos y distribución de los errores",
                tags: ["V/F", "MCO", "Gauss-Markov"],
                statement: "<p>Responda justificando su respuesta si las siguientes afirmaciones son verdaderas o falsas:</p><p><b>a.</b> «Los residuos pueden tener correlación positiva o negativa con las variables explicativas».</p><p><b>b.</b> «Las propiedades de los estimadores no dependen de la distribución muestral de los errores».</p>",
                answer: "<p><b>a. Falso.</b> Con intercepto, los residuos MCO cumplen dos condiciones de primer orden: la suma de los residuos es cero y la suma de cada residuo multiplicado por su regresor es cero. Por eso la covarianza muestral entre <i>X</i> y <i>û</i> es exactamente cero: en la muestra no pueden tener correlación lineal positiva ni negativa. Otra cosa es el error poblacional <i>u</i>: puede estar correlacionado con <i>X</i> y eso es, precisamente, el problema de endogeneidad.</p><p><b>b. Verdadero.</b> El insesgamiento y la eficiencia dependen de los supuestos de Gauss-Markov, no de la forma de la distribución de los errores. La distribución importa para la inferencia: con errores normales, <i>t</i> y <i>F</i> tienen distribuciones exactas; sin normalidad, se usan aproximaciones asintóticas para muestras grandes.</p>",
                guide: [
                  "Distinguí error poblacional de residuo muestral: el primero es una variable aleatoria no observada; el segundo se construye con la muestra.",
                  "Escribí las dos FOC de MCO y mostrá que implican correlación muestral nula entre X y û.",
                  "Separá propiedades del estimador (Gauss-Markov) de distribución del estimador (MLC o asintótica)."
                ],
                classes: [CL1, CL3A],
                source: "Solución orientativa 1P 2024"
              },
              {
                id: "1p24-t1-q2",
                num: "2",
                title: "Demostraciones: insesgamiento y matriz de varianzas-covarianzas",
                tags: ["Demostración", "Álgebra matricial"],
                statement: "<p><b>a.</b> Demuestre que los estimadores en un modelo de regresión simple son insesgados, luego de obtener la expresión del estimador del intercepto y de la pendiente por el método de los momentos.</p><p><b>b.</b> Partiendo de <i>β̂</i> = (<i>X′X</i>)<sup>−1</sup><i>X′Y</i>, deduzca matricialmente la matriz de varianzas-covarianzas de los estimadores MCO.</p>",
                answer: "<p><b>a.</b> En el modelo simple, las restricciones poblacionales son <i>E(u)=0</i> y <i>E(Xu)=0</i>. Sus versiones muestrales son <i>(1/n)Σû<sub>i</sub>=0</i> y <i>(1/n)ΣX<sub>i</sub>û<sub>i</sub>=0</i>. De la segunda, <i>Σ(X<sub>i</sub>−X̄)(Y<sub>i</sub>−Ȳ)=0</i>, se obtiene <i>β̂<sub>1</sub>=Σ(X<sub>i</sub>−X̄)Y<sub>i</sub>/Σ(X<sub>i</sub>−X̄)<sup>2</sup></i>. Reemplazando <i>Y<sub>i</sub>=β<sub>0</sub>+β<sub>1</sub>X<sub>i</sub>+u<sub>i</sub></i>, queda <i>β̂<sub>1</sub>=β<sub>1</sub>+Σ(X<sub>i</sub>−X̄)u<sub>i</sub>/Σ(X<sub>i</sub>−X̄)<sup>2</sup></i>. Tomando esperanza condicional en <i>X</i> y usando <i>E(u<sub>i</sub>|X)=0</i>, el segundo término desaparece: <i>E(β̂<sub>1</sub>|X)=β<sub>1</sub></i>. El intercepto <i>β̂<sub>0</sub>=Ȳ−β̂<sub>1</sub>X̄</i> es insesgado porque <i>E(Ȳ|X)=β<sub>0</sub>+β<sub>1</sub>X̄</i>.</p><p><b>b.</b> Partiendo de <i>β̂=(X′X)<sup>−1</sup>X′Y</i> y reemplazando <i>Y=Xβ+u</i>: <i>β̂=β+(X′X)<sup>−1</sup>X′u</i>. Entonces <i>Var(β̂|X)=(X′X)<sup>−1</sup>X′E(uu′|X)X(X′X)<sup>−1</sup></i>. Bajo homocedasticidad y ausencia de autocorrelación, <i>E(uu′|X)=σ<sup>2</sup>I</i>, y queda <i>Var(β̂|X)=σ<sup>2</sup>(X′X)<sup>−1</sup></i>. Si <i>Ω=E(uu′|X)</i> no es escalar, la expresión general es <i>(X′X)<sup>−1</sup>X′ΩX(X′X)<sup>−1</sup></i>.</p>",
                guide: [
                  "Para el inciso a, partí de las dos restricciones de momentos y no de la fórmula de covarianza.",
                  "Sustituí Y por el modelo y separá β1 del término que contiene u.",
                  "Para el inciso b, usá la propiedad Var(AY)=A Var(Y)A′ y reconocé A=(X′X)−1X′.",
                  "Aclará qué supuesto permite pasar de Ω a σ²I."
                ],
                classes: [CL1, CL2B],
                source: "Solución orientativa 1P 2024"
              },
              {
                id: "1p24-t1-q3",
                num: "3",
                title: "Contraste individual, contraste conjunto y normalidad",
                tags: ["t", "F", "Hipótesis"],
                statement: "<p>Sea un modelo con 3 variables explicativas.</p><p><b>a.</b> Explique la diferencia conceptual entre los contrastes para <i>H<sub>0</sub>: β<sub>1</sub>=1</i> y <i>H<sub>0</sub>: β<sub>1</sub>=β<sub>2</sub>=0</i>. Escriba un estadístico de prueba adecuado para cada hipótesis.</p><p><b>b.</b> ¿Hay alguna diferencia en su respuesta al inciso anterior según los errores del modelo tengan o no distribución normal? Explique.</p>",
                answer: "<p><b>a.</b> El primero es un contraste individual: impone un valor sobre un solo parámetro y se prueba con <i>t=(β̂<sub>1</sub>−1)/ee(β̂<sub>1</sub>)</i>, que bajo <i>H<sub>0</sub></i> y MLC se distribuye <i>t<sub>n−k−1</sub></i>. El segundo es un contraste de restricciones múltiples: impone dos restricciones lineales y se prueba con un <i>F</i> de la forma <i>[(SCR<sub>R</sub>−SCR<sub>NR</sub>)/q]/[SCR<sub>NR</sub>/(n−k−1)]</i>, con <i>q=2</i>, o con la forma basada en <i>R<sup>2</sup></i>. No son equivalentes: un <i>t</i> mira un coeficiente por vez; el <i>F</i> evalúa si las dos restricciones se cumplen en conjunto.</p><p><b>b.</b> Los estadísticos son los mismos. Lo que cambia es su distribución: con errores normales, <i>t</i> y <i>F</i> tienen distribuciones exactas en muestras finitas; sin normalidad, se apoyan en la normalidad asintótica de <i>β̂</i> y sus distribuciones son aproximadas para <i>n</i> grande.</p>",
                guide: [
                  "Contá cuántas restricciones impone cada H0: una versus dos.",
                  "Para el contraste individual, escribí t y sus grados de libertad.",
                  "Para el conjunto, escribí el F en forma SCR o R² y aclarí q y n−k−1.",
                  "Cerrá con la diferencia entre distribución exacta y asintótica."
                ],
                classes: [CL3A, CL3B],
                source: "Solución orientativa 1P 2024"
              },
              {
                id: "1p24-t1-q4",
                num: "4",
                title: "Modelo con variables estandarizadas",
                tags: ["Coeficientes beta", "Escala"],
                statement: "<p>Reescriba el modelo <i>Y<sub>i</sub>=β<sub>0</sub>+β<sub>1</sub>X<sub>1i</sub>+β<sub>2</sub>X<sub>2i</sub>+β<sub>3</sub>X<sub>3i</sub>+u<sub>i</sub></i> con variables estandarizadas, interprete uno de los coeficientes y explique por qué podría optarse por esta parametrización.</p>",
                answer: "<p>Definí <i>z<sub>Y</sub>=(Y−Ȳ)/s<sub>Y</sub></i> y <i>z<sub>j</sub>=(X<sub>j</sub>−X̄<sub>j</sub>)/s<sub>j</sub></i>. El modelo queda <i>z<sub>Y</sub>=α<sub>0</sub>+α<sub>1</sub>z<sub>1</sub>+α<sub>2</sub>z<sub>2</sub>+α<sub>3</sub>z<sub>3</sub>+v</i>, con <i>α<sub>0</sub>=0</i> porque todas las variables tienen media cero. La relación entre coeficientes es <i>α<sub>j</sub>=β<sub>j</sub>(s<sub>j</sub>/s<sub>Y</sub>)</i>. Interpretación: si <i>X<sub>1</sub></i> aumenta en un desvío estándar, <i>Y</i> cambia en <i>α<sub>1</sub></i> desvíos estándar, manteniendo el resto constante. Se usa para comparar la importancia relativa de variables con unidades distintas; el ajuste, los t y el R² no cambian. No resuelve endogeneidad ni omisión de variables.</p>",
                guide: [
                  "Estandarizá restando la media y dividiendo por el desvío estándar.",
                  "Mostrá que el intercepto se anula y que cada coeficiente se reescala por s<sub>j</sub>/s<sub>Y</sub>.",
                  "Interpretá en desvíos estándar, no en unidades originales.",
                  "Aclará que sirve para comparar magnitudes, no para identificar efectos causales."
                ],
                classes: [CL4A],
                source: "Solución orientativa 1P 2024"
              },
              {
                id: "1p24-t1-q5",
                num: "5",
                title: "Taller de consultas y autoselección",
                tags: ["Endogeneidad", "Políticas"],
                statement: "<p>Suponga que la cátedra de Introducción a la Economía ofrece a los estudiantes un taller de consultas los sábados y desea saber si la participación mejora las notas del parcial. Le piden estimar un modelo y esperan un coeficiente positivo asociado a la concurrencia. Analice conceptualmente esta situación y concluya.</p>",
                answer: "<p>La participación en el taller no es aleatoria: quienes asisten pueden ser estudiantes con más motivación, más tiempo o mejor base previa. Esas variables no observadas quedan en el error y probablemente estén correlacionadas con la decisión de participar. Entonces el coeficiente de asistencia captura el efecto del taller mezclado con el de esas características: hay autoselección y el estimador MCO deja de ser consistente. El signo positivo esperado no alcanza para concluir causalidad.</p><p>Para identificarlo haría falta un diseño que asigne la participación de forma aleatoria, un instrumento válido, datos de panel con efectos fijos o un diseño de diferencias en diferencias. Sin eso, la conclusión correcta es asociativa: los que asisten tienen, en promedio, mejores notas, pero no puede afirmarse que el taller sea la causa.</p>",
                guide: [
                  "Identificá la variable de tratamiento y preguntate si fue asignada aleatoriamente.",
                  "Nombrá las variables omitidas que pueden afectar la participación y la nota.",
                  "Escribí el sesgo de selección: el coeficiente mezcla efecto del taller y características de quienes se autoseleccionan.",
                  "Proponé un diseño causal y aclarí los límites de la interpretación observacional."
                ],
                classes: [CL5, CL9],
                source: "Solución orientativa 1P 2024"
              }
            ],
            practice: [
              {
                id: "1p24-t1-p1",
                num: "1",
                title: "female_labor.rda: ingreso, edad y educación",
                dataset: "female_labor.rda",
                tags: ["R", "MCO", "Multicolinealidad", "Chow", "Predicción"],
                statement: "<p>La base contiene información sobre trabajadoras radicadas en Suiza en 1981: ingreso por hora (<i>income</i>), edad en décadas (<i>age</i>), años de educación (<i>education</i>) y si es nativa o extranjera (<i>foreing</i>).</p>",
                answer: "<p>La práctica recorre un modelo de ingreso, su lectura económica, un término cuadrático, diagnóstico de multicolinealidad, comparación por AIC, un Chow, una restricción lineal y una predicción individual. La lógica es siempre la misma: estimar, contrastar, interpretar y decidir.</p>",
                incisos: [
                  {
                    label: "a",
                    ask: "Estime un modelo que explique el ingreso en función de las restantes variables. Deje expresados el modelo teórico y el estimado.",
                    answer: "Modelo teórico: <i>income<sub>i</sub>=β<sub>0</sub>+β<sub>1</sub>age<sub>i</sub>+β<sub>2</sub>education<sub>i</sub>+β<sub>3</sub>foreing<sub>i</sub>+u<sub>i</sub></i>. En R: <code>mod &lt;- lm(income ~ age + education + foreing, data = female_labor)</code>. Reportá <i>β̂</i>, ee, t, p y R²; el modelo estimado se escribe con los números obtenidos.",
                    code: "mod <- lm(income ~ age + education + foreing, data = female_labor)\nsummary(mod)"
                  },
                  {
                    label: "b",
                    ask: "Interprete el coeficiente de foreing y su intervalo de confianza.",
                    answer: "<i>β̂<sub>foreing</sub></i> es la diferencia de ingreso medio entre una trabajadora extranjera y una nativa con la misma edad y educación. Si el intervalo al 95% no contiene cero, la diferencia es estadísticamente significativa al 5%; si lo contiene, no se puede descartar que la diferencia poblacional sea cero. Interpretá magnitud y signo, no solo significancia.",
                    code: "confint(mod, \"foreing\", level = 0.95)"
                  },
                  {
                    label: "c",
                    ask: "Desde la OIT se argumenta que la edad tiene un efecto no lineal. Estime el modelo que permite contrastarlo y concluya. ¿Cuántas trabajadoras están en el tramo decreciente?",
                    answer: "Agregá <i>age<sup>2</sup></i>: <code>lm(income ~ age + I(age^2) + education + foreing)</code>. Contrastá <i>H<sub>0</sub>: β<sub>age2</sub>=0</i> con el t del término cuadrático. Si <i>β̂<sub>age2</sub>&lt;0</i>, el efecto marginal es <i>β̂<sub>age</sub>+2β̂<sub>age2</sub>age</i> y el vértice está en <i>−β̂<sub>age</sub>/(2β̂<sub>age2</sub>)</i>. Contá las observaciones con edad mayor a ese vértice; si el signo es positivo, el tramo decreciente no existe en el rango relevante.",
                    code: "mod2 <- lm(income ~ age + I(age^2) + education + foreing, data = female_labor)\nsummary(mod2)\nvertice <- -coef(mod2)[\"age\"]/(2*coef(mod2)[\"I(age^2)\"])\nsum(female_labor$age > vertice)"
                  },
                  {
                    label: "d",
                    ask: "Evalúe multicolinealidad con el índice de condición y el FIV. Concluya.",
                    answer: "Calculá el índice de condición a partir de los autovalores de la matriz de correlación de los regresores: <i>√(λ<sub>max</sub>/λ<sub>min</sub>)</i>. Un valor mayor a 30 sugiere problemas. El FIV de cada regresor es <i>1/(1−R<sup>2</sup><sub>j</sub>)</i>, donde <i>R<sup>2</sup><sub>j</sub></i> sale de regresar <i>X<sub>j</sub></i> sobre el resto; FIV mayor a 10 es una señal habitual. La multicolinealidad no sesga los coeficientes, pero infla los errores estándar y vuelve imprecisos los t. Con edad y edad² es esperable; centrar la edad puede ayudar a leer el término lineal.",
                    code: "library(car)\nvif(mod2)\n# índice de condición\nX <- model.matrix(mod2)[, -1]\nR <- cor(X)\neigen(R)$values"
                  },
                  {
                    label: "e",
                    ask: "¿Qué ocurre si se agregan youngkids y oldkids? Calcule el AIC y concluya.",
                    answer: "Estimá el modelo ampliado y compará <i>AIC=n ln(SCR/n)+2(k+1)</i>; menor AIC es mejor. Si el AIC baja, el ajuste mejora lo suficiente como para compensar los dos parámetros extra; si sube, no. No interpretes el AIC como prueba de causalidad ni como R²: penaliza complejidad y solo es comparable con el mismo <i>Y</i> y la misma muestra.",
                    code: "mod3 <- lm(income ~ age + I(age^2) + education + foreing + youngkids + oldkids, data = female_labor)\nAIC(mod2); AIC(mod3)"
                  },
                  {
                    label: "f",
                    ask: "Contraste si las funciones de regresión de nativas y extranjeras son iguales, sabiendo que SCR(nativas)=106,75 y SCR(extranjeras)=15,64.",
                    answer: "Es un Chow. Estimá el modelo completo y el restringido, o usá las SCR dadas: <i>F=[(SCR<sub>R</sub>−106,75−15,64)/p]/[(106,75+15,64)/(n−2p)]</i>, con <i>p</i> parámetros en cada submuestra. <i>H<sub>0</sub></i>: mismos coeficientes en ambos grupos; se rechaza si <i>F&gt;F<sub>p,n−2p,1−α</sub></i>. Concluí sobre la estabilidad de la función de regresión.",
                    code: "# Con las SCR de las submuestras:\n# F <- ((SCR_R - (106.75 + 15.64))/p) / ((106.75 + 15.64)/(n - 2*p))"
                  },
                  {
                    label: "g",
                    ask: "Contraste que youngkids tiene el doble de efecto que oldkids, directamente desde la regresión.",
                    answer: "Definí <i>γ=β<sub>young</sub>−2β<sub>old</sub></i>. Una forma directa es reparametrizar: estimá el modelo con <i>youngkids</i> y con la variable <i>youngkids−2·oldkids</i>, o usá <code>linearHypothesis(mod3, \"youngkids - 2*oldkids = 0\")</code>. El t de esa combinación prueba <i>H<sub>0</sub>: γ=0</i>; si rechazás, la relación no es exactamente el doble.",
                    code: "library(car)\nlinearHypothesis(mod3, \"youngkids - 2*oldkids = 0\")"
                  },
                  {
                    label: "h",
                    ask: "Ingreso esperado para una extranjera de 40 años, 12 años de educación, un hijo menor y ningún hijo mayor. Intervalo de confianza para la predicción individual.",
                    answer: "Construí el vector <i>x<sub>0</sub></i> con <i>age=4</i> (décadas), <i>education=12</i>, <i>foreing=1</i>, <i>youngkids=1</i>, <i>oldkids=0</i> y usá <code>predict(mod3, newdata, interval=\"prediction\")</code>. La predicción individual es más ancha que la promedio porque suma la varianza del error: <i>ŷ<sub>0</sub>±t<sub>n−k−1,0.975</sub>√(σ̂<sup>2</sup>(1+x<sub>0</sub>′(X′X)<sup>−1</sup>x<sub>0</sub>))</i>.",
                    code: "nueva <- data.frame(age = 4, education = 12, foreing = \"yes\", youngkids = 1, oldkids = 0)\npredict(mod3, nueva, interval = \"prediction\")"
                  }
                ],
                guide: [
                  "Cargá la base y revisá clases de las variables; convertí foreing en factor si está codificada como texto.",
                  "Estimá el modelo base y guardá la salida; no avances sin interpretar el coeficiente principal.",
                  "Para el término cuadrático, contrastá el coeficiente y calculá el vértice antes de contar observaciones.",
                  "Separá diagnóstico de multicolinealidad (no sesga) de inferencia (infla ee).",
                  "En Chow, identificá p y los grados de libertad; no mezcles SCR de submuestras con SCR restringida.",
                  "Para la predicción, distinguí intervalo de confianza promedio de intervalo de predicción individual."
                ],
                classes: [CL1, CL2A, CL3A, CL4A, CL4B, CL5],
                source: "Práctica 1P 2024; script de R de cátedra"
              },
              {
                id: "1p24-t1-p2",
                num: "2",
                title: "male_labor.rda: log-ingreso, elasticidad y predicción",
                dataset: "male_labor.rda",
                tags: ["R", "Log", "Elasticidad", "BIC", "Predicción"],
                statement: "<p>La base contiene información sobre trabajadores radicados en Suiza en 1981: ingreso por hora (<i>income</i>), edad en décadas (<i>age</i>) y su cuadrado (<i>age2</i>), educación (<i>education</i>), condición de nativo o extranjero (<i>foreing</i>), hijos menores (<i>youngkids</i>) y mayores (<i>oldkids</i>) de 7 años.</p>",
                answer: "<p>El ejercicio cambia la transformación de la variable dependiente y obliga a leer semielasticidades, comparar modelos con BIC y distinguir predicción promedio de individual. Es el complemento natural del Tema 1.</p>",
                incisos: [
                  {
                    label: "a",
                    ask: "Estime un modelo que explique el logaritmo del ingreso en función de las restantes variables. Deje modelo teórico y estimado.",
                    answer: "<i>log(income)<sub>i</sub>=β<sub>0</sub>+β<sub>1</sub>age<sub>i</sub>+β<sub>2</sub>age2<sub>i</sub>+β<sub>3</sub>education<sub>i</sub>+β<sub>4</sub>foreing<sub>i</sub>+β<sub>5</sub>youngkids<sub>i</sub>+β<sub>6</sub>oldkids<sub>i</sub>+u<sub>i</sub></i>. Estimá con <code>lm(log(income) ~ age + age2 + education + foreing + youngkids + oldkids)</code> y reportá coeficientes, ee y ajuste.",
                    code: "mod <- lm(log(income) ~ age + age2 + education + foreing + youngkids + oldkids, data = male_labor)\nsummary(mod)"
                  },
                  {
                    label: "b",
                    ask: "Interprete el coeficiente de education y su intervalo de confianza.",
                    answer: "En un modelo log-lin, <i>β̂<sub>education</sub></i> es la semielasticidad: un año más de educación cambia el ingreso en aproximadamente <i>100·β̂%</i>, manteniendo el resto constante. El intervalo se lee igual, en puntos porcentuales; si no contiene cero, el retorno es significativo al 5%. Para el cambio exacto usá <i>100(e<sup>β̂</sup>−1)</i>.",
                    code: "confint(mod, \"education\")"
                  },
                  {
                    label: "c",
                    ask: "Contraste que la elasticidad educación-ingreso es igual a 2.",
                    answer: "Planteá <i>H<sub>0</sub>: β<sub>education</sub>=2</i> y calculá <i>t=(β̂<sub>education</sub>−2)/ee(β̂<sub>education</sub>)</i> con <i>n−k−1</i> grados de libertad. También podés usar <code>linearHypothesis(mod, \"education = 2\")</code>. Si rechazás, la evidencia no respalda que la elasticidad sea 2. Aclará que en log-lin el coeficiente es semielasticidad; la elasticidad exacta depende del nivel de ingreso.",
                    code: "library(car)\nlinearHypothesis(mod, \"education = 2\")"
                  },
                  {
                    label: "d",
                    ask: "Evalúe multicolinealidad con índice de condición y FIV. Concluya.",
                    answer: "Calculá VIF para todos los regresores y el índice de condición de la matriz de correlación. <i>age</i> y <i>age2</i> suelen tener FIV alto por construcción; eso no sesga, pero infla los ee. Si el FIV es muy alto, centrá la edad o interpretá el modelo como una parábola completa, no como efectos separados.",
                    code: "library(car)\nvif(mod)\nX <- model.matrix(mod)[, -1]\neigen(cor(X))$values"
                  },
                  {
                    label: "e",
                    ask: "¿Qué sucede si se estima el modelo sin youngkids? Calcule el BIC y concluya.",
                    answer: "Estimá el modelo restringido y compará <i>BIC=n ln(SCR/n)+(k+1)ln n</i>; menor BIC es mejor. El BIC penaliza más que el AIC la cantidad de parámetros. Si el BIC baja al quitar <i>youngkids</i>, la variable no aporta suficiente ajuste; si sube, conviene mantenerla. Concluí en términos de selección, no de causalidad.",
                    code: "mod_sin <- lm(log(income) ~ age + age2 + education + foreing + oldkids, data = male_labor)\nBIC(mod); BIC(mod_sin)"
                  },
                  {
                    label: "f",
                    ask: "Interprete el coeficiente de foreing y deje expresadas las esperanzas condicionales.",
                    answer: "<i>E(log income|foreing=1,X)−E(log income|foreing=0,X)=β<sub>foreing</sub></i>. En porcentaje aproximado, <i>100·β̂<sub>foreing</sub></i>; exacto, <i>100(e<sup>β̂</sup>−1)</i>. La esperanza condicional se escribe con el resto de las X fijas; no es una diferencia bruta de medias.",
                    code: "# Diferencia condicional: coef(mod)[\"foreing\"]\n# Cambio porcentual exacto: 100*(exp(coef(mod)[\"foreing\"]) - 1)"
                  },
                  {
                    label: "g",
                    ask: "Contraste que la educación tiene la mitad del efecto de oldkids sobre el ingreso.",
                    answer: "Planteá <i>H<sub>0</sub>: β<sub>education</sub>=0,5·β<sub>oldkids</sub></i>, es decir, <i>β<sub>education</sub>−0,5β<sub>oldkids</sub>=0</i>. Usá <code>linearHypothesis(mod, \"education - 0.5*oldkids = 0\")</code> y leé el F o el t; concluí según el p-valor.",
                    code: "library(car)\nlinearHypothesis(mod, \"education - 0.5*oldkids = 0\")"
                  },
                  {
                    label: "h",
                    ask: "Ingreso esperado para un trabajador suizo de 30 años, 18 años de educación y sin hijos. Intervalo de confianza para la predicción promedio en el modelo en niveles.",
                    answer: "Para el modelo en niveles, estimá <i>income</i> (no log) sobre las mismas variables y predecí con <i>age=3</i>, <i>age2=9</i>, <i>education=18</i>, <i>foreing=0</i>, <i>youngkids=0</i>, <i>oldkids=0</i>. El intervalo promedio es <i>ŷ<sub>0</sub>±t<sub>n−k−1,0.975</sub>√(σ̂<sup>2</sup>x<sub>0</sub>′(X′X)<sup>−1</sup>x<sub>0</sub>)</i>; usá <code>interval=\"confidence\"</code>. Si hubieras estimado en log, la predicción en niveles requiere volver a exponenciar y discutir el sesgo de Jensen.",
                    code: "mod_niveles <- lm(income ~ age + age2 + education + foreing + youngkids + oldkids, data = male_labor)\nnueva <- data.frame(age = 3, age2 = 9, education = 18, foreing = \"no\", youngkids = 0, oldkids = 0)\npredict(mod_niveles, nueva, interval = \"confidence\")"
                  }
                ],
                guide: [
                  "Revisá si income está en niveles o logaritmos antes de interpretar.",
                  "En log-lin, distinguí semielasticidad de elasticidad exacta.",
                  "Para BIC, usá la misma muestra y la misma variable dependiente en ambos modelos.",
                  "En la restricción lineal, reescribí H0 como combinación igualada a cero.",
                  "En predicción promedio, usá interval=\"confidence\"; en individual, interval=\"prediction\"."
                ],
                classes: [CL1, CL2A, CL3A, CL4A, CL4B],
                source: "Práctica 1P 2024; script de R de cátedra"
              }
            ]
          },
          {
            id: "1p-2024-t2",
            name: "Tema 2",
            theory: [
              {
                id: "1p24-t2-q1",
                num: "1",
                title: "Verdadero o falso: propiedades y residuos",
                tags: ["V/F", "Gauss-Markov"],
                statement: "<p>Responda justificando:</p><p><b>a.</b> «Las propiedades de los estimadores dependen de la distribución muestral de los errores».</p><p><b>b.</b> «Los residuos no pueden tener correlación positiva ni negativa con las variables explicativas».</p>",
                answer: "<p><b>a. Falso.</b> Las propiedades de insesgamiento y eficiencia dependen de los supuestos de Gauss-Markov; la distribución de los errores no es uno de ellos. La distribución sí importa para la forma exacta de la distribución muestral de <i>β̂</i> y, por lo tanto, para la inferencia en muestras chicas.</p><p><b>b. Verdadero.</b> Por las FOC de MCO, los residuos son ortogonales a la columna de unos y a cada regresor. La correlación muestral entre <i>X</i> y <i>û</i> es cero. Nuevamente: eso no impide que el error poblacional esté correlacionado con <i>X</i>; el residuo no es el error.</p>",
                guide: ["Separá propiedades del estimador de distribución del estimador.", "Escribí las FOC y mostrá ortogonalidad muestral.", "Aclará la diferencia entre error y residuo."],
                classes: [CL1, CL3A],
                source: "Solución orientativa 1P 2024"
              },
              {
                id: "1p24-t2-q2",
                num: "2",
                title: "Demostraciones: varianza simple e insesgamiento matricial",
                tags: ["Demostración", "Varianza"],
                statement: "<p><b>a.</b> ¿Cuál es la varianza de los estimadores de un modelo de regresión simple, luego de obtener la expresión del intercepto y de la pendiente por el método de los momentos?</p><p><b>b.</b> Partiendo de <i>β̂=(X′X)<sup>−1</sup>X′Y</i>, demuestre que los estimadores MCO son insesgados.</p>",
                answer: "<p><b>a.</b> Con <i>Var(u<sub>i</sub>|X)=σ<sup>2</sup></i> y observaciones independientes: <i>Var(β̂<sub>1</sub>|X)=σ<sup>2</sup>/Σ(X<sub>i</sub>−X̄)<sup>2</sup></i>; <i>Var(β̂<sub>0</sub>|X)=σ<sup>2</sup>[1/n+X̄<sup>2</sup>/Σ(X<sub>i</sub>−X̄)<sup>2</sup>]</i>; <i>Cov(β̂<sub>0</sub>,β̂<sub>1</sub>|X)=−σ<sup>2</sup>X̄/Σ(X<sub>i</sub>−X̄)<sup>2</sup></i>. La varianza de la pendiente baja cuando X varía más; la del intercepto empeora cuando la media de X está lejos de cero.</p><p><b>b.</b> <i>β̂=β+(X′X)<sup>−1</sup>X′u</i>. Tomando esperanza condicional en X: <i>E(β̂|X)=β+(X′X)<sup>−1</sup>X′E(u|X)</i>. Si <i>E(u|X)=0</i>, el segundo término es cero y <i>E(β̂|X)=β</i>. Por lo tanto, insesgado. La prueba no requiere normalidad; requiere media condicional nula y que <i>X′X</i> sea invertible.</p>",
                guide: ["Usá la expresión en desvíos para la pendiente.", "Aplicá Var(a+bY) y Cov para el intercepto.", "En la versión matricial, introducí u y usá E(u|X)=0."],
                classes: [CL1, CL2B],
                source: "Solución orientativa 1P 2024"
              },
              {
                id: "1p24-t2-q3",
                num: "3",
                title: "Taller de consultas y autoselección",
                tags: ["Endogeneidad", "Políticas"],
                statement: "<p>Analice conceptualmente la evaluación de un taller de consultas sabatino sobre las notas del parcial. Se espera un coeficiente positivo asociado a la concurrencia. Concluya.</p>",
                answer: "<p>La concurrencia es una decisión del estudiante y no una asignación aleatoria. Quienes asisten pueden tener más motivación, mejor base o más disponibilidad; esas variables quedan en el error y se correlacionan con la participación. El coeficiente MCO mezcla el efecto del taller con ese mecanismo de autoselección, por lo que no es consistente para el efecto causal. Para identificarlo se necesita aleatorización, un instrumento, panel con efectos fijos o un diseño cuasiexperimental. Sin eso, solo se puede hablar de asociación condicional.</p>",
                guide: ["Identificá tratamiento, resultado y asignación.", "Nombrá las variables omitidas y el canal de selección.", "Proponé un diseño causal y aclarar los límites."],
                classes: [CL5, CL9],
                source: "Solución orientativa 1P 2024"
              },
              {
                id: "1p24-t2-q4",
                num: "4",
                title: "Contrastes conjuntos basados en R²",
                tags: ["F", "R²"],
                statement: "<p>Sea un modelo con 3 variables explicativas.</p><p><b>a.</b> Explique la diferencia entre <i>H<sub>0</sub>: β<sub>1</sub>=β<sub>2</sub>=0</i> y <i>H<sub>0</sub>: β<sub>1</sub>=β<sub>2</sub>=β<sub>3</sub>=0</i>. Escriba el estadístico basado en <i>R<sup>2</sup></i> y explique por qué difieren las expresiones.</p><p><b>b.</b> ¿Cambia algo si los errores son normales o no?</p>",
                answer: "<p><b>a.</b> La primera impone dos restricciones (q=2); la segunda, tres (q=3), e incluye la hipótesis de que todos los slopes son cero. El estadístico general es <i>F=[(R<sup>2</sup><sub>NR</sub>−R<sup>2</sup><sub>R</sub>)/q]/[(1−R<sup>2</sup><sub>NR</sub>)/(n−k−1)]</i>, con <i>F<sub>q,n−k−1</sub></i>. En la segunda hipótesis, el modelo restringido es solo intercepto, por lo que <i>R<sup>2</sup><sub>R</sub>=0</i>; por eso la expresión se simplifica a <i>F=[R<sup>2</sup>/k]/[(1−R<sup>2</sup>)/(n−k−1)]</i>. La diferencia no es conceptual: es el mismo F con distinto modelo restringido.</p><p><b>b.</b> Los estadísticos no cambian; cambia su distribución. Con normalidad son exactos; sin normalidad, asintóticos para n grande.</p>",
                guide: ["Contá restricciones y identificá el modelo restringido.", "Escribí el F general con R².", "En el caso global, reemplazá R²_R por cero y q por k."],
                classes: [CL3B],
                source: "Solución orientativa 1P 2024"
              },
              {
                id: "1p24-t2-q5",
                num: "5",
                title: "Cobb-Douglas y cambio de escala",
                tags: ["Logaritmos", "Escala"],
                statement: "<p>Reescriba el modelo <i>Y<sub>i</sub>=A X<sub>1i</sub><sup>β<sub>1</sub></sup>X<sub>2i</sub><sup>β<sub>2</sub></sup>v<sub>i</sub></i> de modo que sea lineal en los parámetros e interprete uno de los coeficientes. Demuestre el efecto sobre los estimadores de dividir <i>Y<sub>i</sub></i> por una constante.</p>",
                answer: "<p>Aplicando logaritmos: <i>log Y<sub>i</sub>=α+β<sub>1</sub>log X<sub>1i</sub>+β<sub>2</sub>log X<sub>2i</sub>+u<sub>i</sub></i>, con <i>α=log A</i> y <i>u=log v</i>. <i>β<sub>1</sub></i> es la elasticidad de Y respecto de X1: un aumento de 1% en X1 cambia Y en aproximadamente β1%, manteniendo X2 constante. Si <i>β<sub>1</sub>+β<sub>2</sub>=1</i>, hay rendimientos constantes a escala.</p><p>Si se reemplaza <i>Y</i> por <i>Y/c</i>, el modelo en logaritmos pasa a <i>log Y−log c=α+β<sub>1</sub>log X<sub>1</sub>+β<sub>2</sub>log X<sub>2</sub>+u</i>. Todos los coeficientes y sus errores estándar se dividen por <i>c</i> si se estima en niveles; en logaritmos, el cambio de escala solo desplaza el intercepto en <i>−log c</i> y deja las pendientes, los t y el R² iguales. La interpretación económica de las elasticidades no cambia.</p>",
                guide: ["Aplicá logaritmos y definí α=log A.", "Interpretá β1 como elasticidad.", "Para escala, distinguí modelo en niveles de modelo en logs."],
                classes: [CL4A],
                source: "Solución orientativa 1P 2024"
              }
            ],
            practice: [
              {
                id: "1p24-t2-p1",
                num: "1",
                title: "male_labor.rda: modelo log-lin y predicción",
                dataset: "male_labor.rda",
                tags: ["R", "Log", "Elasticidad", "BIC"],
                statement: "<p>Use la base de trabajadores suizos de 1981 para estimar el logaritmo del ingreso en función de edad, edad al cuadrado, educación, condición de extranjero y cantidad de hijos menores y mayores.</p>",
                answer: "<p>El ejercicio es el espejo del Tema 1 con otra base y otra variable dependiente. La clave es no leer un coeficiente log-lin como si fuera una elasticidad exacta y distinguir los intervalos de predicción.</p>",
                incisos: [
                  { label: "a", ask: "Estime el modelo log-lin y deje modelo teórico y estimado.", answer: "Estimá <code>lm(log(income) ~ age + age2 + education + foreing + youngkids + oldkids)</code>. Escribí el modelo teórico con todas las variables y el estimado con los coeficientes obtenidos.", code: "mod <- lm(log(income) ~ age + age2 + education + foreing + youngkids + oldkids, data = male_labor)\nsummary(mod)" },
                  { label: "b", ask: "Interprete education y su intervalo de confianza.", answer: "Es una semielasticidad: <i>100·β̂<sub>education</sub>%</i> por año adicional. El intervalo se lee en puntos porcentuales; si excluye cero, el retorno es significativo.", code: "confint(mod, \"education\")" },
                  { label: "c", ask: "Contraste que la elasticidad educación-ingreso es 2.", answer: "<i>H<sub>0</sub>: β<sub>education</sub>=2</i>; usá <code>linearHypothesis(mod, \"education = 2\")</code>. Si rechazás, la evidencia no respalda ese valor.", code: "library(car)\nlinearHypothesis(mod, \"education = 2\")" },
                  { label: "d", ask: "Evalúe multicolinealidad con índice de condición y FIV.", answer: "Calculá VIF y el índice de condición. Edad y edad² suelen estar correlacionadas; no sesga, pero infla ee. Si es severo, centrá la edad.", code: "library(car)\nvif(mod)" },
                  { label: "e", ask: "Estime sin youngkids, calcule BIC y concluya.", answer: "Compará BIC del modelo completo y restringido; menor es mejor. El BIC penaliza más parámetros que el AIC.", code: "mod_sin <- lm(log(income) ~ age + age2 + education + foreing + oldkids, data = male_labor)\nBIC(mod); BIC(mod_sin)" },
                  { label: "f", ask: "Interprete foreing y escriba las esperanzas condicionales.", answer: "La diferencia condicional es <i>β<sub>foreing</sub></i> en log-points; en porcentaje aproximado, <i>100β</i>. Las esperanzas se escriben con el resto de X fijo.", code: "coef(mod)[\"foreing\"]" },
                  { label: "g", ask: "Contraste que education tiene la mitad del efecto de oldkids.", answer: "<i>H<sub>0</sub>: β<sub>education</sub>−0,5β<sub>oldkids</sub>=0</i>; usá <code>linearHypothesis</code>.", code: "library(car)\nlinearHypothesis(mod, \"education - 0.5*oldkids = 0\")" },
                  { label: "h", ask: "Ingreso esperado para un suizo de 30 años, 18 de educación y sin hijos; intervalo de predicción promedio en niveles.", answer: "Estimá el modelo en niveles y usá <code>predict(..., interval=\"confidence\")</code> con age=3, age2=9, education=18, foreing=0, hijos=0.", code: "mod_niveles <- lm(income ~ age + age2 + education + foreing + youngkids + oldkids, data = male_labor)\nnueva <- data.frame(age = 3, age2 = 9, education = 18, foreing = \"no\", youngkids = 0, oldkids = 0)\npredict(mod_niveles, nueva, interval = \"confidence\")" }
                ],
                guide: ["Distinguí log-lin de log-log.", "Para BIC, misma Y y misma muestra.", "Para predicción promedio, interval=\"confidence\"; individual, interval=\"prediction\"."],
                classes: [CL3A, CL4A, CL4B],
                source: "Práctica 1P 2024; script de R de cátedra"
              }
            ]
          }
        ]
      },
      {
        id: "1p-2025",
        title: "Primer parcial 2025",
        date: "2025",
        source: "Solución orientativa de teoría de la cátedra. No se incluye la práctica porque la copia disponible no contiene el enunciado completo.",
        note: "La teoría insiste en los supuestos, las restricciones de momentos y el álgebra matricial. Es una buena prueba de las demostraciones que suelen tomarse.",
        variants: [
          {
            id: "1p-2025-t1",
            name: "Teoría",
            theory: [
              {
                id: "1p25-q1",
                num: "1",
                title: "Supuestos sobre los errores del teorema de Gauss-Markov",
                tags: ["Gauss-Markov", "Supuestos"],
                statement: "<p>¿Qué supuestos se imponen a los errores para que se cumpla el teorema de Gauss-Markov? Exprese los supuestos y explique.</p>",
                answer: "<p>Los supuestos sobre los errores son: <b>(i) media condicional nula</b>, <i>E(u<sub>i</sub>|X)=0</i>: ninguna combinación de las X predice el error; <b>(ii) homocedasticidad</b>, <i>Var(u<sub>i</sub>|X)=σ<sup>2</sup></i>: la varianza del error no cambia con X; <b>(iii) observaciones independientes</b> o muestra aleatoria, que excluye autocorrelación entre errores de distintas unidades. A estos se suman la linealidad en los parámetros, la no colinealidad perfecta y, para la versión clásica, la normalidad. La media condicional nula garantiza insesgamiento; la homocedasticidad y la ausencia de autocorrelación, eficiencia.</p>",
                guide: ["Enumerá los supuestos sobre u, no sobre X.", "Separá insesgamiento de eficiencia.", "Aclará que normalidad no es Gauss-Markov."],
                classes: [CL1, CL2A],
                source: "Solución orientativa 1P 2025"
              },
              {
                id: "1p25-q2",
                num: "2",
                title: "Supuestos distribucionales del modelo lineal clásico",
                tags: ["MLC", "Normalidad"],
                statement: "<p>¿Qué supuestos se imponen a la distribución de los errores bajo el Modelo Lineal Clásico? Explique.</p>",
                answer: "<p>El MLC agrega a los supuestos de Gauss-Markov la normalidad de los errores: <i>u<sub>i</sub>|X ~ N(0,σ<sup>2</sup>)</i>. Con eso, <i>β̂|X</i> es normal y los estadísticos <i>t</i> y <i>F</i> tienen distribuciones exactas en muestras finitas. La normalidad no es necesaria para insesgamiento ni para consistencia; es un supuesto de inferencia exacta.</p>",
                guide: ["Partí de Gauss-Markov.", "Agregá normalidad y escribí la distribución condicional.", "Mencioná la consecuencia sobre t y F."],
                classes: [CL3A],
                source: "Solución orientativa 1P 2025"
              },
              {
                id: "1p25-q3",
                num: "3",
                title: "Restricciones de primer orden y estimador del intercepto",
                tags: ["MCO", "Derivación"],
                statement: "<p>Para un modelo de regresión simple:</p><p><b>a.</b> Escriba las restricciones de primer orden en términos poblacionales y sus versiones muestrales. Explique qué implica cada una.</p><p><b>b.</b> Suponga que X se expresa en desvíos, <i>X<sub>i</sub>−X̄</i>. Reemplace y obtenga el estimador del intercepto.</p><p><b>c.</b> Suponga que Y se expresa en desvíos, <i>Y<sub>i</sub>−Ȳ</i>. Reemplace y obtenga el estimador del intercepto.</p>",
                answer: "<p><b>a.</b> Poblacionales: <i>E(u)=0</i> y <i>E(Xu)=0</i>. Muestrales: <i>(1/n)Σû<sub>i</sub>=0</i> y <i>(1/n)ΣX<sub>i</sub>û<sub>i</sub>=0</i>. La primera implica que el residuo medio es cero y que la recta pasa por el punto de medias; la segunda, que el residuo es ortogonal a X (covarianza muestral nula). No implican <i>E(u|X)=0</i>: son condiciones de momentos más débiles.</p><p><b>b.</b> Con <i>Y<sub>i</sub>=β<sub>0</sub>+β<sub>1</sub>(X<sub>i</sub>−X̄)+u<sub>i</sub></i>, la FOC respecto de β0 es <i>(1/n)Σ[Y<sub>i</sub>−β̂<sub>0</sub>−β̂<sub>1</sub>(X<sub>i</sub>−X̄)]=0</i>. Como <i>Σ(X<sub>i</sub>−X̄)=0</i>, queda <i>β̂<sub>0</sub>=Ȳ</i>.</p><p><b>c.</b> Con <i>(Y<sub>i</sub>−Ȳ)=β<sub>0</sub>+β<sub>1</sub>X<sub>i</sub>+u<sub>i</sub></i>, la media de la variable dependiente es cero. La FOC da <i>β̂<sub>0</sub>=−β̂<sub>1</sub>X̄</i>. Es el mismo modelo reparametrizado; el intercepto cambia de significado.</p>",
                guide: ["Escribí FOC poblacionales y muestrales.", "En desvíos de X, usá que la suma de desvíos es cero.", "En desvíos de Y, la media de la dependiente es cero; despejá β0."],
                classes: [CL1],
                source: "Solución orientativa 1P 2025"
              },
              {
                id: "1p25-q4",
                num: "4",
                title: "Insesgamiento matricial y significado",
                tags: ["Insesgamiento", "Matrices"],
                statement: "<p>Demuestre que los estimadores MCO son insesgados utilizando notación matricial. Explique qué significa que un estimador sea insesgado.</p>",
                answer: "<p><i>β̂=(X′X)<sup>−1</sup>X′Y=β+(X′X)<sup>−1</sup>X′u</i>. Tomando esperanza condicional en X y usando <i>E(u|X)=0</i>: <i>E(β̂|X)=β</i>; por la ley de esperanzas iteradas, <i>E(β̂)=β</i>. Insesgado significa que la distribución muestral del estimador está centrada en el parámetro: si repitieras el muestreo muchas veces, el promedio de los estimadores tendería al valor poblacional. No significa que una estimación concreta sea igual a β ni que el estimador sea el más eficiente.</p>",
                guide: ["Sustituí Y=Xβ+u.", "Aplicá esperanza condicional y E(u|X)=0.", "Explicá insesgamiento como centro de la distribución muestral."],
                classes: [CL2B],
                source: "Solución orientativa 1P 2025"
              },
              {
                id: "1p25-q5",
                num: "5",
                title: "Matriz de varianzas-covarianzas con 3 regresores",
                tags: ["Varianza", "Matrices"],
                statement: "<p>Escriba la matriz de varianzas-covarianzas para un modelo con 3 variables explicativas, en forma matricial y con todos sus elementos. Explique qué representa la raíz cuadrada de los elementos de la diagonal principal.</p>",
                answer: "<p>Es una matriz de 4×4, porque hay intercepto más 3 slopes: <i>Var(β̂|X)=σ<sup>2</sup>(X′X)<sup>−1</sup></i>. En la diagonal principal están <i>Var(β̂<sub>0</sub>)</i>, <i>Var(β̂<sub>1</sub>)</i>, <i>Var(β̂<sub>2</sub>)</i> y <i>Var(β̂<sub>3</sub>)</i>; fuera de la diagonal, las covarianzas <i>Cov(β̂<sub>j</sub>,β̂<sub>k</sub>)</i>. La primera fila, por ejemplo, es <i>[Var(β̂<sub>0</sub>), Cov(β̂<sub>0</sub>,β̂<sub>1</sub>), Cov(β̂<sub>0</sub>,β̂<sub>2</sub>), Cov(β̂<sub>0</sub>,β̂<sub>3</sub>)]</i>. No son varianzas ni covarianzas de las X. La raíz cuadrada de cada elemento de la diagonal es el error estándar del estimador correspondiente, <i>ee(β̂<sub>j</sub>)</i>, que se usa para t, intervalos y contrastes.</p>",
                guide: ["Dimensioná: (k+1)×(k+1).", "Ubicá varianzas en la diagonal y covarianzas fuera.", "Relacioná la raíz cuadrada con el error estándar."],
                classes: [CL2B],
                source: "Solución orientativa 1P 2025"
              },
              {
                id: "1p25-q6",
                num: "6",
                title: "Errores normales y no normales",
                tags: ["Normalidad", "Asintótica"],
                statement: "<p>¿En qué difiere estimar un modelo con errores normales o no normales? Explique las consecuencias sobre las propiedades de los estimadores y sobre la inferencia. Cuando los errores no son normales, ¿por qué se requiere un mayor tamaño de muestra?</p>",
                answer: "<p>Las propiedades de MCO (insesgamiento, eficiencia bajo Gauss-Markov) no dependen de la normalidad. La diferencia está en la distribución muestral: con errores normales, <i>β̂</i> es normal y <i>t</i> y <i>F</i> tienen distribuciones exactas; sin normalidad, esas distribuciones son aproximadas. Para que la aproximación sea buena se necesita un tamaño de muestra grande, porque el teorema central del límite garantiza normalidad asintótica de <i>β̂</i>. Con muestras chicas y errores muy no normales, los valores p y los intervalos pueden ser inexactos.</p>",
                guide: ["Separá propiedades de MCO de distribución.", "Con normalidad: t y F exactos.", "Sin normalidad: TCL, normalidad asintótica y muestras grandes."],
                classes: [CL3A, CL3B],
                source: "Solución orientativa 1P 2025"
              },
              {
                id: "1p25-q7",
                num: "7",
                title: "Chow con dos continuas y una dummy de grupo",
                tags: ["Chow", "Dummies"],
                statement: "<p>Escriba un modelo con dos variables explicativas continuas y una variable ficticia que represente dos grupos. Construya el estadístico para contrastar que ambas poblaciones tienen la misma función de regresión. Deje expresadas la hipótesis nula y la distribución del estadístico.</p>",
                answer: "<p>Modelo completo: <i>Y<sub>i</sub>=β<sub>0</sub>+β<sub>1</sub>X<sub>1i</sub>+β<sub>2</sub>X<sub>2i</sub>+δ<sub>0</sub>D<sub>i</sub>+δ<sub>1</sub>X<sub>1i</sub>D<sub>i</sub>+δ<sub>2</sub>X<sub>2i</sub>D<sub>i</sub>+u<sub>i</sub></i>. La hipótesis de misma función de regresión es <i>H<sub>0</sub>: δ<sub>0</sub>=δ<sub>1</sub>=δ<sub>2</sub>=0</i>. Es un Chow con <i>p=3</i> restricciones: <i>F=[(SCR<sub>R</sub>−SCR<sub>NR</sub>)/3]/[SCR<sub>NR</sub>/(n−6)] ~ F<sub>3,n−6</sub></i>. Si se usan dos submuestras, <i>F=[(SCR<sub>R</sub>−(SCR<sub>1</sub>+SCR<sub>2</sub>))/p]/[(SCR<sub>1</sub>+SCR<sub>2</sub>)/(n−2p)]</i>, con <i>p=3</i>.</p>",
                guide: ["Escribí el modelo con interacciones de todos los regresores con D.", "H0: todos los términos de interacción y el cambio de intercepto son cero.", "Contá p=3 restricciones y grados de libertad."],
                classes: [CL5],
                source: "Solución orientativa 1P 2025"
              },
              {
                id: "1p25-q8",
                num: "8",
                title: "Verdadero o falso: los residuos no son variables aleatorias",
                tags: ["V/F", "Residuos"],
                statement: "<p>Responda si la siguiente afirmación es verdadera o falsa: «Los residuos no son variables aleatorias porque surgen como diferencia entre valores observados y estimados». Justifique.</p>",
                answer: "<p><b>Falso.</b> Los residuos son variables aleatorias porque dependen de la muestra: <i>û<sub>i</sub>=Y<sub>i</sub>−Ŷ<sub>i</sub></i>, y tanto <i>Y<sub>i</sub></i> como <i>Ŷ<sub>i</sub></i> son variables aleatorias. En una muestra concreta se observa una realización numérica, pero el residuo como objeto muestral es aleatorio. Lo que no es aleatorio es el valor realizado que queda en la hoja.</p>",
                guide: ["Definí residuo como función de Y y β̂.", "Recordá que Y y β̂ son aleatorios.", "Distinguí variable aleatoria de realización observada."],
                classes: [CL1],
                source: "Solución orientativa 1P 2025"
              }
            ],
            practice: []
          }
        ]
      },
      {
        id: "1p-2026",
        title: "Primer parcial 2026",
        date: "13/10/26",
        source: "Examen de cátedra y solución orientativa de teoría. La práctica se resuelve con el script de R de la cátedra.",
        note: "Dos temas con teoría de supuestos, álgebra matricial y contrastes; práctica con Nerlove y departamentos de Mar del Plata.",
        variants: [
          {
            id: "1p-2026-t1",
            name: "Tema 1",
            theory: [
              {
                id: "1p26-t1-q1",
                num: "1",
                title: "Varianza condicional constante y ELIO",
                tags: ["Heterocedasticidad", "ELIO"],
                statement: "<p>Explique qué significa que la varianza condicional de los errores sea constante. ¿Se requiere este supuesto para garantizar que los estimadores MCO sean ELIO?</p>",
                answer: "<p>Significa que <i>Var(u<sub>i</sub>|X)=σ<sup>2</sup></i> para todas las observaciones: la dispersión del error no depende de X ni del tiempo. Es el supuesto de homocedasticidad. Sí se requiere para la garantía clásica de ELIO: el teorema de Gauss-Markov necesita homocedasticidad y ausencia de autocorrelación para que MCO sea el mejor estimador lineal insesgado. Sin homocedasticidad, MCO sigue siendo insesgado y consistente bajo exogeneidad, pero deja de ser eficiente y los errores estándar usuales no son válidos; se corrige con errores robustos o MCG.</p>",
                guide: ["Definí homocedasticidad como varianza condicional constante.", "Ubicala en Gauss-Markov.", "Distinguí insesgamiento (no la requiere) de eficiencia (sí)."],
                classes: [CL1, CL6],
                source: "Solución orientativa 1P 2026"
              },
              {
                id: "1p26-t1-q2",
                num: "2",
                title: "FOC, β1 y varianza en el modelo simple",
                tags: ["MCO", "Varianza"],
                statement: "<p>Para un modelo de regresión simple:</p><p><b>a.</b> Escriba las restricciones de primer orden en términos poblacionales y sus versiones muestrales. Explique qué implica cada una.</p><p><b>b.</b> Dado <i>β̂<sub>0</sub>=Ȳ−β̂<sub>1</sub>X̄</i>, deduzca la expresión de <i>β̂<sub>1</sub></i> y su varianza.</p>",
                answer: "<p><b>a.</b> Poblacionales: <i>E(u)=0</i> y <i>E(Xu)=0</i>. Muestrales: <i>Σû<sub>i</sub>=0</i> y <i>ΣX<sub>i</sub>û<sub>i</sub>=0</i>. La primera implica residuo medio cero; la segunda, ortogonalidad entre X y el residuo. Son condiciones de momentos, no la independencia condicional completa.</p><p><b>b.</b> <i>β̂<sub>1</sub>=Σ(X<sub>i</sub>−X̄)(Y<sub>i</sub>−Ȳ)/Σ(X<sub>i</sub>−X̄)<sup>2</sup>=Σ(X<sub>i</sub>−X̄)Y<sub>i</sub>/Σ(X<sub>i</sub>−X̄)<sup>2</sup></i>. Sustituyendo el modelo, <i>β̂<sub>1</sub>=β<sub>1</sub>+Σ(X<sub>i</sub>−X̄)u<sub>i</sub>/Σ(X<sub>i</sub>−X̄)<sup>2</sup></i>. Bajo homocedasticidad y observaciones independientes, <i>Var(β̂<sub>1</sub>|X)=σ<sup>2</sup>/Σ(X<sub>i</sub>−X̄)<sup>2</sup></i>.</p>",
                guide: ["Escribí FOC y despejá β1.", "Sustituí Y por el modelo.", "Aplicá Var a la combinación lineal de u."],
                classes: [CL1],
                source: "Solución orientativa 1P 2026"
              },
              {
                id: "1p26-t1-q3",
                num: "3",
                title: "Var(β̂) matricial",
                tags: ["Matrices", "Varianza"],
                statement: "<p>Partiendo de <i>β̂=(X′X)<sup>−1</sup>X′Y</i>, deduzca <i>Var(β̂)</i>.</p>",
                answer: "<p><i>β̂=β+(X′X)<sup>−1</sup>X′u</i>. Entonces <i>Var(β̂|X)=(X′X)<sup>−1</sup>X′E(uu′|X)X(X′X)<sup>−1</sup></i>. Con <i>E(uu′|X)=σ<sup>2</sup>I</i>, se obtiene <i>Var(β̂|X)=σ<sup>2</sup>(X′X)<sup>−1</sup></i>. Si hay heterocedasticidad o autocorrelación, se reemplaza <i>σ<sup>2</sup>I</i> por <i>Ω</i>.</p>",
                guide: ["Sustituí Y=Xβ+u.", "Usá Var(Au)=A Var(u)A′.", "Simplificá con Ω=σ²I."],
                classes: [CL2B, CL6],
                source: "Solución orientativa 1P 2026"
              },
              {
                id: "1p26-t1-q4",
                num: "4",
                title: "Por qué la inferencia necesita más que dos momentos",
                tags: ["Inferencia", "Distribución"],
                statement: "<p>Explique por qué, para hacer inferencia, se necesita conocer más que los dos primeros momentos de la distribución muestral de los estimadores MCO.</p>",
                answer: "<p>La esperanza y la varianza describen el centro y la dispersión, pero no permiten calcular probabilidades, valores críticos ni valores p. Para construir un intervalo o un contraste hace falta la forma completa de la distribución muestral. Con errores normales, <i>β̂</i> es normal y <i>t</i> y <i>F</i> tienen distribuciones exactas; sin normalidad, se invoca el teorema central del límite para obtener una normalidad asintótica, lo que exige muestras grandes. Los dos primeros momentos alcanzan para insesgamiento y eficiencia, no para inferencia exacta.</p>",
                guide: ["Diferenciá momentos de distribución completa.", "Relacioná normalidad con t y F exactos.", "Mencioná TCL y muestra grande."],
                classes: [CL3A, CL3B],
                source: "Solución orientativa 1P 2026"
              },
              {
                id: "1p26-t1-q5",
                num: "5",
                title: "Modelo restringido y F basado en R²",
                tags: ["F", "R²", "Restricciones"],
                statement: "<p>Escriba un modelo teórico con 4 variables explicativas y un modelo restringido que solo tenga a <i>X<sub>1</sub></i> y <i>X<sub>3</sub></i>. Exprese la hipótesis nula, el estadístico basado en <i>R<sup>2</sup></i> y su distribución.</p>",
                answer: "<p>Modelo no restringido: <i>Y=β<sub>0</sub>+β<sub>1</sub>X<sub>1</sub>+β<sub>2</sub>X<sub>2</sub>+β<sub>3</sub>X<sub>3</sub>+β<sub>4</sub>X<sub>4</sub>+u</i>. Restringido: <i>Y=β<sub>0</sub>+β<sub>1</sub>X<sub>1</sub>+β<sub>3</sub>X<sub>3</sub>+u</i>. <i>H<sub>0</sub>: β<sub>2</sub>=β<sub>4</sub>=0</i> (q=2). <i>F=[(R<sup>2</sup><sub>NR</sub>−R<sup>2</sup><sub>R</sub>)/2]/[(1−R<sup>2</sup><sub>NR</sub>)/(n−5)] ~ F<sub>2,n−5</sub></i>. Si se rechaza, al menos una de las dos variables aporta información conjunta.</p>",
                guide: ["Identificá el modelo restringido y q.", "Escribí el F con R².", "Grados de libertad: q y n−k−1."],
                classes: [CL3B],
                source: "Solución orientativa 1P 2026"
              },
              {
                id: "1p26-t1-q6",
                num: "6",
                title: "Interpretar la fórmula de Frisch-Waugh",
                tags: ["Frisch-Waugh", "β1"],
                statement: "<p>Explique la siguiente expresión: <i>β̂<sub>1</sub>=Σ r̂<sub>i1</sub>Y<sub>i</sub>/Σ r̂<sub>i1</sub><sup>2</sup></i>.</p>",
                answer: "<p><i>r̂<sub>i1</sub></i> son los residuos de regresar <i>X<sub>1</sub></i> sobre el resto de los regresores (incluido el intercepto). Es la parte de <i>X<sub>1</sub></i> que no se explica por las demás X. La fórmula dice que <i>β̂<sub>1</sub></i> se obtiene con una regresión simple de <i>Y</i> sobre esa variación purificada. Es el teorema de Frisch-Waugh: el coeficiente múltiple aísla la variación de X1 ortogonal a los otros regresores. Si X1 está muy correlacionada con ellos, queda poca variación limpia, el denominador es chico y el error estándar crece: eso es multicolinealidad.</p>",
                guide: ["Definí r̂<sub>i1</sub> como residuo auxiliar.", "Interpretá el numerador como covariación con la parte limpia.", "Relacioná el denominador chico con multicolinealidad."],
                classes: [CL2A, CL2B],
                source: "Solución orientativa 1P 2026"
              },
              {
                id: "1p26-t1-q7",
                num: "7",
                title: "Verdadero o falso: el modelo estimado es aleatorio",
                tags: ["V/F", "Estimador"],
                statement: "<p>«El modelo estimado es una combinación lineal de variables aleatorias debido a la inclusión de un término de error en el modelo teórico». ¿Verdadera o falsa? Justifique.</p>",
                answer: "<p><b>Verdadera.</b> El modelo teórico incluye <i>u</i>, que es una variable aleatoria; por lo tanto <i>Y</i> es aleatoria. El estimador <i>β̂</i> es una función lineal de <i>Y</i> y también es aleatorio. El modelo estimado, <i>Ŷ=Xβ̂</i>, es una combinación lineal de variables aleatorias: cambia si cambia la muestra. Lo que se observa en una muestra es una realización concreta, pero el objeto estimado es aleatorio.</p>",
                guide: ["Recordá que u y Y son aleatorios.", "β̂ es lineal en Y.", "Distinguí realización de variable aleatoria."],
                classes: [CL1],
                source: "Solución orientativa 1P 2026"
              }
            ],
            practice: [
              {
                id: "1p26-t1-p1",
                num: "8",
                title: "nerlove_1963.rda: función de costos",
                dataset: "nerlove_1963.rda",
                tags: ["R", "Cobb-Douglas", "Restricciones", "RESET"],
                statement: "<p>Se analiza la función de costos de empresas de energía eléctrica: <i>C=f(Q,P<sub>L</sub>,P<sub>F</sub>)</i>, con costo total (<i>cost</i>), productividad (<i>output</i>), costo del trabajo (<i>Plabor</i>) y costo del combustible (<i>Pfuel</i>).</p>",
                answer: "<p>El ejercicio combina forma funcional log-log, interpretación de elasticidades, contrastes lineales y una prueba de especificación. Es un clásico de Nerlove: la función de costos se estima en logaritmos y se contrastan rendimientos a escala.</p>",
                incisos: [
                  { label: "a", ask: "Escriba el modelo teórico y el estimado. Interprete el coeficiente de output.", answer: "<i>log(cost)=β<sub>0</sub>+β<sub>1</sub>log(output)+β<sub>2</sub>log(Plabor)+β<sub>3</sub>log(Pfuel)+u</i>. <i>β<sub>1</sub></i> es la elasticidad costo-producto: un aumento de 1% en output cambia el costo en aproximadamente β1%. En la solución de cátedra, el coeficiente ronda 0,72; verificá la salida de tu corrida.", code: "mod <- lm(log(cost) ~ log(output) + log(Plabor) + log(Pfuel), data = nerlove_1963)\nsummary(mod)" },
                  { label: "b", ask: "¿La elasticidad Pfuel-cost es unitaria? Justifique.", answer: "Planteá <i>H<sub>0</sub>: β<sub>3</sub>=1</i> y usá <code>linearHypothesis(mod, \"log(Pfuel) = 1\")</code>. Si el p-valor es menor que el nivel, rechazás la elasticidad unitaria.", code: "library(car)\nlinearHypothesis(mod, \"log(Pfuel) = 1\")" },
                  { label: "c", ask: "Contraste rendimientos constantes a escala (β1+β2+β3=1) y concluya.", answer: "<i>H<sub>0</sub>: β<sub>1</sub>+β<sub>2</sub>+β<sub>3</sub>=1</i>. Usá <code>linearHypothesis(mod, \"log(output) + log(Plabor) + log(Pfuel) = 1\")</code>. También podés reparametrizar restando log(output) a los precios para que el coeficiente de output sea directamente la desviación respecto de 1. Si no rechazás, no hay evidencia de rendimientos distintos de constantes.", code: "library(car)\nlinearHypothesis(mod, \"log(output) + log(Plabor) + log(Pfuel) = 1\")\n# Reparametrización:\nnerlove_1963$aux1 <- log(nerlove_1963$Plabor) - log(nerlove_1963$output)\nnerlove_1963$aux2 <- log(nerlove_1963$Pfuel) - log(nerlove_1963$output)\nmod_aux <- lm(log(cost) ~ log(output) + aux1 + aux2, data = nerlove_1963)\nsummary(mod_aux)" },
                  { label: "d", ask: "¿Cuál es el factor más importante para los costos? Estime el modelo correspondiente y concluya.", answer: "Compará coeficientes estandarizados (betas) o estimá el modelo con variables estandarizadas. El factor con mayor valor absoluto de beta es el que más pesa en desvíos estándar. No compares directamente coeficientes log-log si las variables tienen distinta variabilidad; las elasticidades ya son comparables en porcentajes, pero los betas añaden la variabilidad muestral.", code: "library(lm.beta)\nlm.beta(mod)\n# o estandarizar con scale()" },
                  { label: "e", ask: "Realice una prueba de especificación. ¿Qué variable relevante puede estar en el error?", answer: "Usá RESET: <code>resettest(mod)</code>, que agrega potencias de los valores ajustados y contrasta su significancia conjunta. Si rechazás, hay no linealidad u omisión. En costos de electricidad puede faltar el tamaño de la red, la tecnología, la carga o la regulación. La prueba no identifica cuál es la variable omitida; solo detecta que el modelo no agota la estructura.", code: "library(lmtest)\nresettest(mod)" }
                ],
                guide: ["Aplicá logaritmos a la Cobb-Douglas.", "Interpretá cada coeficiente como elasticidad.", "Para restricciones lineales, usá linearHypothesis o reparametrizá.", "RESET detecta mal especificación, no prueba causalidad."],
                classes: [CL3A, CL3B, CL4A, CL4B],
                source: "Práctica 1P 2026; script de R de cátedra"
              },
              {
                id: "1p26-t1-p2",
                num: "9",
                title: "dptos_mdp.rda: precio de departamentos",
                dataset: "dptos_mdp.rda",
                tags: ["R", "Dummies", "Predicción", "R²"],
                statement: "<p>Base de 671 departamentos usados de Mar del Plata en 2025. Se explica el precio en miles de dólares (<i>precio</i>) por metros cuadrados (<i>mt2</i>), habitaciones, balcón, ubicación (Centro es la base) y expensas.</p>",
                answer: "<p>El ejercicio pide leer el R², interpretar una dummy de ubicación y construir una predicción promedio con su intervalo. Es una aplicación directa de dummies y predicción.</p>",
                incisos: [
                  { label: "a", ask: "Interprete el coeficiente de determinación.", answer: "El R² indica qué proporción de la variabilidad muestral del precio explican linealmente las variables incluidas. Si es 0,78, el 78% de la variación del precio se asocia al modelo; el 22% queda en residuos. No implica causalidad ni que el modelo esté bien especificado.", code: "mod <- lm(precio ~ mt2 + habitaciones + balcon + factor(ubicacion) + expensas, data = dptos_mdp)\nsummary(mod)$r.squared" },
                  { label: "b", ask: "Diferencial de precio por estar en Divino Rostro. Deje las esperanzas condicionales.", answer: "Con Centro como base, el coeficiente de la dummy de Divino Rostro mide <i>E(precio|Divino Rostro,X)−E(precio|Centro,X)</i>, manteniendo constantes mt2, habitaciones, balcón y expensas. Es la diferencia condicional, no la diferencia bruta de medias.", code: "coef(mod)[\"factor(ubicacion)Divino Rostro\"]" },
                  { label: "c", ask: "Precio promedio esperado para 64 m², Las avenidas, balcón, 2 habitaciones, 50 mil de expensas. Intervalo de confianza promedio.", answer: "Construí <code>newdata</code> con esos valores y usá <code>predict(mod, nueva, interval=\"confidence\")</code>. El intervalo promedio usa la varianza del ajuste, no la varianza del error individual. Si el modelo está en niveles, la unidad es miles de dólares.", code: "nueva <- data.frame(mt2 = 64, habitaciones = 2, balcon = \"si\", ubicacion = \"Las avenidas\", expensas = 50)\npredict(mod, nueva, interval = \"confidence\")" }
                ],
                guide: ["Revisá la categoría base de ubicación.", "Interpretá dummies como diferencias condicionales.", "Distinguí interval=\"confidence\" de interval=\"prediction\"."],
                classes: [CL3A, CL4B, CL5],
                source: "Práctica 1P 2026; script de R de cátedra"
              }
            ]
          },
          {
            id: "1p-2026-t2",
            name: "Tema 2",
            theory: [
              {
                id: "1p26-t2-q1",
                num: "1",
                title: "Más que dos momentos para inferir",
                tags: ["Inferencia", "Normalidad"],
                statement: "<p>Explique por qué, para hacer inferencia, se necesita conocer más que los dos primeros momentos de la distribución muestral de los estimadores MCO.</p>",
                answer: "<p>Porque los dos primeros momentos no determinan la forma de la distribución. Para calcular un valor p o un intervalo se necesita la distribución completa. Con normalidad de los errores, <i>β̂</i> es normal y <i>t</i> y <i>F</i> son exactos; sin normalidad, se usa la normalidad asintótica que da el TCL para n grande. Insuficiencia de momentos no impide insesgamiento; impide inferencia exacta.</p>",
                guide: ["Distinguí momentos de distribución.", "Relacioná normalidad con t/F exactos.", "Mencioná asintótica."],
                classes: [CL3A, CL3B],
                source: "Solución orientativa 1P 2026"
              },
              {
                id: "1p26-t2-q2",
                num: "2",
                title: "FOC, β0 y su varianza",
                tags: ["MCO", "Varianza"],
                statement: "<p>Para un modelo de regresión simple:</p><p><b>a.</b> Escriba las restricciones de primer orden poblacionales y muestrales. Explique qué implica cada una.</p><p><b>b.</b> Deduzca la expresión de <i>β̂<sub>0</sub></i> y su varianza.</p>",
                answer: "<p><b>a.</b> <i>E(u)=0</i> y <i>E(Xu)=0</i>; muestrales <i>Σû=0</i> y <i>ΣXû=0</i>. La primera implica residuo medio cero; la segunda, ortogonalidad con X.</p><p><b>b.</b> <i>β̂<sub>0</sub>=Ȳ−β̂<sub>1</sub>X̄</i>. Su varianza es <i>Var(β̂<sub>0</sub>|X)=σ<sup>2</sup>[1/n+X̄<sup>2</sup>/Σ(X<sub>i</sub>−X̄)<sup>2</sup>]</i>. Aumenta con la dispersión de X alrededor de cero y disminuye con n y con la variación de X. La covarianza con la pendiente es <i>−σ<sup>2</sup>X̄/Σ(X<sub>i</sub>−X̄)<sup>2</sup></i>.</p>",
                guide: ["Despejá β0 de la recta de medias.", "Aplicá Var(a+bβ̂1).", "Interpretá los dos términos de la varianza."],
                classes: [CL1],
                source: "Solución orientativa 1P 2026"
              },
              {
                id: "1p26-t2-q3",
                num: "3",
                title: "Insesgamiento matricial",
                tags: ["Insesgamiento", "Matrices"],
                statement: "<p>Partiendo de <i>β̂=(X′X)<sup>−1</sup>X′Y</i>, demuestre que los estimadores MCO son insesgados.</p>",
                answer: "<p><i>β̂=β+(X′X)<sup>−1</sup>X′u</i>. Si <i>E(u|X)=0</i>, entonces <i>E(β̂|X)=β</i> y, por esperanzas iteradas, <i>E(β̂)=β</i>. La clave es que <i>(X′X)<sup>−1</sup>X′</i> es una matriz de constantes condicional en X y que la esperanza condicional del error es cero.</p>",
                guide: ["Sustituí Y.", "Sacá la matriz fuera de la esperanza condicional.", "Aplicá E(u|X)=0."],
                classes: [CL2B],
                source: "Solución orientativa 1P 2026"
              },
              {
                id: "1p26-t2-q4",
                num: "4",
                title: "Límite de probabilidad",
                tags: ["Consistencia", "plim"],
                statement: "<p>Explique qué representa el límite de probabilidad de un estimador.</p>",
                answer: "<p>Es el valor al que converge el estimador cuando el tamaño de muestra tiende a infinito, en el sentido de que la probabilidad de alejarse de ese valor tiende a cero. Si <i>plim β̂=β</i>, el estimador es consistente; si converge a otro valor, tiene sesgo asintótico. No es lo mismo que la esperanza: un estimador puede ser sesgado en muestras finitas y consistente. En MCO, la consistencia requiere <i>plim(X′u/n)=0</i> y que <i>plim(X′X/n)</i> sea finita e invertible.</p>",
                guide: ["Definí convergencia en probabilidad.", "Relacioná con consistencia.", "Distinguí plim de esperanza."],
                classes: [CL3B],
                source: "Solución orientativa 1P 2026"
              },
              {
                id: "1p26-t2-q5",
                num: "5",
                title: "Modelo restringido y F basado en SCR",
                tags: ["F", "SCR"],
                statement: "<p>Escriba un modelo con 4 variables explicativas y un modelo restringido que solo tenga a <i>X<sub>2</sub></i> y <i>X<sub>4</sub></i>. Exprese la hipótesis nula, el estadístico basado en SCR y su distribución.</p>",
                answer: "<p>No restringido: <i>Y=β<sub>0</sub>+β<sub>1</sub>X<sub>1</sub>+β<sub>2</sub>X<sub>2</sub>+β<sub>3</sub>X<sub>3</sub>+β<sub>4</sub>X<sub>4</sub>+u</i>. Restringido: <i>Y=β<sub>0</sub>+β<sub>2</sub>X<sub>2</sub>+β<sub>4</sub>X<sub>4</sub>+u</i>. <i>H<sub>0</sub>: β<sub>1</sub>=β<sub>3</sub>=0</i> (q=2). <i>F=[(SCR<sub>R</sub>−SCR<sub>NR</sub>)/2]/[SCR<sub>NR</sub>/(n−5)] ~ F<sub>2,n−5</sub></i>.</p>",
                guide: ["Identificá las variables excluidas.", "Escribí F con SCR.", "Grados de libertad q y n−k−1."],
                classes: [CL3B],
                source: "Solución orientativa 1P 2026"
              },
              {
                id: "1p26-t2-q6",
                num: "6",
                title: "Frisch-Waugh",
                tags: ["Frisch-Waugh"],
                statement: "<p>Explique la expresión <i>β̂<sub>1</sub>=Σ r̂<sub>i1</sub>Y<sub>i</sub>/Σ r̂<sub>i1</sub><sup>2</sup></i>.</p>",
                answer: "<p><i>r̂<sub>i1</sub></i> es el residuo de regresar X1 sobre las demás X. La fórmula muestra que β̂1 usa solo la parte de X1 no explicada por el resto: es una regresión simple de Y sobre la variación purificada de X1. Es el teorema de Frisch-Waugh. Si X1 comparte mucha variación con otros regresores, el denominador se reduce y el estimador se vuelve impreciso.</p>",
                guide: ["Definí el residuo auxiliar.", "Interpretá la fórmula como regresión simple en variación limpia.", "Relacioná con multicolinealidad."],
                classes: [CL2A, CL2B],
                source: "Solución orientativa 1P 2026"
              },
              {
                id: "1p26-t2-q7",
                num: "7",
                title: "Verdadero o falso: el error es un parámetro",
                tags: ["V/F", "Error"],
                statement: "<p>«El término de error es un parámetro poblacional que se estima mediante los residuos, lo que hace que el modelo estimado sea probabilístico». ¿Verdadera o falsa? Justifique.</p>",
                answer: "<p><b>Falsa.</b> El error <i>u</i> no es un parámetro: es una variable aleatoria no observada. Los parámetros son <i>β<sub>0</sub></i>, <i>β<sub>1</sub></i> y <i>σ<sup>2</sup></i>. El residuo <i>û</i> es una realización muestral que aproxima al error, no un estimador del error individual. El modelo es probabilístico porque incluye <i>u</i> y porque <i>Y</i> y <i>β̂</i> son aleatorios, no porque el error sea un parámetro estimado.</p>",
                guide: ["Distinguí parámetro, error y residuo.", "Recordá que u es variable aleatoria.", "Explicá por qué el modelo es probabilístico."],
                classes: [CL1],
                source: "Solución orientativa 1P 2026"
              }
            ],
            practice: [
              {
                id: "1p26-t2-p1",
                num: "8",
                title: "nerlove_1963.rda: costos y elasticidad del combustible",
                dataset: "nerlove_1963.rda",
                tags: ["R", "Cobb-Douglas", "Restricciones", "RESET"],
                statement: "<p>Misma base Nerlove que el Tema 1, con foco en la elasticidad del combustible y en los rendimientos a escala.</p>",
                answer: "<p>El procedimiento es idéntico; cambia el coeficiente que se interpreta y el contraste de elasticidad unitaria. Practicá la lectura de la salida y la reparametrización.</p>",
                incisos: [
                  { label: "a", ask: "Modelo teórico y estimado. Interprete Pfuel.", answer: "<i>log(cost)=β<sub>0</sub>+β<sub>1</sub>log(output)+β<sub>2</sub>log(Plabor)+β<sub>3</sub>log(Pfuel)+u</i>. <i>β<sub>3</sub></i> es la elasticidad costo-precio del combustible; en la solución de cátedra ronda 0,41. Verificá tu salida.", code: "mod <- lm(log(cost) ~ log(output) + log(Plabor) + log(Pfuel), data = nerlove_1963)\nsummary(mod)" },
                  { label: "b", ask: "¿La elasticidad output-cost es unitaria?", answer: "<i>H<sub>0</sub>: β<sub>1</sub>=1</i>; usá <code>linearHypothesis(mod, \"log(output) = 1\")</code>.", code: "library(car)\nlinearHypothesis(mod, \"log(output) = 1\")" },
                  { label: "c", ask: "Contraste rendimientos constantes a escala.", answer: "<i>H<sub>0</sub>: β<sub>1</sub>+β<sub>2</sub>+β<sub>3</sub>=1</i>; usá <code>linearHypothesis</code> o reparametrizá.", code: "library(car)\nlinearHypothesis(mod, \"log(output) + log(Plabor) + log(Pfuel) = 1\")" },
                  { label: "d", ask: "¿Cuál es el factor más importante?", answer: "Compará betas estandarizados; el mayor valor absoluto indica mayor importancia en desvíos estándar.", code: "library(lm.beta)\nlm.beta(mod)" },
                  { label: "e", ask: "Prueba de especificación y variable omitida.", answer: "RESET; si rechaza, puede faltar tecnología, tamaño de red, carga o regulación. La prueba no identifica la variable.", code: "library(lmtest)\nresettest(mod)" }
                ],
                guide: ["Leé elasticidades, no unidades.", "Contrastá con linearHypothesis.", "RESET no reemplaza el argumento teórico."],
                classes: [CL3A, CL3B, CL4A, CL4B],
                source: "Práctica 1P 2026; script de R de cátedra"
              },
              {
                id: "1p26-t2-p2",
                num: "9",
                title: "dptos_mdp.rda: San Carlos y predicción individual",
                dataset: "dptos_mdp.rda",
                tags: ["R", "Dummies", "Predicción"],
                statement: "<p>Misma base de departamentos, con foco en el barrio San Carlos y en una predicción individual.</p>",
                answer: "<p>La diferencia con el Tema 1 es la categoría de ubicación y el tipo de intervalo. La predicción individual es más ancha porque incorpora la varianza del error.</p>",
                incisos: [
                  { label: "a", ask: "Interprete el R².", answer: "Proporción de la variabilidad del precio explicada por el modelo; no es causalidad.", code: "mod <- lm(precio ~ mt2 + banos + balcon + factor(ubicacion) + expensas, data = dptos_mdp)\nsummary(mod)$r.squared" },
                  { label: "b", ask: "Diferencial por estar en Las avenidas.", answer: "Coeficiente de la dummy de Las avenidas vs Centro, condicional en el resto. Escribí las esperanzas condicionales.", code: "coef(mod)[\"factor(ubicacion)Las avenidas\"]" },
                  { label: "c", ask: "Precio esperado para 70 m², San Carlos, sin balcón, 1 baño, 60 mil de expensas. Intervalo de predicción individual.", answer: "Usá <code>predict(..., interval=\"prediction\")</code>. Es más ancho que el intervalo promedio porque suma σ̂².", code: "nueva <- data.frame(mt2 = 70, banos = 1, balcon = \"no\", ubicacion = \"San Carlos\", expensas = 60)\npredict(mod, nueva, interval = \"prediction\")" }
                ],
                guide: ["Identificá la base de la dummy.", "Escribí E(precio|...) para el barrio y para Centro.", "Para predicción individual, interval=\"prediction\"."],
                classes: [CL3A, CL4B, CL5],
                source: "Práctica 1P 2026; script de R de cátedra"
              }
            ]
          }
        ]
      }
    ]
  });
})();
