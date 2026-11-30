function normalizeMessage(message: string): string {
  return message
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function getWebsiteChatQuickReplies(context = ""): string[] {
  const normalized = normalizeMessage(context);

  if (
    /\b(pago|pagos|transferencia|nequi|daviplata|efectivo|precio|costo|valor|medio)\b/.test(
      normalized,
    )
  ) {
    return [
      "¿Qué medios de pago aceptan?",
      "¿Cuánto cuesta el servicio?",
      "¿Cómo coordino el pago?",
    ];
  }
  if (
    /\b(manual|manuales|documentacion|documentos|documentar|procedimientos|limpieza|registros)\b/.test(
      normalized,
    )
  ) {
    return [
      "¿Qué manuales pueden elaborar?",
      "Quiero documentar limpieza",
      "¿Cómo adaptan los documentos a mi panadería?",
    ];
  }
  if (
    /\b(acompanamiento|seguimiento|implementar|implementacion|asesor|persona)\b/.test(normalized)
  ) {
    return [
      "¿En qué consiste el acompañamiento?",
      "¿Cómo hacen seguimiento a las mejoras?",
      "Quiero hablar con una persona",
    ];
  }
  if (
    /\b(diagnostico|evaluacion|evaluar|revision|revisar|procesos|mejora|prioridad)\b/.test(
      normalized,
    )
  ) {
    return [
      "¿Qué incluye el diagnóstico?",
      "¿Qué aspectos revisan?",
      "¿Qué debería mejorar primero?",
    ];
  }

  return [
    "¿Qué incluye el diagnóstico?",
    "¿Qué manuales pueden elaborar?",
    "¿En qué consiste el acompañamiento?",
    "¿Qué medios de pago aceptan?",
    "¿Qué servicios ofrecen?",
    "Quiero hablar con una persona",
  ];
}

export function getWebsiteChatReply(message: string): string {
  const normalized = normalizeMessage(message);

  if (
    /\b(hola|buenas|buenos dias|buenas tardes|buenas noches|menu|ayuda|servicios|opciones)\b/.test(
      normalized,
    )
  ) {
    return "¡Claro! Puedo orientarte sobre cuatro temas:\n\n• Diagnóstico: conocer el estado actual de tus procesos y definir prioridades.\n• Manuales: organizar y documentar la forma de trabajo de tu panadería.\n• Acompañamiento: poner en práctica mejoras y revisar avances.\n• Pagos: conocer los medios disponibles y coordinar el servicio.\n\nElige una pregunta rápida o cuéntame qué necesitas resolver.";
  }
  if (
    /\b(diagnostico|evaluacion|evaluar|revision|revisar|revisan|procesos|mejora|prioridad)\b/.test(
      normalized,
    )
  ) {
    return "El diagnóstico comienza con una conversación sobre tu panadería, sus procesos y los retos que quieres resolver. Revisamos las prácticas y la documentación que ya tienes, identificamos fortalezas y puntos por mejorar, y organizamos recomendaciones según su prioridad.\n\nPara empezar, puedes completar el diagnóstico breve de esta página. Responde las tres preguntas y verás una recomendación inicial. Si prefieres una revisión más detallada, cuéntame qué proceso te preocupa más.";
  }
  if (
    /\b(manual|manuales|documentacion|documentos|documentar|procedimientos|limpieza|registros)\b/.test(
      normalized,
    )
  ) {
    return "Elaboramos manuales y documentos de trabajo según la operación real de tu panadería; no usamos una plantilla genérica como sustituto de tus procesos. Primero organizamos la información disponible y acordamos qué hace falta documentar. Después estructuramos pasos, responsabilidades y registros necesarios, redactamos con lenguaje claro y revisamos el contenido contigo.\n\nDime qué te gustaría documentar —por ejemplo, limpieza, producción o manejo de registros— y te orientamos sobre cómo iniciar.";
  }
  if (
    /\b(acompanamiento|seguimiento|implementar|implementacion|asesor|persona)\b/.test(normalized)
  ) {
    return "El acompañamiento te ayuda a convertir las recomendaciones en acciones para tu panadería. Acordamos objetivos y prioridades, revisamos cómo avanza la implementación, resolvemos dudas y ajustamos los siguientes pasos según lo que vaya ocurriendo. El alcance y la frecuencia se definen contigo de acuerdo con tus necesidades.\n\n¿Qué mejora estás intentando implementar ahora? Si prefieres conversar directamente, puedes continuar por WhatsApp con una persona.";
  }
  if (
    /\b(pago|pagos|transferencia|nequi|daviplata|efectivo|precio|costo|valor|medio|aceptan|coordino)\b/.test(
      normalized,
    )
  ) {
    return "Puedes coordinar el pago por transferencia bancaria, Nequi o Daviplata; también se acepta efectivo para la atención presencial. El valor y el alcance se confirman contigo según el servicio y lo que necesites antes de que realices un pago.\n\nPara orientarte, dime si consultas por diagnóstico, elaboración de manuales o acompañamiento. No compartas claves, códigos de verificación ni datos bancarios confidenciales por el chat.";
  }

  return "Quiero orientarte mejor. ¿Tu consulta es sobre revisar procesos, elaborar manuales, implementar mejoras o coordinar un pago? Puedes elegir una pregunta rápida o escribir «menú» para ver todas las opciones.";
}
