// ============================================
// MARIANA VARIEDADES - JAVASCRIPT
// Funcionalidades interactivas
// ============================================

// FUNCIÓN 1: Cambiar color de títulos al pasar el mouse
document.querySelectorAll("h2, h3, h4").forEach((titulo) => {
  titulo.addEventListener("mouseenter", () => {
    titulo.style.color = "#f9d856"
    titulo.style.textShadow = "0 0 15px rgba(249, 216, 86, 0.5)"
    titulo.style.transition = "all 0.3s ease"
  })

  titulo.addEventListener("mouseleave", () => {
    titulo.style.color = ""
    titulo.style.textShadow = ""
  })
})

// FUNCIÓN 2: Agregar producto al carrito con alerta
function agregarAlCarrito(nombreProducto) {
  alert(`✅ ${nombreProducto} agregado a tu carrito.\n📞 Contáctanos por WhatsApp para finalizar tu compra.`)
  console.log("[v0] Producto agregado:", nombreProducto)
}

// FUNCIÓN 3: Validar y enviar formulario
document.getElementById("formularioContacto")?.addEventListener("submit", (e) => {
  e.preventDefault()

  const nombre = document.getElementById("nombre").value.trim()
  const email = document.getElementById("email").value.trim()
  const mensaje = document.getElementById("mensaje").value.trim()

  if (!nombre || !email || !mensaje) {
    alert("⚠️ Por favor completa todos los campos requeridos.")
    return
  }

  if (!validarEmail(email)) {
    alert("⚠️ Por favor ingresa un correo válido.")
    return
  }

  alert(`✅ ¡Gracias ${nombre}!\n\nTu mensaje ha sido recibido. Nos pondremos en contacto pronto al correo: ${email}`)

  // Simular envío (en producción sería a través de un backend)
  console.log("[v0] Formulario enviado:", {
    nombre,
    email,
    mensaje,
  })

  document.getElementById("formularioContacto").reset()
})

// Validar formato de email
function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// FUNCIÓN 4: Efecto suave al desplazarse (cambiar color de nav)
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header")
  if (window.scrollY > 50) {
    header.style.background = "linear-gradient(135deg, rgba(15, 15, 15, 0.95) 0%, rgba(26, 26, 26, 0.95) 100%)"
  } else {
    header.style.background = "linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%)"
  }
})

// FUNCIÓN 5: Animación de números en tarjetas de promoción
document.querySelectorAll(".promo-card, .producto-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px) scale(1.02)"
  })

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)"
  })
})

// FUNCIÓN 6: Animar la tabla de horarios
document.querySelectorAll(".horario-table tbody tr").forEach((row, index) => {
  row.style.animation = `slideIn 0.5s ease forwards`
  row.style.animationDelay = `${index * 0.1}s`
})

// FUNCIÓN 7: Enlace de WhatsApp dinámico
const btnWhatsApp = document.querySelector(".btn-whatsapp")
if (btnWhatsApp) {
  btnWhatsApp.addEventListener("click", (e) => {
    e.preventDefault()
    const numero = "+50282970494"
    const mensaje = "Hola Mariana, quiero conocer más sobre tus productos."
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`
    window.open(url, "_blank")
  })
}

// FUNCIÓN 8: Scroll suave para navegación interna
document.querySelectorAll("a[href^='#']").forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href")
    if (href !== "#" && document.querySelector(href)) {
      e.preventDefault()
      document.querySelector(href).scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// FUNCIÓN 9: Log de información de la página
console.log("%c🎉 Bienvenido a Mariana Variedades", "color: #d4af37; font-size: 16px; font-weight: bold;")
console.log("%c📞 WhatsApp: +502 8297-0494 | 📍 Guatemala", "color: #25d366; font-size: 12px;")
console.log("%cTienda online de Ropa y Quincallería de Calidad", "color: #9e9e9e; font-size: 12px;")

// Animación de carga
window.addEventListener("load", () => {
  document.body.style.opacity = "1"
  console.log("[v0] Página cargada completamente")
})
