# Club de Padrinos FINANCO (manual para Claudio)

**Qué es (10/12/2026):** el programa para que los asociados inviten a familiares y amigos a sumarse a la cooperativa. Cada invitado que se inscribe y paga su anticipo le suma un punto a su padrino. **Hoy funciona con datos de prueba**: el club está en evaluación de la comisión directiva y la franja de arriba de cada pantalla lo avisa.

## Dónde está
- **Hub FINANCO → Club de Padrinos** (en «Más» del celular, en el menú lateral de la PC y en los atajos del inicio). Para vendedores, jefes y gerencia.
- **Mi FINANCO → Mis padrinazgos** (en «Más» y al final de «Tu camino a casa», en «Sumá a los tuyos al barrio»). Para cada asociado.
- **CRM:** el origen «Padrino» ya está disponible para los leads que llegan invitados por un asociado.

## En el Hub
- **Números:** padrinos que invitaron, invitados en curso, padrinazgos para confirmar y confirmados.
- **Para confirmar:** invitados que ya pagaron el anticipo. Gerencia toca **Confirmar** (aparece la hoja de FINANCO y el padrino suma el punto) o **No corresponde**. Vendedores y jefes lo ven, pero confirma solo gerencia.
- **Invitados en curso:** los que consultaron, están en entrevista o se inscribieron, con su padrino y su vendedor.
- **Ranking de padrinos** y **Niveles y beneficios**.
- **Restablecer datos de prueba** (solo gerencia) vuelve los datos de muestra al inicio.

## En Mi FINANCO
- **La tarjeta de padrino:** fondo crema con el borde verde bosque arriba, el nombre y el número de asociado, el nivel en una etiqueta, la hoja del logo de fondo y la silueta del barrio abajo. Los puntos se cuentan como **hojas**: una fila de cinco hojas que se van llenando (Padrino en la 1, De oro en la 3, Fundador en la 5) y una línea con cuánto falta para el siguiente nivel.
- **Dos formas de invitar:**
  1. **Mandale tu invitación:** Compartir por WhatsApp manda un mensaje sutil con un enlace a la página de invitación. Ahí el invitado ve «Ana te invitó a sumarte a FINANCO», tres datos del plan (anticipo desde USD 6.000, cuotas de USD 300, entregas desde la cuota 24 e inscripción sin cargo por venir invitado) y **un solo botón: Escribir a un asesor**, que abre WhatsApp con el mensaje listo («vengo de parte de Ana, asociada N° 1024…»). Si prefiere, deja su nombre, teléfono y horario para que lo llamen.
  2. **Pasanos su dato:** para quien no se lleva bien con el celular. El padrino carga nombre, teléfono y relación del invitado y marca que le avisó y está de acuerdo en que lo llamen. Sin esa marca no se puede enviar.
- Las dos formas aparecen en el Club de Padrinos del Hub como invitado en curso, con su teléfono y si fue «dato del padrino» o «pidió que lo llamen».
- **Tus invitados**, con el estado de cada uno, y la tabla de niveles con el suyo marcado.

## Niveles de prueba (los define la comisión directiva)
| Nivel | Invitados con anticipo | Beneficio |
|---|---|---|
| Padrino | 1 | Inscripción sin cargo para su invitado |
| Padrino de oro | 3 | Visita exclusiva a la obra y encuentro de vecinos |
| Padrino fundador | 5 | Su nombre en una placa o un banco del paseo con pérgolas |

## Qué ya llega al CRM (Code.gs v5, 10/12/2026)
- **Pasanos su dato** y **Quiero que me llamen** (página de invitación) crean un **lead nuevo en el CRM** con origen **Padrino**, asignado al vendedor del asociado que invitó.
- En las notas del lead queda quién lo invitó («Invitado por Ana Paz (asociado N° 1024)») y si fue dato del padrino (con la relación) o pidió que lo llamen (con el horario).
- Si el mismo teléfono ya está como lead nuevo, o se envía dos veces en 30 minutos, no se duplica.

## Pendiente para salir de prueba
- El botón Escribir a un asesor se habilita cuando gerencia cargue el WhatsApp de la cooperativa en los parámetros del plan (campo «whatsapp»). Mientras no esté, el botón aparece apagado y la página ofrece que lo llamen.
- Los puntos, niveles y confirmaciones siguen siendo de prueba (se guardan en cada teléfono).

## Reglas
- El punto se suma solo cuando el invitado paga el anticipo y gerencia lo confirma.
- El club no da ventajas en la licitación ni bonifica cuotas.
- Los datos de prueba se guardan solo en cada teléfono: no van a la hoja de la cooperativa. Cuando la comisión directiva apruebe el club, se conecta a la hoja.

## Para responder por voz
- «¿Cómo invito a alguien?» → En Mi FINANCO, Mis padrinazgos: mandale tu invitación por WhatsApp o pasanos su dato y lo llamamos.
- «Mi tío no sabe usar el celular» → Usá «Pasanos su dato»: cargás su nombre y teléfono y un asesor lo llama de tu parte.
- «¿Cuándo sumo una hoja?» → Cuando tu invitado paga su anticipo y la cooperativa lo confirma. Cada hoja es un punto.
- «¿Dónde confirmo un padrinazgo?» → En el Hub, Club de Padrinos, sección Para confirmar (solo gerencia).
- «¿Los datos son reales?» → Todavía no: son de prueba hasta que la comisión directiva apruebe el club.

**Dirección de arte usada:** la cabecera verde de Mi FINANCO con los puntos grandes y la barra al siguiente nivel; el gesto es la hoja del logo que se abre al confirmar un padrinazgo. La tarjeta de padrino es crema con la hoja de fondo y la silueta del barrio; las hojas ganadas brotan una por una al abrirla.

---
Desarrollado por The DOM Studio Web · WhatsApp 261-3431216 · thedomstudioweb@gmail.com
