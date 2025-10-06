// Mobile Sidebar Toggle
const hamburger = document.getElementById('hamburger')
const sidebar = document.getElementById('sidebar')
const closeSidebar = document.getElementById('close-sidebar')
const sidebarLinks = document.querySelectorAll('.sidebar-link')

// Create overlay
const overlay = document.createElement('div')
overlay.className = 'sidebar-overlay'
document.body.appendChild(overlay)

// Open sidebar
hamburger.addEventListener('click', () => {
  sidebar.classList.add('open')
  overlay.classList.add('active')
  hamburger.classList.add('active')
  document.body.style.overflow = 'hidden'
})

// Close sidebar
function closeSidebarMenu() {
  sidebar.classList.remove('open')
  overlay.classList.remove('active')
  hamburger.classList.remove('active')
  document.body.style.overflow = 'auto'
}

closeSidebar.addEventListener('click', closeSidebarMenu)
overlay.addEventListener('click', closeSidebarMenu)

// Close sidebar when clicking on links
sidebarLinks.forEach(link => {
  link.addEventListener('click', closeSidebarMenu)
})

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Active navigation link on scroll
const sections = document.querySelectorAll("section[id]")
const navLinks = document.querySelectorAll(".nav-link")

window.addEventListener("scroll", () => {
  let current = ""
  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.clientHeight
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id")
    }
  })

  navLinks.forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active")
    }
  })
})

// Form submission
const contactForm = document.querySelector(".contact-form")
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()
    alert("Thank you for your message! I will get back to you soon.")
    contactForm.reset()
  })
}

// Animate skill circles on scroll
const observerOptions = {
  threshold: 0.5,
  rootMargin: "0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate")
    }
  })
}, observerOptions)

document.querySelectorAll(".skill-item").forEach((item) => {
  observer.observe(item)
})
