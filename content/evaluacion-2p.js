(() => {
  const C = (href, label) => ({ href, label });
  const CL1 = C("#clase-01", "Clase 1 · Regresión simple");
  const CL2B = C("#clase-02b", "Clase 2B · Álgebra matricial");
  const CL3A = C("#clase-03a", "Clase 3A · Inferencia");
  const CL3B = C("#clase-03b", "Clase 3B · Restricciones y F");
  const CL4A = C("#clase-04a", "Clase 4A · Formas funcionales");
  const CL5 = C("#clase-05", "Clase 5 · Dummies y Chow");
  const CL6 = C("#clase-06", "Clase 6 · Heterocedasticidad");
  const CL7 = C("#clase-07", "Clase 7 · Series de tiempo");
  const CL8 = C("#clase-08", "Clase 8 · Autocorrelación");
  const CL9 = C("#clase-09", "Clase 9 · Endogeneidad y VI");
  const CL10 = C("#clase-10", "Clase 10 · MC2E");

  window.EVALUACION.sections.push({
    id: "segundo-parcial",
    label: "Segundo parcial",
    short: "2P",
    title: "Segundo parcial",
    scope: "Clases 6 a 10",
    lead: "Heterocedasticidad, series de tiempo, autocorrelación, endogeneidad, variables instrumentales y MC2E. La práctica siempre pide diagnóstico, corrección e interpretación.",
    intro: "El segundo parcial tiene una lógica de diagnóstico: primero se detecta el problema (heterocedasticidad, autocorrelación, endogeneidad), después se elige el método y al final se compara con MCO. Las preguntas de teoría suelen pedir la estructura de Ω, la transformación que corrige y las propiedades del estimador resultante.",
    checklist: [
      "Identificá el problema antes de elegir el método: hetero, autocorrelación, endogeneidad o instrumento débil.",
      "Escribí Ω y la transformación; no alcanza con nombrar «errores robustos».",
      "En series, graficá residuos en el tiempo y el lag plot antes del contraste formal.",
      "En VI, justificá relevancia y exogeneidad por separado; la exclusión no se testea con el mismo dato.",
      "En MC2E, reportá primera etapa, F de instrumentos y contraste de endogeneidad."
    ],
    map: [
      { n: "06", title: "Heterocedasticidad", text: "Consecuencias, errores robustos, Breusch-Pagan, White, MCP y MCGF.", href: "#clase-06" },
      { n: "07", title: "Series de tiempo", text: "Estacionariedad, exogeneidad estricta, tendencia, estacionalidad, Chow y rezagos.", href: "#clase-07" },
      { n: "08", title: "Autocorrelación", text: "AR(1), Durbin-Watson, Breusch-Godfrey, HAC, Cochrane-Orcutt y Prais-Winsten.", href: "#clase-08" },
      { n: "09", title: "Endogeneidad y VI", text: "Omitted variables, proxy, errores de medida, instrumentos y debilidad.", href: "#clase-09" },
      { n: "10", title: "MC2E", text: "Ecuación estructural, forma reducida, Hausman, Sargan y sobreidentificación.", href: "#clase-10" }
    ],
    exams: [
      {
        id: "2p-2024",
        title: "Segundo parcial 2024",
        date: "03/12/24",
        source: "Examen de cátedra. Solución orientativa de teoría y script de R de la cátedra para la práctica.",
        note: "Dos temas. El Tema 1 usa la curva de Phillips; el Tema 2, consumo, PBI e interés. Ambos comparten casas_windsor y laboral1982.",
        variants: [
          {
            id: "2p-2024-t1",
            name: "Tema 1",
            theory: [
              {
                id: "2p24-t1-q1",
                num: "1",
                title: "Verdadero o falso: errores robustos y series de tiempo",
                tags: ["V/F", "Heterocedasticidad", "Series"],
                statement: "<p>Justifique:</p><p><b>a.</b> «La estimación MCO con errores robustos permite hacer inferencia, pero los estimadores dejan de ser eficientes».</p><p><b>b.</b> «Las observaciones de series de tiempo se consideran datos poblacionales».</p>",
                answer: "<p><b>a. Verdadero.</b> Los errores robustos corrigen los errores estándar cuando hay heterocedasticidad o autocorrelación, de modo que t, intervalos y contrastes vuelven a ser válidos asintóticamente. Pero no cambian el estimador puntual: MCO sigue siendo insesgado y consistente bajo exogeneidad, aunque no es eficiente frente a MCG/MCGF. La eficiencia exigiría modelar la estructura de la varianza y estimar por GLS.</p><p><b>b. Falso.</b> Las observaciones de series de tiempo son variables aleatorias: son una realización de un proceso estocástico. La población es el conjunto de trayectorias posibles, no las unidades observadas. La aleatoriedad viene de los shocks del proceso, no de un muestreo de individuos.</p>",
                guide: ["Separá inferencia válida de eficiencia.", "Recordá que errores robustos no cambian β̂.", "Para series, distinguí realización, proceso y población."],
                classes: [CL6, CL7],
                source: "Solución orientativa 2P 2024"
              },
              {
                id: "2p24-t1-q2",
                num: "2",
                title: "Eliminación de tendencia por dos métodos",
                tags: ["Tendencia", "Series"],
                statement: "<p>Suponiendo un modelo con 2 variables explicativas, escriba las ecuaciones de eliminación de la tendencia por los dos métodos estudiados. En ambos casos, escriba la hipótesis a contrastar y la distribución del estadístico.</p>",
                answer: "<p><b>Método 1: incluir la tendencia.</b> <i>Y<sub>t</sub>=β<sub>0</sub>+β<sub>1</sub>X<sub>1t</sub>+β<sub>2</sub>X<sub>2t</sub>+β<sub>3</sub>t+u<sub>t</sub></i>. Se contrasta <i>H<sub>0</sub>: β<sub>3</sub>=0</i> con <i>t=β̂<sub>3</sub>/ee(β̂<sub>3</sub>) ~ t<sub>n−k−1</sub></i>. También puede contrastarse la tendencia conjunta con otras variables.</p><p><b>Método 2: extraer la tendencia.</b> Se regresan <i>Y</i>, <i>X<sub>1</sub></i> y <i>X<sub>2</sub></i> sobre constante y <i>t</i>, y se usan los residuos <i>Y*</i>, <i>X<sub>1</sub>*</i>, <i>X<sub>2</sub>*</i>: <i>Y*<sub>t</sub>=β<sub>1</sub>X<sub>1t</sub>*+β<sub>2</sub>X<sub>2t</sub>*+e<sub>t</sub></i>. Por Frisch-Waugh, el β̂<sub>1</sub> y β̂<sub>2</sub> son los mismos que en el método 1; cambian el R² y la interpretación. La hipótesis de ausencia de tendencia se contrasta con el coeficiente de <i>t</i> en las regresiones auxiliares, con distribución <i>t</i> o <i>F</i> según el número de restricciones.</p>",
                guide: ["Escribí el modelo con t y el modelo en residuos.", "Aclará que FWL garantiza el mismo slope.", "No compares R² entre modelos con distinta Y."],
                classes: [CL7],
                source: "Solución orientativa 2P 2024"
              },
              {
                id: "2p24-t1-q3",
                num: "3",
                title: "Heterocedasticidad: Ω, transformación y propiedades",
                tags: ["Heterocedasticidad", "MCP"],
                statement: "<p><b>a.</b> A partir de <i>Var(β̂)<sub>MCO</sub>=σ̂<sup>2</sup>(X′X)<sup>−1</sup>X′ΩX(X′X)<sup>−1</sup></i>, explique qué estructura tiene Ω en heterocedasticidad y ausencia de autocorrelación.</p><p><b>b.</b> Si <i>Var(u<sub>i</sub>|X)=σ<sup>2</sup>h<sub>i</sub></i>, demuestre qué transformación permite obtener errores homocedásticos.</p>",
                answer: "<p><b>a.</b> Ω es la matriz de varianzas-covarianzas de los errores condicional en X. Con heterocedasticidad y sin autocorrelación es diagonal, pero con entradas distintas: <i>Ω=diag(h<sub>1</sub>,…,h<sub>n</sub>)</i> si <i>Var(u<sub>i</sub>|X)=σ<sup>2</sup>h<sub>i</sub></i>. Los ceros fuera de la diagonal indican covarianza nula entre errores de distintas observaciones. Al no ser <i>σ<sup>2</sup>I</i>, MCO no es eficiente y su varianza usual es incorrecta.</p><p><b>b.</b> Dividí la ecuación por <i>√h<sub>i</sub></i>: <i>Y<sub>i</sub>/√h<sub>i</sub>=β<sub>0</sub>(1/√h<sub>i</sub>)+β<sub>1</sub>X<sub>1i</sub>/√h<sub>i</sub>+…+u<sub>i</sub>/√h<sub>i</sub></i>. El error transformado tiene <i>Var(u<sub>i</sub>/√h<sub>i</sub>|X)=σ<sup>2</sup>h<sub>i</sub>/h<sub>i</sub>=σ<sup>2</sup></i>. Es MCP con ponderadores <i>w<sub>i</sub>=1/h<sub>i</sub></i>. Si <i>h<sub>i</sub></i> se estima, el método es MCGF: consistente y asintóticamente eficiente si el modelo de varianza es correcto.</p>",
                guide: ["Escribí Ω diagonal con h_i.", "Transformá dividiendo por √h_i.", "Distinguí MCP (h conocida) de MCGF (h estimada)."],
                classes: [CL6],
                source: "Solución orientativa 2P 2024"
              },
              {
                id: "2p24-t1-q4",
                num: "4",
                title: "Autocorrelación: Ω y cuasi-diferencias",
                tags: ["Autocorrelación", "MCG"],
                statement: "<p><b>a.</b> A partir de <i>Var(β̂)<sub>MCO</sub>=σ̂<sup>2</sup>(X′X)<sup>−1</sup>X′ΩX(X′X)<sup>−1</sup></i>, explique qué estructura tiene Ω con autocorrelación y ausencia de heterocedasticidad.</p><p><b>b.</b> Suponiendo <i>u<sub>t</sub>=ρu<sub>t−1</sub>+e<sub>t</sub></i>, <i>|ρ|&lt;1</i>, demuestre qué transformación permite obtener errores no autocorrelacionados. ¿Qué método se aplica cuando ρ es estimado? Detalle propiedades y condiciones.</p>",
                answer: "<p><b>a.</b> Ω tiene la misma varianza en la diagonal (igual a 1 si se factoriza σ²) y covarianzas distintas de cero fuera de la diagonal. Para un AR(1), <i>Cov(u<sub>t</sub>,u<sub>t−s</sub>)=σ<sub>e</sub><sup>2</sup>ρ<sup>s</sup>/(1−ρ<sup>2</sup>)</i>, así que Ω es una matriz de Toeplitz con <i>ρ<sup>|t−s|</sup></i>. No es diagonal: los errores de distintos períodos están correlacionados.</p><p><b>b.</b> Multiplicá la ecuación por <i>(1−ρL)</i>: <i>Y<sub>t</sub>−ρY<sub>t−1</sub>=β<sub>0</sub>(1−ρ)+β<sub>1</sub>(X<sub>t</sub>−ρX<sub>t−1</sub>)+…+(u<sub>t</sub>−ρu<sub>t−1</sub>)</i>. El nuevo error es <i>e<sub>t</sub></i>, no autocorrelacionado. Para conservar la homocedasticidad en la primera observación se multiplica por <i>√(1−ρ<sup>2</sup>)</i>. Cuando ρ es desconocido se usa MCGF: Cochrane-Orcutt (pierde la primera observación y itera) o Prais-Winsten (la conserva). Son consistentes y asintóticamente eficientes si el modelo AR(1) es correcto; si no, siguen siendo consistentes bajo exogeneidad, pero no eficientes.</p>",
                guide: ["Escribí Ω de Toeplitz.", "Aplicá el operador (1−ρL).", "Para la primera observación, usá √(1−ρ²).", "Distinguí Cochrane-Orcutt de Prais-Winsten."],
                classes: [CL8],
                source: "Solución orientativa 2P 2024"
              },
              {
                id: "2p24-t1-q5",
                num: "5",
                title: "Proxy y consistencia",
                tags: ["Proxy", "Endogeneidad"],
                statement: "<p>Dado <i>Y<sub>i</sub>=β<sub>0</sub>+β<sub>1</sub>X<sub>1i</sub>+β<sub>2</sub>X<sub>2i</sub>+(β<sub>3</sub>X<sub>3i</sub>*+u<sub>i</sub>)</i>, con <i>X<sub>3</sub>*</i> contenida en el error, escriba el modelo si se usa una variable proxy y demuestre qué estimadores serán consistentes si <i>E(X<sub>3</sub>*|X<sub>1</sub>,X<sub>2</sub>,X<sub>3</sub>)=δ<sub>0</sub>+δ<sub>2</sub>X<sub>2i</sub>+δ<sub>3</sub>X<sub>3i</sub></i>.</p>",
                answer: "<p>El modelo estimado es <i>Y<sub>i</sub>=α<sub>0</sub>+β<sub>1</sub>X<sub>1i</sub>+α<sub>2</sub>X<sub>2i</sub>+α<sub>3</sub>X<sub>3i</sub>+v<sub>i</sub></i>. Sustituyendo la esperanza condicional de <i>X<sub>3</sub>*</i>, el coeficiente de <i>X<sub>1</sub></i> no se contamina si <i>δ<sub>1</sub>=0</i>; es decir, si la variable omitida no está correlacionada con <i>X<sub>1</sub></i> una vez controlado por <i>X<sub>2</sub></i> y el proxy. En ese caso <i>β̂<sub>1</sub></i> es consistente. Los coeficientes de <i>X<sub>2</sub></i> y <i>X<sub>3</sub></i> quedan mezclados con <i>β<sub>3</sub>δ<sub>2</sub></i> y <i>β<sub>3</sub>δ<sub>3</sub></i>. Si <i>δ<sub>1</sub>≠0</i>, el proxy no elimina el sesgo de <i>X<sub>1</sub></i>.</p><p>El proxy no es una variable instrumental: reemplaza a la variable no observada y requiere un supuesto de esperanza condicional lineal. No corrige endogeneidad de <i>X<sub>1</sub></i>; solo intenta controlar por <i>X<sub>3</sub>*</i>.</p>",
                guide: ["Escribí el modelo con el proxy.", "Sustituí la esperanza condicional de X3*.", "Identificá qué coeficiente queda limpio y bajo qué condición.", "Aclará que proxy no es VI."],
                classes: [CL9],
                source: "Solución orientativa 2P 2024"
              },
              {
                id: "2p24-t1-q6",
                num: "6",
                title: "MC2E y varianza del estimador",
                tags: ["MC2E", "Varianza"],
                statement: "<p>Explique en qué consiste la estimación por MC2E y escriba la expresión de la varianza del estimador, detallando sus componentes.</p>",
                answer: "<p>MC2E se usa cuando un regresor es endógeno y hay instrumentos. Primera etapa: se regresa la variable endógena <i>X</i> sobre todas las exógenas, incluidas las excluidas, y se obtienen los valores ajustados <i>X̂</i>. Segunda etapa: se regresa <i>Y</i> sobre <i>X̂</i> y las exógenas incluidas. El estimador es <i>β̂<sub>2SLS</sub>=(X̂′X̂)<sup>−1</sup>X̂′Y</i>. La varianza, bajo homocedasticidad y errores no autocorrelacionados, es <i>Var(β̂<sub>2SLS</sub>)=σ<sup>2</sup>(X̂′X̂)<sup>−1</sup></i>; con heterocedasticidad o autocorrelación se reemplaza por una versión robusta/HAC. <i>X̂′X̂</i> depende de la fuerza de los instrumentos: si son débiles, la varianza explota. La inferencia también requiere que los instrumentos sean válidos (exógenos) y relevantes.</p>",
                guide: ["Describí las dos etapas.", "Escribí β̂ y su varianza.", "Relacioná X̂′X̂ con fuerza de instrumentos.", "Mencioná robustez."],
                classes: [CL10],
                source: "Solución orientativa 2P 2024"
              }
            ],
            practice: [
              {
                id: "2p24-t1-p1",
                num: "7",
                title: "casas_windsor.rda: heterocedasticidad y FGLS",
                dataset: "casas_windsor.rda",
                tags: ["R", "Heterocedasticidad", "FGLS", "White"],
                statement: "<p>Precio de viviendas en Windsor (Canadá), 1987. Se explica <i>log(price)</i> por lotes, habitaciones, baños y pisos en logs, garages, driveway, recreation, fullbase, gasheat, aircon y prefer.</p>",
                answer: "<p>El ejercicio pide detectar heterocedasticidad, estimar por un método más eficiente que MCO y comparar tres especificaciones. Es el flujo completo de la clase 6.</p>",
                incisos: [
                  { label: "a", ask: "Contraste formalmente Var(u|X)=σ²h(X). Concluya.", answer: "Estimá el modelo por MCO y aplicá Breusch-Pagan y White: <code>bptest(mod)</code> y <code>bptest(mod, ~ fitted(mod) + I(fitted(mod)^2))</code>. H0: homocedasticidad. Si p&lt;0,05, rechazás y concluís heterocedasticidad.", code: "mod <- lm(log(price) ~ log(lotsize) + log(bedrooms) + log(bathrooms) + log(stories) + garage + driveway + recreation + fullbase + gasheat + aircon + prefer, data = casas_windsor)\nlibrary(lmtest)\nbptest(mod)\nbptest(mod, ~ fitted(mod) + I(fitted(mod)^2))" },
                  { label: "b", ask: "Estime por un método asintóticamente más eficiente con Var(u|X)=σ²exp(δ0+δ1log(lotsize)+…+δ11prefer). Compare con MCO.", answer: "Estimá la auxiliar <code>log(res^2) ~ X</code>, obtené <i>ĥ<sub>i</sub>=exp(ajuste)</i> y corré <code>lm(..., weights=1/hhat)</code>. Compará coeficientes, ee y significancia con MCO. Si el modelo de varianza es correcto, MCGF es más eficiente; los coeficientes pueden cambiar poco, pero los ee suelen bajar.", code: "aux <- lm(log(resid(mod)^2) ~ log(lotsize) + log(bedrooms) + log(bathrooms) + log(stories) + garage + driveway + recreation + fullbase + gasheat + aircon + prefer, data = casas_windsor)\nhhat <- exp(fitted(aux))\nmod_fgls <- lm(log(price) ~ log(lotsize) + log(bedrooms) + log(bathrooms) + log(stories) + garage + driveway + recreation + fullbase + gasheat + aircon + prefer, data = casas_windsor, weights = 1/hhat)\nsummary(mod_fgls)" },
                  { label: "c", ask: "Suponga que la varianza puede estar mal especificada. Compare MCO, MCGF y errores robustos.", answer: "Compará MCO, MCGF y MCO con <code>coeftest(mod, vcov=vcovHC)</code>. Si la forma de la varianza está mal, MCGF sigue siendo consistente bajo exogeneidad pero puede no ser eficiente; los errores robustos corrigen la inferencia sin imponer una forma. La decisión depende de si el supuesto sobre <i>h(X)</i> es defendible.", code: "library(sandwich)\ncoeftest(mod, vcov = vcovHC)\ncoeftest(mod_fgls, vcov = vcovHC)" }
                ],
                guide: ["Graficá residuos vs ajustados antes de testear.", "BP y White tienen H0 homocedasticidad.", "En MCGF, verificá que los pesos sean positivos.", "Compará coeficientes y ee, no solo p-valores."],
                classes: [CL6],
                source: "Práctica 2P 2024; script de R de cátedra"
              },
              {
                id: "2p24-t1-p2",
                num: "8",
                title: "laboral1982.rda: educación endógena y VI con married",
                dataset: "laboral1982.rda",
                tags: ["R", "VI", "Hausman", "Endogeneidad"],
                statement: "<p>Modelo <i>log(wage)=β<sub>0</sub>+β<sub>1</sub>education+β<sub>2</sub>experience+β<sub>3</sub>experience<sup>2</sup>+δ<sub>0</sub>occupation+δ<sub>1</sub>smsa+u</i>. Se sospecha que la esperanza del error condicional en X no es nula.</p>",
                answer: "<p>Se usa <i>married</i> como instrumento de <i>education</i>. La validez requiere relevancia (married correlacionada con education) y exogeneidad (married no correlacionada con el error del salario, condicional en los controles). Es un ejercicio de VI y contraste de endogeneidad.</p>",
                incisos: [
                  { label: "a", ask: "Estime la forma reducida con married como instrumento. Justifique teórica y empíricamente, interprete y deje las ecuaciones de cada etapa.", answer: "Primera etapa: <code>education ~ married + experience + experience^2 + occupation + smsa</code>. Verificá el t/F de married (relevancia). Segunda etapa: <code>ivreg(log(wage) ~ education + experience + I(experience^2) + occupation + smsa | married + experience + I(experience^2) + occupation + smsa)</code>. Interpretá β_education como cambio porcentual aproximado del salario por año de educación. La justificación teórica de married es que el matrimonio temprano afecta la acumulación de educación; la exogeneidad es discutible y debe argumentarse.", code: "etapa1 <- lm(education ~ married + experience + I(experience^2) + occupation + smsa, data = laboral1982)\nsummary(etapa1)\nlibrary(AER)\niv <- ivreg(log(wage) ~ education + experience + I(experience^2) + occupation + smsa | married + experience + I(experience^2) + occupation + smsa, data = laboral1982)\nsummary(iv)" },
                  { label: "b", ask: "Use los residuos de la primera etapa para contrastar si la sospecha de endogeneidad es correcta.", answer: "Agregá los residuos de la primera etapa a la ecuación estructural y testeá su coeficiente: <code>lm(log(wage) ~ education + ... + res_etapa1)</code>. Si el t del residuo es significativo, hay evidencia de endogeneidad y MC2E es preferible. Es el test de Hausman en forma de control function.", code: "res_etapa1 <- resid(etapa1)\nmod_control <- lm(log(wage) ~ education + experience + I(experience^2) + occupation + smsa + res_etapa1, data = laboral1982)\nsummary(mod_control)" }
                ],
                guide: ["Separá relevancia de exogeneidad.", "Reportá primera etapa y F del instrumento.", "El test de residuos es equivalente a Hausman en este contexto."],
                classes: [CL9, CL10],
                source: "Práctica 2P 2024; script de R de cátedra"
              },
              {
                id: "2p24-t1-p3",
                num: "9",
                title: "usa50_00.rda: curva de Phillips, estacionalidad y autocorrelación",
                dataset: "usa50_00.rda",
                tags: ["R", "Series", "Estacionalidad", "Cochrane-Orcutt"],
                statement: "<p>Datos trimestrales de EE.UU. 1950-2000. Se explica la inflación (<i>INFL</i>) por desempleo (<i>UNEMP</i>): curva estática de Phillips.</p>",
                answer: "<p>El ejercicio recorre serie de tiempo: formato ts, estacionalidad, gráfico de residuos, contraste de autocorrelación y Cochrane-Orcutt. La clave es no confundir estacionalidad con autocorrelación.</p>",
                incisos: [
                  { label: "a", ask: "Contraste si el efecto del desempleo difiere trimestralmente.", answer: "Agregá dummies trimestrales o <code>season()</code> y contrastá su significancia conjunta con un F. H0: los coeficientes estacionales son conjuntamente cero. Si rechazás, hay estacionalidad.", code: "library(dynlm)\nbase_ts <- ts(usa50_00, start = c(1950,1), end = c(2000,4), frequency = 4)\nmod <- dynlm(INFL ~ UNEMP, data = base_ts)\nmod_est <- dynlm(INFL ~ UNEMP + season(base_ts), data = base_ts)\nanova(mod, mod_est)" },
                  { label: "b", ask: "Grafique residuos y realice una prueba formal de autocorrelación, sabiendo que UNEMP es contemporáneamente exógena y se rechaza Breusch-Pagan.", answer: "Graficá <code>res.ts</code> y <code>lag.plot</code>. Como se rechaza homocedasticidad, usá errores HAC y un test de autocorrelación robusto (BG o t de ρ con vcovHAC). H0: no autocorrelación. Si rechazás, hay evidencia de correlación serial.", code: "res <- residuals(mod_est)\nres_ts <- ts(res, start = c(1950,1), frequency = 4)\nplot(res_ts)\nlag.plot(res_ts, do.lines = FALSE)\nlibrary(lmtest)\nbgtest(mod_est, order = 1)\ncoeftest(mod_est, vcov = vcovHAC)" },
                  { label: "c", ask: "Estime por Cochrane-Orcutt, deje ρ estimado y comente.", answer: "<code>cochrane.orcutt(mod_est)</code> estima ρ, transforma y vuelve a estimar. Reportá <i>ρ̂</i> y compará coeficientes/ee con MCO. Si ρ̂ es alto y positivo, los errores tienen persistencia; la corrección puede cambiar la significancia.", code: "library(orcutt)\nco <- cochrane.orcutt(mod_est)\nsummary(co)" }
                ],
                guide: ["Primero dale formato ts a la base.", "Estacionalidad: F conjunto de dummies.", "Autocorrelación: gráfico + test; con hetero, HAC.", "Cochrane-Orcutt pierde la primera observación."],
                classes: [CL7, CL8],
                source: "Práctica 2P 2024; script de R de cátedra"
              }
            ]
          },
          {
            id: "2p-2024-t2",
            name: "Tema 2",
            theory: [
              {
                id: "2p24-t2-q1",
                num: "1",
                title: "Verdadero o falso: robustos eficientes y series aleatorias",
                tags: ["V/F", "Heterocedasticidad", "Series"],
                statement: "<p>Justifique:</p><p><b>a.</b> «La estimación MCO con errores robustos permite hacer inferencia y obtener estimadores eficientes».</p><p><b>b.</b> «Las observaciones de series de tiempo son variables aleatorias, aunque su aleatoriedad no depende del proceso de selección de la muestra».</p>",
                answer: "<p><b>a. Falso.</b> Los errores robustos corrigen la inferencia, pero no otorgan eficiencia. MCO sigue siendo el mismo estimador; para eficiencia hace falta modelar la varianza y estimar por MCG/MCGF.</p><p><b>b. Verdadero.</b> Son variables aleatorias porque son una realización de un proceso estocástico. La aleatoriedad no viene de seleccionar unidades de una población, sino de los shocks del proceso a lo largo del tiempo.</p>",
                guide: ["Robustez ≠ eficiencia.", "Series: proceso estocástico y realización."],
                classes: [CL6, CL7],
                source: "Solución orientativa 2P 2024"
              },
              {
                id: "2p24-t2-q2",
                num: "2",
                title: "Eliminación de estacionalidad con datos cuatrimestrales",
                tags: ["Estacionalidad", "Series"],
                statement: "<p>Suponiendo un modelo con 2 variables explicativas, escriba las ecuaciones de eliminación de la estacionalidad por los dos métodos estudiados, con datos cuatrimestrales. Escriba la hipótesis y la distribución.</p>",
                answer: "<p><b>Método 1: dummies estacionales.</b> Con datos cuatrimestrales hay tres períodos por año. <i>Y<sub>t</sub>=β<sub>0</sub>+β<sub>1</sub>X<sub>1t</sub>+β<sub>2</sub>X<sub>2t</sub>+δ<sub>2</sub>S<sub>2t</sub>+δ<sub>3</sub>S<sub>3t</sub>+u<sub>t</sub></i>, con el primer cuatrimestre como base. <i>H<sub>0</sub>: δ<sub>2</sub>=δ<sub>3</sub>=0</i>; <i>F<sub>2,n−k−1</sub></i>.</p><p><b>Método 2: desestacionalizar por residuos.</b> Se regresan Y, X1 y X2 sobre constante y las dos dummies estacionales; se usan los residuos en <i>Y*<sub>t</sub>=β<sub>1</sub>X<sub>1t</sub>*+β<sub>2</sub>X<sub>2t</sub>*+e<sub>t</sub></i>. Por FWL, los slopes son los mismos; cambia el R². La hipótesis de no estacionalidad se contrasta con el F conjunto de las dummies en las regresiones auxiliares.</p>",
                guide: ["Con 3 categorías, usá 2 dummies con intercepto.", "H0 conjunta, no t individuales.", "Por residuos, el slope no cambia."],
                classes: [CL7],
                source: "Solución orientativa 2P 2024"
              },
              {
                id: "2p24-t2-q3",
                num: "3",
                title: "Obtener h_i y propiedades de MCGF",
                tags: ["Heterocedasticidad", "MCGF"],
                statement: "<p>Suponiendo <i>Var(u<sub>i</sub>|X)=σ<sup>2</sup>h<sub>i</sub></i>, desarrolle el procedimiento para obtener <i>ĥ<sub>i</sub></i>. ¿Qué método se aplica? Detalle las propiedades de los estimadores.</p>",
                answer: "<p>Se estima MCO, se obtienen los residuos <i>û<sub>i</sub></i>, se construye <i>log(û<sub>i</sub><sup>2</sup>)</i> y se regresa sobre las X (o sobre los valores ajustados y sus cuadrados, según la forma supuesta). El ajuste de esa auxiliar es <i>log ĥ<sub>i</sub></i>; entonces <i>ĥ<sub>i</sub>=exp(ajuste)</i>. Se estima la ecuación original por MCP con ponderadores <i>1/ĥ<sub>i</sub></i>: MCGF. Propiedades: consistente y asintóticamente eficiente si el modelo de varianza es correcto; si la forma está mal especificada, sigue siendo consistente bajo exogeneidad, pero no eficiente y los ee pueden requerir corrección. No corrige endogeneidad.</p>",
                guide: ["MCO → residuos → auxiliar de log(res²) → ĥ.", "MCP con 1/ĥ.", "Propiedades condicionadas al modelo de varianza."],
                classes: [CL6],
                source: "Solución orientativa 2P 2024"
              },
              {
                id: "2p24-t2-q4",
                num: "4",
                title: "Autocorrelación: Ω y transformación",
                tags: ["Autocorrelación", "MCG"],
                statement: "<p><b>a.</b> Explique la estructura de Ω con autocorrelación y sin heterocedasticidad.</p><p><b>b.</b> Suponiendo <i>u<sub>t</sub>=ρu<sub>t−1</sub>+e<sub>t</sub></i>, demuestre la transformación que elimina la autocorrelación.</p>",
                answer: "<p><b>a.</b> Diagonal constante y covarianzas no nulas fuera de la diagonal: <i>Ω</i> es simétrica y de Toeplitz, con <i>Ω<sub>ts</sub>=ρ<sup>|t−s|</sup></i> (multiplicada por <i>σ<sub>e</sub><sup>2</sup>/(1−ρ<sup>2</sup>)</i>). No es <i>σ<sup>2</sup>I</i>; por eso MCO no es eficiente y sus ee usuales son inválidos.</p><p><b>b.</b> Aplicá cuasi-diferencias: <i>Y<sub>t</sub>−ρY<sub>t−1</sub>=β<sub>0</sub>(1−ρ)+β<sub>1</sub>(X<sub>1t</sub>−ρX<sub>1t−1</sub>)+…+e<sub>t</sub></i>. El error transformado es ruido blanco. La primera observación se multiplica por <i>√(1−ρ<sup>2</sup>)</i> para mantener varianza constante.</p>",
                guide: ["Escribí Ω de Toeplitz.", "Aplicá (1−ρL).", "Cuidá la primera observación."],
                classes: [CL8],
                source: "Solución orientativa 2P 2024"
              },
              {
                id: "2p24-t2-q5",
                num: "5",
                title: "Variable instrumental: modelo y supuestos",
                tags: ["VI", "Endogeneidad"],
                statement: "<p>Dado <i>Y<sub>i</sub>=β<sub>0</sub>+β<sub>1</sub>X<sub>1i</sub>+β<sub>2</sub>X<sub>2i</sub>+(β<sub>3</sub>X<sub>3i</sub>*+u<sub>i</sub>)</i>, con <i>X<sub>3</sub>*</i> en el error y correlacionada con <i>X<sub>1</sub></i>, escriba el modelo si se usa una VI para la variable endógena y detalle los supuestos.</p>",
                answer: "<p>La ecuación estructural no cambia: <i>Y<sub>i</sub>=β<sub>0</sub>+β<sub>1</sub>X<sub>1i</sub>+β<sub>2</sub>X<sub>2i</sub>+u<sub>i</sub></i>, con <i>u<sub>i</sub>=β<sub>3</sub>X<sub>3i</sub>*+v<sub>i</sub></i>. Se busca un instrumento <i>Z<sub>i</sub></i> para <i>X<sub>1</sub></i>. Supuestos: <b>relevancia</b>, <i>Cov(Z,X<sub>1</sub>)≠0</i> (el instrumento mueve la variable endógena); <b>exogeneidad/exclusión</b>, <i>Cov(Z,u)=0</i> (no afecta a Y por otro canal y no está correlacionado con la variable omitida); y que <i>Z</i> no sea una combinación lineal de las otras exógenas. El estimador VI es <i>β̂<sub>1,VI</sub>=Cov(Z,Y)/Cov(Z,X<sub>1</sub>)=β<sub>1</sub>+Cov(Z,u)/Cov(Z,X<sub>1</sub>)</i>; es consistente si ambos supuestos valen. Es menos eficiente que MCO y muy sensible a instrumentos débiles.</p>",
                guide: ["La estructural no se reescribe.", "Relevancia y exogeneidad son supuestos distintos.", "Escribí el estimador y el sesgo asintótico."],
                classes: [CL9],
                source: "Solución orientativa 2P 2024"
              },
              {
                id: "2p24-t2-q6",
                num: "6",
                title: "MC2E y varianza",
                tags: ["MC2E"],
                statement: "<p>Explique en qué consiste MC2E y escriba la expresión de la varianza del estimador, detallando sus componentes.</p>",
                answer: "<p>MC2E proyecta la endógena sobre todas las exógenas (primera etapa) y usa los valores ajustados en la segunda etapa. <i>β̂<sub>2SLS</sub>=(X̂′X̂)<sup>−1</sup>X̂′Y</i>. Bajo homocedasticidad y no autocorrelación, <i>Var(β̂<sub>2SLS</sub>)=σ<sup>2</sup>(X̂′X̂)<sup>−1</sup></i>. <i>X̂′X̂</i> resume la variación de los regresores instrumentados: si los instrumentos son débiles, es pequeña y la varianza grande. Con hetero/autocorrelación, usá la versión robusta/HAC. La validez requiere instrumentos relevantes y exógenos; la sobreidentificación se puede contrastar con Sargan.</p>",
                guide: ["Dos etapas.", "Fórmula de varianza.", "Fuerza de instrumentos y robustez."],
                classes: [CL10],
                source: "Solución orientativa 2P 2024"
              }
            ],
            practice: [
              {
                id: "2p24-t2-p1",
                num: "7",
                title: "casas_windsor.rda: misma práctica de heterocedasticidad",
                dataset: "casas_windsor.rda",
                tags: ["R", "Heterocedasticidad", "FGLS"],
                statement: "<p>Se repite el ejercicio de casas_windsor del Tema 1: detectar heterocedasticidad, estimar por MCGF y comparar con MCO y errores robustos.</p>",
                answer: "<p>La guía es la misma que en el Tema 1. Cambia el énfasis en la comparación de las tres especificaciones.</p>",
                incisos: [
                  { label: "a", ask: "Pruebas formales de heterocedasticidad.", answer: "Breusch-Pagan y White; H0 homocedasticidad. Si p&lt;0,05, rechazás.", code: "library(lmtest)\nbptest(mod)\nbptest(mod, ~ fitted(mod) + I(fitted(mod)^2))" },
                  { label: "b", ask: "MCGF con la forma exponencial de la varianza.", answer: "Auxiliar log(res²) ~ X, ĥ=exp(ajuste), WLS con pesos 1/ĥ.", code: "aux <- lm(log(resid(mod)^2) ~ log(lotsize) + log(bedrooms) + log(bathrooms) + log(stories) + garage + driveway + recreation + fullbase + gasheat + aircon + prefer, data = casas_windsor)\nhhat <- exp(fitted(aux))\nmod_fgls <- lm(log(price) ~ log(lotsize) + log(bedrooms) + log(bathrooms) + log(stories) + garage + driveway + recreation + fullbase + gasheat + aircon + prefer, data = casas_windsor, weights = 1/hhat)" },
                  { label: "c", ask: "Comparar MCO, MCGF y robustos.", answer: "Compará coeficientes y ee; MCGF eficiente si la varianza está bien; robustos corrigen sin modelar.", code: "library(sandwich)\ncoeftest(mod, vcov = vcovHC)\ncoeftest(mod_fgls, vcov = vcovHC)" }
                ],
                guide: ["Misma lógica que Tema 1.", "Revisá que los pesos sean positivos.", "No confundas eficiencia con insesgamiento."],
                classes: [CL6],
                source: "Práctica 2P 2024"
              },
              {
                id: "2p24-t2-p2",
                num: "8",
                title: "laboral1982.rda: VI y endogeneidad",
                dataset: "laboral1982.rda",
                tags: ["R", "VI", "Hausman"],
                statement: "<p>Se sospecha <i>E(u<sub>i</sub>|X)≠0</i>. Use married como instrumento de education, interprete, contraste relevancia y endogeneidad.</p>",
                answer: "<p>Primera etapa education ~ married + controles; segunda etapa por VI/MC2E. La relevancia se ve con el t/F de married; la endogeneidad, con el test de Hausman o los residuos de la primera etapa.</p>",
                incisos: [
                  { label: "a", ask: "Estime la forma reducida, interprete y contraste relevancia.", answer: "Reportá el coeficiente de married y su t; un F alto indica instrumento fuerte. Interpretá el signo y la magnitud en años de educación.", code: "etapa1 <- lm(education ~ married + experience + I(experience^2) + occupation + smsa, data = laboral1982)\nsummary(etapa1)" },
                  { label: "b", ask: "Contraste endogeneidad con residuos de la primera etapa.", answer: "Incluí los residuos en la estructural; t significativo → endogeneidad; usá MC2E.", code: "res1 <- resid(etapa1)\nsummary(lm(log(wage) ~ education + experience + I(experience^2) + occupation + smsa + res1, data = laboral1982))" }
                ],
                guide: ["Relevancia ≠ exogeneidad.", "Hausman: H0 no endogeneidad.", "Si rechazás, MC2E; si no, MCO puede ser preferible por eficiencia."],
                classes: [CL9, CL10],
                source: "Práctica 2P 2024"
              },
              {
                id: "2p24-t2-p3",
                num: "9",
                title: "usa50_00.rda: consumo, tendencia cuadrática y Prais-Winsten",
                dataset: "usa50_00.rda",
                tags: ["R", "Series", "Tendencia", "Prais-Winsten"],
                statement: "<p>Se explica el consumo real (<i>REALCONS</i>) por PBI real (<i>REALGDP</i>) y tasa de interés real (<i>REALINT</i>).</p>",
                answer: "<p>El ejercicio combina tendencia cuadrática, diagnóstico de autocorrelación y Prais-Winsten. Es el flujo de la clase 7 y 8.</p>",
                incisos: [
                  { label: "a", ask: "Contraste si las variables tienen tendencia cuadrática.", answer: "Incluí <i>t</i> y <i>t<sup>2</sup></i> y contrastá su significancia conjunta con un F. H0: ambos coeficientes cero. Si rechazás, hay tendencia cuadrática.", code: "library(dynlm)\nbase_ts <- ts(usa50_00, start = c(1950,1), frequency = 4)\nmod <- dynlm(REALCONS ~ REALGDP + REALINT, data = base_ts)\nmod_t <- dynlm(REALCONS ~ REALGDP + REALINT + time + I(time^2), data = base_ts)\nanova(mod, mod_t)" },
                  { label: "b", ask: "Grafique residuos y contraste autocorrelación; PBI e interés contemporáneamente exógenos y BP rechazado.", answer: "Gráfico temporal y lag plot; usá BG con errores HAC. H0: no autocorrelación. Si rechazás, hay persistencia.", code: "res <- residuals(mod)\nplot(ts(res, start = c(1950,1), frequency = 4))\nlag.plot(ts(res, start = c(1950,1), frequency = 4), do.lines = FALSE)\nlibrary(lmtest)\nbgtest(mod, order = 1)\ncoeftest(mod, vcov = vcovHAC)" },
                  { label: "c", ask: "Prais-Winsten, ρ estimado y comentario.", answer: "Estimá con <code>prais_winsten</code>, reportá ρ̂ y compará ee/significancia con MCO.", code: "library(prais)\npw <- prais_winsten(REALCONS ~ REALGDP + REALINT, data = usa50_00, index = \"time\")\nsummary(pw)" }
                ],
                guide: ["Tendencia: F conjunto de t y t².", "Autocorrelación: gráfico + BG/HAC.", "Prais-Winsten conserva la primera observación."],
                classes: [CL7, CL8],
                source: "Práctica 2P 2024; script de R de cátedra"
              }
            ]
          }
        ]
      },
      {
        id: "2p-2025",
        title: "Segundo parcial 2025",
        date: "04/12/25",
        source: "Examen de cátedra. Las respuestas son una guía elaborada a partir del contenido de las clases; no hay solución oficial publicada para esta copia.",
        note: "Tema 1. La teoría combina heterocedasticidad, exogeneidad, rezagos distribuidos y VI; la práctica usa estados_sce y bbl1.",
        variants: [
          {
            id: "2p-2025-t1",
            name: "Tema 1",
            theory: [
              {
                id: "2p25-q1",
                num: "1",
                title: "Heterocedasticidad: significado y consecuencia sobre los errores estándar",
                tags: ["Heterocedasticidad", "Ω"],
                statement: "<p><b>a.</b> ¿Qué significa que los errores de un modelo sean heterocedásticos? Explique.</p><p><b>b.</b> Sabiendo que bajo heterocedasticidad <i>Var(β̂)=σ<sup>2</sup>(X′X)<sup>−1</sup>X′ΩX(X′X)<sup>−1</sup></i>, explique su consecuencia sobre los errores estándar MCO.</p>",
                answer: "<p><b>a.</b> Significa que la varianza condicional del error no es constante: <i>Var(u<sub>i</sub>|X)=σ<sup>2</sup>h<sub>i</sub></i>, con <i>h<sub>i</sub></i> que depende de X o de i. La dispersión cambia entre observaciones; por ejemplo, hogares con más ingreso tienen mayor varianza del consumo.</p><p><b>b.</b> La fórmula usual <i>σ<sup>2</sup>(X′X)<sup>−1</sup></i> supone <i>Ω=I</i>. Con heterocedasticidad, Ω no es escalar y la varianza verdadera incluye el sandwich <i>X′ΩX</i>. Los errores estándar que reporta MCO quedan mal calculados: pueden ser demasiado chicos o demasiado grandes, y por lo tanto los t, los valores p y los intervalos de confianza no son válidos. MCO sigue siendo insesgado y consistente bajo exogeneidad, pero deja de ser eficiente. La corrección es usar errores robustos (White/HC) para inferencia o MCG/MCGF para eficiencia.</p>",
                guide: ["Definí varianza condicional no constante.", "Compará Ω con σ²I.", "Consecuencia: ee inválidos, no sesgo.", "Correcciones: robustos o GLS."],
                classes: [CL6],
                source: "Guía elaborada a partir de la clase 6"
              },
              {
                id: "2p25-q2",
                num: "2",
                title: "Exogeneidad contemporánea versus estricta",
                tags: ["Series", "Exogeneidad"],
                statement: "<p>Explique la diferencia entre variables contemporáneamente y estrictamente exógenas y cómo afecta ello las propiedades del estimador MCO.</p>",
                answer: "<p>Exogeneidad contemporánea: <i>E(u<sub>t</sub>|X<sub>t</sub>)=0</i>; el error de hoy no está correlacionado con las X de hoy. Exogeneidad estricta: <i>E(u<sub>t</sub>|X<sub>1</sub>,…,X<sub>n</sub>)=0</i>; el error de cualquier período no está correlacionado con las X de ningún período, pasado, presente o futuro.</p><p>La estricta es más fuerte. En modelos estáticos, la contemporánea suele alcanzar para consistencia, pero no garantiza insesgamiento en muestras finitas. En modelos dinámicos con variable dependiente rezagada, la contemporánea no alcanza: si <i>Y<sub>t−1</sub></i> está en el modelo y el error tiene autocorrelación, el regresor se correlaciona con el error y MCO es sesgado e inconsistente. La estricta sí garantiza insesgamiento bajo Gauss-Markov. En ambos casos, la eficiencia requiere homocedasticidad y ausencia de autocorrelación.</p>",
                guide: ["Escribí ambas condiciones.", "Marcá el alcance temporal de X.", "Relacioná con modelos dinámicos y propiedades de MCO."],
                classes: [CL7],
                source: "Guía elaborada a partir de la clase 7"
              },
              {
                id: "2p25-q3",
                num: "3",
                title: "Rezagos distribuidos y multiplicador de largo plazo",
                tags: ["Rezagos", "Reparametrización"],
                statement: "<p>Dado <i>log(Y<sub>t</sub>)=α<sub>0</sub>+β<sub>0</sub>log(X<sub>t</sub>)+β<sub>1</sub>log(X<sub>t−1</sub>)+β<sub>2</sub>log(X<sub>t−2</sub>)+u<sub>t</sub></i>, reparametrice el modelo para obtener el estimador del multiplicador de largo plazo y de su error estándar. Interprete dicho coeficiente.</p>",
                answer: "<p>El multiplicador de largo plazo es <i>θ=β<sub>0</sub>+β<sub>1</sub>+β<sub>2</sub></i>. Para obtenerlo directamente, reescribí: <i>log(Y<sub>t</sub>)=α<sub>0</sub>+θ log(X<sub>t</sub>)+β<sub>1</sub>[log(X<sub>t−1</sub>)−log(X<sub>t</sub>)]+β<sub>2</sub>[log(X<sub>t−2</sub>)−log(X<sub>t</sub>)]+u<sub>t</sub></i>. El coeficiente de <i>log(X<sub>t</sub>)</i> es θ y su error estándar sale directamente de la regresión, incorporando las covarianzas entre los β. Interpretación: si X aumenta 1% de forma permanente, Y cambia θ% en el largo plazo, una vez agotados los rezagos. En el corto plazo, el impacto inmediato es β0%.</p>",
                guide: ["Sumá los coeficientes para θ.", "Restá y sumá θ log X_t para reparametrizar.", "Leé θ como elasticidad de largo plazo.", "El ee directo evita calcular la varianza de la suma a mano."],
                classes: [CL7],
                source: "Guía elaborada a partir de la clase 7"
              },
              {
                id: "2p25-q4",
                num: "4",
                title: "AR(1) y varianza de β1 con autocorrelación",
                tags: ["Autocorrelación", "Varianza"],
                statement: "<p>Explique qué representan las siguientes expresiones, en qué contexto cobran relevancia y cuáles son sus implicancias:</p><p><b>a.</b> <i>u<sub>t</sub>=ρu<sub>t−1</sub>+e<sub>t</sub></i>, <i>|ρ|&lt;1</i>.</p><p><b>b.</b> <i>Var(β̂<sub>1</sub>)=σ<sup>2</sup>/SCT<sub>x</sub>+2σ<sup>2</sup>/SCT<sub>x</sub><sup>2</sup>Σ<sub>t=1</sub><sup>n−1</sup>Σ<sub>j=1</sub><sup>n−t</sup>ρ<sup>j</sup>X<sub>t</sub>X<sub>t+j</sub></i>.</p>",
                answer: "<p><b>a.</b> Es un proceso AR(1) para el error: el error de hoy es una fracción ρ del error de ayer más un shock nuevo <i>e<sub>t</sub></i>, con <i>|ρ|&lt;1</i> para que el proceso sea estacionario. Cobra relevancia en series de tiempo cuando los errores persisten; implica <i>Var(u<sub>t</sub>)=σ<sub>e</sub><sup>2</sup>/(1−ρ<sup>2</sup>)</i> y covarianzas que decaen geométricamente. Consecuencia: MCO sigue insesgado bajo exogeneidad, pero no es eficiente y sus errores estándar usuales son inválidos.</p><p><b>b.</b> Es la varianza del estimador de la pendiente en un modelo simple cuando los errores siguen un AR(1). El primer término es la varianza bajo homocedasticidad y no autocorrelación; el segundo corrige por la correlación serial. Si ρ&gt;0 y las X tienen autocorrelación positiva, el segundo término suele ser positivo e infla la varianza; si ρ&lt;0, puede reducirla. Implicancia: el ee de MCO no es el correcto y los t/intervalos pueden estar muy equivocados; se corrige con errores HAC o MCG.</p>",
                guide: ["Definí AR(1) y estacionariedad.", "Interpretá cada término de la varianza.", "Relacioná con inferencia inválida y correcciones."],
                classes: [CL8],
                source: "Guía elaborada a partir de la clase 8"
              },
              {
                id: "2p25-q5",
                num: "5",
                title: "Variable dependiente rezagada como control en corte transversal",
                tags: ["Endogeneidad", "Rezagos"],
                statement: "<p>¿Por qué incorporar la variable dependiente rezagada como variable explicativa en un modelo de corte transversal es una posible solución al problema de la endogeneidad? Fundamente.</p>",
                answer: "<p>Porque la variable dependiente rezagada puede actuar como proxy de factores persistentes no observados: si la endogeneidad viene de una habilidad, un hábito o una condición pasada que afecta tanto a X como a Y y se refleja en <i>Y<sub>t−1</sub></i>, incluirla puede absorber parte de esa heterogeneidad y reducir el sesgo por omisión. Es una solución parcial, no general. El rezago es endógeno por construcción: <i>Y<sub>t−1</sub></i> depende de <i>u<sub>t−1</sub></i>, y si los errores están autocorrelacionados también se correlaciona con <i>u<sub>t</sub></i>. Además, en corte transversal no se observa el verdadero pasado de cada unidad; se usa un proxy imperfecto. La interpretación causal exige supuestos fuertes y, en general, un instrumento para el rezago o datos de panel con efectos fijos. Sirve para reducir el sesgo, no para garantizar consistencia.</p>",
                guide: ["Explicá el canal: persistencia de la variable omitida.", "Reconocé el límite: el rezago es endógeno.", "Proponé panel/VI si se busca causalidad."],
                classes: [CL9],
                source: "Guía elaborada a partir de la clase 9"
              },
              {
                id: "2p25-q6",
                num: "6",
                title: "Varianza de MCO y de VI",
                tags: ["VI", "Eficiencia"],
                statement: "<p>Escriba las expresiones de la varianza de los estimadores MCO y VI. Explique las diferencias entre ambas.</p>",
                answer: "<p>En el modelo simple, <i>Var(β̂<sub>MCO</sub>|X)=σ<sup>2</sup>/Σ(X<sub>i</sub>−X̄)<sup>2</sup></i>. Para VI, <i>Var(β̂<sub>VI</sub>|Z,X)=σ<sup>2</sup>/(n σ<sub>X</sub><sup>2</sup> ρ<sub>XZ</sub><sup>2</sup>)</i>, donde <i>ρ<sub>XZ</sub></i> es la correlación entre X y Z; en forma matricial, <i>σ<sup>2</sup>(Z′X)<sup>−1</sup>Z′Z(X′Z)<sup>−1</sup></i>. La varianza VI es mayor porque <i>ρ<sub>XZ</sub><sup>2</sup>&lt;1</i>: el instrumento solo usa la parte de X correlacionada con Z. Si el instrumento es débil, <i>ρ<sub>XZ</sub></i> es cercano a cero y la varianza explota. MCO es más eficiente cuando X es exógena, pero es inconsistente si hay endogeneidad; VI sacrifica eficiencia para ganar consistencia.</p>",
                guide: ["Escribí ambas fórmulas.", "Interpretá ρ_XZ² como fuerza del instrumento.", "Conclusión: trade-off eficiencia/consistencia."],
                classes: [CL9],
                source: "Guía elaborada a partir de la clase 9"
              }
            ],
            practice: [
              {
                id: "2p25-p1",
                num: "8",
                title: "estados_sce.rda: salario, heterocedasticidad y cuarto de nacimiento",
                dataset: "estados_sce.rda",
                tags: ["R", "Heterocedasticidad", "VI", "Hausman"],
                statement: "<p>21.567 trabajadores nacidos entre 1930 y 1939 en EE.UU. Se explica <i>log(wage)</i> por educación, edad, estado civil y área metropolitana.</p>",
                answer: "<p>El ejercicio combina diagnóstico de heterocedasticidad, MCGF y endogeneidad de la educación usando el trimestre de nacimiento (<i>qob</i>) como instrumento. Es un caso clásico de VI con variable binaria de nacimiento.</p>",
                incisos: [
                  { label: "a", ask: "Interprete el gráfico de residuos y realice las pruebas formales. Concluya.", answer: "Si el gráfico muestra dispersión creciente con los ajustados, hay indicio de heterocedasticidad; confirmá con Breusch-Pagan y White. H0: homocedasticidad; p&lt;0,05 → rechazás. Concluí que los ee MCO no son válidos y que conviene corregir.", code: "mod <- lm(log(wage) ~ edu + age + married + smsa, data = estados_sce)\nplot(fitted(mod), resid(mod))\nlibrary(lmtest)\nbptest(mod)\nbptest(mod, ~ fitted(mod) + I(fitted(mod)^2))" },
                  { label: "b", ask: "Estime con un método asintóticamente más eficiente bajo Var(u|X)=σ²exp(δ0+δ1edu+δ2age+δ3married+δ4smsa). Suponga que la varianza puede estar mal especificada; compare tres métodos.", answer: "Estimá la auxiliar <code>log(res²) ~ edu + age + married + smsa</code>, calculá ĥ=exp(ajuste), y corré WLS con pesos 1/ĥ. Compará MCO, WLS y MCO robusto. Si la forma es correcta, WLS es más eficiente; si está mal, WLS sigue consistente bajo exogeneidad pero puede no ser eficiente, y los robustos corrigen la inferencia.", code: "aux <- lm(log(resid(mod)^2) ~ edu + age + married + smsa, data = estados_sce)\nhhat <- exp(fitted(aux))\nmod_wls <- lm(log(wage) ~ edu + age + married + smsa, data = estados_sce, weights = 1/hhat)\nsummary(mod_wls)\nlibrary(sandwich)\ncoeftest(mod, vcov = vcovHC)" },
                  { label: "c", ask: "Educación endógena: use qob como instrumento. Justifique, interprete y deje las ecuaciones de cada etapa.", answer: "Primera etapa: <code>edu ~ qob + age + married + smsa</code>; segunda: <code>ivreg(log(wage) ~ edu + age + married + smsa | qob + age + married + smsa)</code>. Relevancia: qob debe predecir educación; exogeneidad: qob no debe afectar el salario por otro canal (discutible, porque el trimestre de nacimiento puede afectar otras cosas). Interpretá β_edu como cambio porcentual aproximado. Reportá ambas ecuaciones.", code: "etapa1 <- lm(edu ~ qob + age + married + smsa, data = estados_sce)\nsummary(etapa1)\nlibrary(AER)\niv <- ivreg(log(wage) ~ edu + age + married + smsa | qob + age + married + smsa, data = estados_sce)\nsummary(iv)" },
                  { label: "d", ask: "¿Las estimaciones MCO y MC2E difieren? Realice el contraste y concluya.", answer: "Hausman: H0 no endogeneidad (MCO consistente). Compará β_edu MCO vs VI; si la diferencia es grande y el test rechaza, hay endogeneidad y MC2E es preferible. También podés usar los residuos de la primera etapa en la estructural. No interpretes una diferencia puntual sin el test.", code: "library(AER)\nsummary(iv, diagnostics = TRUE)\n# o control function:\nres1 <- resid(etapa1)\nsummary(lm(log(wage) ~ edu + age + married + smsa + res1, data = estados_sce))" }
                ],
                guide: ["Graficá residuos antes de testear.", "BP/White: H0 homocedasticidad.", "En VI, relevancia y exogeneidad por separado.", "Hausman: H0 no endogeneidad."],
                classes: [CL6, CL9, CL10],
                source: "Práctica 2P 2025; guía elaborada"
              },
              {
                id: "2p25-p2",
                num: "9",
                title: "bbl1.rda: productividad, estacionalidad y Prais-Winsten",
                dataset: "bbl1.rda",
                tags: ["R", "Series", "Estacionalidad", "Prais-Winsten"],
                statement: "<p>Datos trimestrales de Canadá, 1984-2004. Se explica <i>log(prod)</i> por <i>log(rw)</i> y tasa de desempleo (<i>U</i>).</p>",
                answer: "<p>El ejercicio pide estacionalidad y tendencia, diagnóstico de autocorrelación y corrección por Prais-Winsten, más una comparación en diferencias. Es el flujo completo de series.</p>",
                incisos: [
                  { label: "a", ask: "Estime un modelo que permita contrastar estacionalidad y tendencia lineal. Realice las pruebas y concluya.", answer: "Agregá tendencia y dummies trimestrales; contrastá la tendencia con un t y la estacionalidad con un F conjunto. Si rechazás, incluí ambos componentes.", code: "library(dynlm)\nbase_ts <- ts(bbl1, start = c(1984,1), end = c(2004,4), frequency = 4)\nmod <- dynlm(log(prod) ~ log(rw) + U, data = base_ts)\nmod_est <- dynlm(log(prod) ~ log(rw) + U + trend(base_ts) + season(base_ts), data = base_ts)\nsummary(mod_est)\nanova(mod, mod_est)" },
                  { label: "b", ask: "Se sospecha ρ>0. Grafique y haga una prueba formal, sabiendo que las variables son contemporáneamente exógenas y se rechaza Breusch-Pagan.", answer: "Graficá residuos y lag plot; con BP rechazado, usá BG con vcovHAC o el t de ρ robusto. H0: ρ=0 vs H1: ρ>0. Si el p es menor, hay autocorrelación positiva.", code: "res <- residuals(mod_est)\nres_ts <- ts(res, start = c(1984,1), frequency = 4)\nplot(res_ts)\nlag.plot(res_ts, do.lines = FALSE)\nlibrary(lmtest)\nbgtest(mod_est, order = 1)\ncoeftest(mod_est, vcov = vcovHAC)" },
                  { label: "c", ask: "Estime por Prais-Winsten, deje ρ estimado y comente.", answer: "Usá <code>prais_winsten</code>, reportá ρ̂ y compará coeficientes y ee con MCO. Si ρ̂ es alto, la corrección puede cambiar la significancia.", code: "library(prais)\npw <- prais_winsten(log(prod) ~ log(rw) + U, data = bbl1, index = \"time\")\nsummary(pw)" },
                  { label: "d", ask: "Grafique las series en diferencias y estime nuevamente el modelo inicial. Saque conclusiones.", answer: "Diferenciá las series y estimá el modelo en Δ. Si la autocorrelación desaparece y los coeficientes cambian, puede haber relación espuria o no estacionariedad en niveles. Interpretá en cambios, no en niveles.", code: "d_prod <- diff(log(bbl1$prod))\nd_rw <- diff(log(bbl1$rw))\nd_U <- diff(bbl1$U)\nsummary(lm(d_prod ~ d_rw + d_U))" }
                ],
                guide: ["Tendencia y estacionalidad son componentes distintos.", "Con hetero, usá HAC para el test de autocorrelación.", "Prais-Winsten conserva la primera observación.", "En diferencias, cambia la interpretación."],
                classes: [CL7, CL8],
                source: "Práctica 2P 2025; guía elaborada"
              }
            ]
          }
        ]
      },
      {
        id: "recup-2p-2025",
        title: "Recuperatorio del segundo parcial 2025",
        date: "18/12/25",
        source: "Examen de cátedra. Las respuestas son una guía elaborada a partir del contenido de las clases; no hay solución oficial publicada para esta copia.",
        note: "Tema 2. La teoría es exigente: MCP, Ω con hetero y autocorrelación, AR(3), proxy versus MC2E y el estatus de las series.",
        variants: [
          {
            id: "recup-2p-2025-t2",
            name: "Tema 2",
            theory: [
              {
                id: "rec25-q1",
                num: "1",
                title: "MCP con h_i=1/X_i",
                tags: ["MCP", "Heterocedasticidad"],
                statement: "<p>Dado <i>h<sub>i</sub>=1/X<sub>i</sub></i>:</p><p><b>a.</b> Demuestre qué transformación de las variables hace homocedástico el término de error.</p><p><b>b.</b> Deje expresados el ponderador y la expresión matricial del estimador MCP.</p>",
                answer: "<p><b>a.</b> <i>Var(u<sub>i</sub>|X)=σ<sup>2</sup>h<sub>i</sub>=σ<sup>2</sup>/X<sub>i</sub></i>. Multiplicá la ecuación por <i>1/√h<sub>i</sub>=√X<sub>i</sub></i>: <i>√X<sub>i</sub>Y<sub>i</sub>=β<sub>0</sub>√X<sub>i</sub>+β<sub>1</sub>√X<sub>i</sub>X<sub>1i</sub>+…+√X<sub>i</sub>u<sub>i</sub></i>. El error transformado tiene varianza <i>σ<sup>2</sup></i>.</p><p><b>b.</b> El ponderador es <i>w<sub>i</sub>=1/h<sub>i</sub>=X<sub>i</sub></i>. En forma matricial, <i>β̂<sub>MCP</sub>=(X′WX)<sup>−1</sup>X′WY</i>, con <i>W=diag(w<sub>1</sub>,…,w<sub>n</sub>)=diag(X<sub>1</sub>,…,X<sub>n</sub>)</i>. Si <i>h<sub>i</sub></i> se estima, se reemplaza por <i>ĥ<sub>i</sub></i> y el método es MCGF.</p>",
                guide: ["Dividí por √h_i.", "Mostrá que la varianza del error transformado es σ².", "Escribí W y la fórmula matricial."],
                classes: [CL6],
                source: "Guía elaborada a partir de la clase 6"
              },
              {
                id: "rec25-q2",
                num: "2",
                title: "Ω con heterocedasticidad y autocorrelación",
                tags: ["Ω", "Heterocedasticidad", "Autocorrelación"],
                statement: "<p><b>a.</b> Con errores heterocedásticos y autocorrelacionados, ¿cómo resulta la matriz Ω? Explique qué representa y cuál es su rango.</p><p><b>b.</b> Suponiendo errores heterocedásticos y autocorrelacionados, explique qué supuesto debe verificarse primero y por qué.</p>",
                answer: "<p><b>a.</b> Ω es la matriz de varianzas-covarianzas de los errores condicional en X. Combina ambas estructuras: en la diagonal, <i>σ<sup>2</sup>h<sub>i</sub></i>; fuera de la diagonal, covarianzas no nulas, por ejemplo <i>σ<sup>2</sup>ρ<sup>|i−j|</sup>√(h<sub>i</sub>h<sub>j</sub>)</i> para un AR(1) con heterocedasticidad. Es simétrica y, si <i>h<sub>i</sub>&gt;0</i> y <i>|ρ|&lt;1</i>, de rango completo (invertible). No es diagonal ni escalar.</p><p><b>b.</b> Primero hay que verificar la exogeneidad, <i>E(u|X)=0</i> (o al menos que X no esté correlacionada con el error). MCG/MCGF corrige la estructura de la varianza, pero no el sesgo por endogeneidad. Si X está correlacionada con u, la transformación mantiene el sesgo y el estimador sigue siendo inconsistente. Recién después se discute la forma de Ω y la eficiencia.</p>",
                guide: ["Escribí la estructura combinada de Ω.", "Rango completo si h_i>0 y |ρ|<1.", "La exogeneidad es la condición previa; GLS no corrige endogeneidad."],
                classes: [CL6, CL8],
                source: "Guía elaborada a partir de las clases 6 y 8"
              },
              {
                id: "rec25-q3",
                num: "3",
                title: "Contraste de autocorrelación AR(3)",
                tags: ["Breusch-Godfrey", "AR(3)"],
                statement: "<p>Suponga errores que siguen un modelo autorregresivo de orden 3, AR(3). Construya el contraste correspondiente, escribiendo las ecuaciones a estimar en cada paso, el estadístico de prueba y su distribución.</p>",
                answer: "<p>El contraste de Breusch-Godfrey para AR(3) tiene estos pasos. <b>1.</b> Estimá el modelo original por MCO y obtené los residuos <i>û<sub>t</sub></i>. <b>2.</b> Estimá la regresión auxiliar <i>û<sub>t</sub>=α<sub>0</sub>+α<sub>1</sub>X<sub>t</sub>+…+ρ<sub>1</sub>û<sub>t−1</sub>+ρ<sub>2</sub>û<sub>t−2</sub>+ρ<sub>3</sub>û<sub>t−3</sub>+v<sub>t</sub></i>. <b>3.</b> Contrastá <i>H<sub>0</sub>: ρ<sub>1</sub>=ρ<sub>2</sub>=ρ<sub>3</sub>=0</i>. El estadístico es <i>LM=nR<sup>2</sup></i> de la auxiliar, que bajo H0 se distribuye <i>χ<sup>2</sup><sub>3</sub></i>; alternativamente, un <i>F</i> con 3 grados de libertad en el numerador. Si rechazás, hay evidencia de autocorrelación hasta orden 3. Con heterocedasticidad, usá una versión robusta/HAC.</p>",
                guide: ["Residuos MCO.", "Auxiliar con 3 rezagos de û y las X.", "LM=nR² ~ χ²_3 o F.", "H0: los 3 coeficientes de rezagos son cero."],
                classes: [CL8],
                source: "Guía elaborada a partir de la clase 8"
              },
              {
                id: "rec25-q4",
                num: "4",
                title: "Proxy sesgado y MC2E con dos instrumentos",
                tags: ["Proxy", "MC2E", "Hausman"],
                statement: "<p>Modelo con dos variables explicativas, <i>X<sub>1</sub></i> endógena.</p><p><b>a.</b> Demuestre que el coeficiente de <i>X<sub>1</sub></i> será sesgado si se usa una variable proxy para la variable inobservable <i>X<sub>3</sub>*</i>, tal que <i>X<sub>3</sub>*=δ<sub>0</sub>+δ<sub>1</sub>X<sub>1</sub>+δ<sub>3</sub>X<sub>3</sub>+v<sub>2</sub></i>.</p><p><b>b.</b> Si se dispone de 2 instrumentos para <i>X<sub>1</sub></i> y se estima por MC2E, desarrolle el contraste de Hausman y explique por qué rechazar H0 es señal de endogeneidad.</p>",
                answer: "<p><b>a.</b> Modelo verdadero: <i>Y=β<sub>0</sub>+β<sub>1</sub>X<sub>1</sub>+β<sub>2</sub>X<sub>2</sub>+β<sub>3</sub>X<sub>3</sub>*+u</i>. Sustituyendo <i>X<sub>3</sub>*</i>: <i>Y=β<sub>0</sub>+β<sub>3</sub>δ<sub>0</sub>+(β<sub>1</sub>+β<sub>3</sub>δ<sub>1</sub>)X<sub>1</sub>+(β<sub>2</sub>+β<sub>3</sub>δ<sub>2</sub>)X<sub>2</sub>+β<sub>3</sub>δ<sub>3</sub>X<sub>3</sub>+(β<sub>3</sub>v<sub>2</sub>+u)</i>. El coeficiente que acompaña a <i>X<sub>1</sub></i> es <i>β<sub>1</sub>+β<sub>3</sub>δ<sub>1</sub></i>; si <i>δ<sub>1</sub>≠0</i>, el proxy deja sesgo. Solo si la variable omitida no se correlaciona con X1 condicional en el proxy y X2 (<i>δ<sub>1</sub>=0</i>) el coeficiente de X1 queda limpio.</p><p><b>b.</b> MC2E con dos instrumentos: primera etapa <i>X<sub>1</sub>=π<sub>0</sub>+π<sub>1</sub>Z<sub>1</sub>+π<sub>2</sub>Z<sub>2</sub>+π<sub>3</sub>X<sub>2</sub>+v</i>; segunda etapa con <i>X̂<sub>1</sub></i>. Hausman compara <i>β̂<sub>MCO</sub></i> y <i>β̂<sub>MC2E</sub></i>: bajo <i>H<sub>0</sub></i> (no endogeneidad), ambos son consistentes y la diferencia debe ser pequeña; si se rechaza, la diferencia sistemática indica que MCO está sesgado y MC2E corrige. El test se puede implementar con los residuos de la primera etapa en la estructural: si su coeficiente es significativo, hay endogeneidad. Rechazar H0 no prueba que los instrumentos sean válidos; solo que hay un problema de endogeneidad que justifica MC2E.</p>",
                guide: ["Sustituí X3* en el modelo verdadero.", "Leé el coeficiente contaminado β1+β3δ1.", "En MC2E, primera etapa con ambos instrumentos.", "Hausman: H0 no endogeneidad; rechazo → MC2E."],
                classes: [CL9, CL10],
                source: "Guía elaborada a partir de las clases 9 y 10"
              },
              {
                id: "rec25-q5",
                num: "5",
                title: "Verdadero o falso: series de tiempo como datos poblacionales",
                tags: ["V/F", "Series"],
                statement: "<p>Justifique si la siguiente afirmación es verdadera o falsa: «Las observaciones de series temporales son datos poblacionales, dado que son las únicas observaciones disponibles de las variables a analizar».</p>",
                answer: "<p><b>Falsa.</b> Que sean las únicas observaciones disponibles no las convierte en población. Son una realización de un proceso estocástico; la población es el conjunto de trayectorias posibles que el proceso podría haber generado. La aleatoriedad proviene de los shocks, no de un muestreo de unidades. Confundir realización con población lleva a creer que no hace falta inferencia o que el error estándar no aplica.</p>",
                guide: ["Definí proceso, realización y población.", "La aleatoriedad no depende del muestreo de unidades.", "Consecuencia para inferencia."],
                classes: [CL7],
                source: "Guía elaborada a partir de la clase 7"
              }
            ],
            practice: [
              {
                id: "rec25-p1",
                num: "6",
                title: "demanda_recreacion2.rda: heterocedasticidad y FGLS",
                dataset: "demanda_recreacion2.rda",
                tags: ["R", "Heterocedasticidad", "White"],
                statement: "<p>Viajes en embarcaciones recreativas en el lago Somerville (Texas), 1980. Se explica <i>trips</i> por calidad, ski, userfee, cost e income.</p>",
                answer: "<p>El ejercicio pide detectar heterocedasticidad con gráficos y contrastes, y corregir con un método más eficiente. Es una aplicación directa de la clase 6.</p>",
                incisos: [
                  { label: "a", ask: "Grafique para detectar heterocedasticidad e interprete.", answer: "Graficá residuos vs ajustados y vs cada X. Un patrón de embudo o dispersión creciente sugiere hetero. No alcanza con el gráfico: confirmalo con pruebas.", code: "mod <- lm(trips ~ quality + ski + userfee + cost + income, data = demanda_recreacion2)\nplot(fitted(mod), resid(mod))\nplot(demanda_recreacion2$income, resid(mod))" },
                  { label: "b", ask: "Breusch-Pagan y White. Conclusiones.", answer: "H0: homocedasticidad. Si p&lt;0,05 en BP o White, rechazás y concluís hetero. White es más general; BP supone una forma lineal de la varianza.", code: "library(lmtest)\nbptest(mod)\nbptest(mod, ~ fitted(mod) + I(fitted(mod)^2))" },
                  { label: "c", ask: "Estime un método asintóticamente más eficiente que MCO y compare.", answer: "Auxiliar log(res²) ~ X, ĥ=exp(ajuste), WLS con 1/ĥ. Compará coeficientes/ee con MCO y robustos. Si el modelo de varianza es correcto, WLS es más eficiente.", code: "aux <- lm(log(resid(mod)^2) ~ quality + ski + userfee + cost + income, data = demanda_recreacion2)\nhhat <- exp(fitted(aux))\nmod_wls <- lm(trips ~ quality + ski + userfee + cost + income, data = demanda_recreacion2, weights = 1/hhat)\nsummary(mod_wls)" }
                ],
                guide: ["Gráfico + BP/White.", "WLS con pesos 1/ĥ.", "Compará ee, no solo coeficientes."],
                classes: [CL6],
                source: "Práctica recuperatorio 2P 2025; guía elaborada"
              },
              {
                id: "rec25-p2",
                num: "7",
                title: "revistas2.rda: calidad no observable y proxy",
                dataset: "revistas2.rda",
                tags: ["R", "Proxy", "Endogeneidad"],
                statement: "<p>Suscripciones (<i>subs</i>) en función de precio, año de fundación y citas; la calidad se mide con <i>society</i>, que indica si la revista es publicada por una sociedad científica. Deje el modelo con la variable inobservable y el estimado, e interprete el coeficiente.</p>",
                answer: "<p>Modelo verdadero: <i>subs=β<sub>0</sub>+β<sub>1</sub>price+β<sub>2</sub>foundingyear+β<sub>3</sub>citations+β<sub>4</sub>quality+u</i>, con <i>quality</i> no observable. Modelo estimado con proxy: <i>subs=α<sub>0</sub>+α<sub>1</sub>price+α<sub>2</sub>foundingyear+α<sub>3</sub>citations+α<sub>4</sub>society+v</i>. Interpretación: <i>α<sub>1</sub></i> es la asociación entre precio y suscripciones condicional en las otras variables y en el proxy de calidad; si la calidad no está bien capturada, no es un efecto causal. <i>α<sub>4</sub></i> mide la diferencia media de suscripciones entre revistas de sociedad y no sociedad, condicional en precio, antigüedad y citas. La consistencia del coeficiente de interés depende de que <i>E(quality|X,society)</i> sea lineal y de que el proxy capture la parte relevante; si la calidad está correlacionada con el precio, el proxy no resuelve la endogeneidad.</p>",
                guide: ["Escribí el modelo con quality en el error.", "Agregá society como proxy.", "Interpretá price y society condicional.", "Aclará el supuesto de proxy."],
                classes: [CL9],
                source: "Práctica recuperatorio 2P 2025; guía elaborada"
              },
              {
                id: "rec25-p3",
                num: "8",
                title: "Grossarl2.rda: tendencia, quiebre y autocorrelación",
                dataset: "Grossarl2.rda",
                tags: ["R", "Series", "Chow", "Prais-Winsten"],
                statement: "<p>Datos anuales de Grossarl (Austria), siglos XVIII y XIX. Se explica el logaritmo de la proporción de nacimientos ilegítimos por regímenes políticos y matrimonios.</p>",
                answer: "<p>El ejercicio combina tendencia, cambio estructural, diagnóstico de autocorrelación y FGLS. La clave es ordenar los pasos: primero tendencia, después quiebre, después residuos.</p>",
                incisos: [
                  { label: "a", ask: "Contraste la sospecha de que los nacimientos ilegítimos crecen con el tiempo.", answer: "Incluí una tendencia lineal y contrastá su coeficiente con un t. H0: β_t=0. Si rechazás, hay evidencia de tendencia; graficá para ver si es lineal o cuadrática.", code: "mod <- lm(lfraction ~ politics + marriages, data = Grossarl2)\nmod_t <- lm(lfraction ~ politics + marriages + time, data = Grossarl2)\nsummary(mod_t)" },
                  { label: "b", ask: "Prueba de cambio estructural cuando el régimen pasa a Alta Austria (1816).", answer: "Chow en 1816: estimá el modelo restringido y las dos submuestras; calculá <i>F=[(SCR<sub>R</sub>−(SCR<sub>1</sub>+SCR<sub>2</sub>))/p]/[(SCR<sub>1</sub>+SCR<sub>2</sub>)/(n−2p)]</i>. H0: mismos coeficientes antes y después. Si rechazás, hay cambio estructural.", code: "library(strucchange)\nsctest(lfraction ~ politics + marriages, type = \"Chow\", point = 1816)" },
                  { label: "c", ask: "Interprete el gráfico de residuos y contraste autocorrelación de primer y segundo orden (variables estrictamente exógenas, homocedasticidad no rechazada).", answer: "El lag plot con pendiente positiva sugiere autocorrelación positiva; si los puntos se dispersan, no. Usá BG con order=1 y order=2; H0: no autocorrelación hasta ese orden. Con homocedasticidad y exogeneidad estricta, el test clásico es válido.", code: "library(lmtest)\nbgtest(mod, order = 1)\nbgtest(mod, order = 2)" },
                  { label: "d", ask: "Estime por un método asintóticamente más eficiente que MCO, deje ρ y comente.", answer: "Prais-Winsten o Cochrane-Orcutt. Reportá ρ̂, compará ee y significancia. Si ρ̂ es positivo alto, la corrección reduce la varianza y cambia conclusiones.", code: "library(prais)\npw <- prais_winsten(lfraction ~ politics + marriages, data = Grossarl2, index = \"time\")\nsummary(pw)" }
                ],
                guide: ["Tendencia: t y gráfico.", "Chow: fecha conocida y p parámetros.", "BG para orden 1 y 2.", "Prais-Winsten con ρ estimado."],
                classes: [CL7, CL8],
                source: "Práctica recuperatorio 2P 2025; guía elaborada"
              }
            ]
          }
        ]
      }
    ]
  });
})();
