/*~~~~~~~~~~~~~~~ TOGGLE BUTTON ~~~~~~~~~~~~~~~*/
const hamburger = document.getElementById("hamburger")
const closeBtn = document.getElementById("nav-close")
const navMenu = document.getElementById("nav-menu")
const navLinks = document.querySelectorAll(".nav-link")


navLinks.forEach((link) =>{
      link.addEventListener("click", ()=>{
            navMenu.classList.add("hidden")
      })
})
closeBtn.addEventListener("click",()=>{
      navMenu.classList.add("hidden")
})
hamburger.addEventListener("click",()=>{
      navMenu.classList.remove("hidden")
})

/*~~~~~~~~~~~~~~~ DARK LIGHT THEME ~~~~~~~~~~~~~~~*/
const html = document.querySelector("html")
const themeToggle = document.querySelector("#theme-toggle")

if(localStorage.getItem("mode") == "dark"){
      darkMode()
}else{
      lightMode()
}

themeToggle.addEventListener("click",()=>{
      if(localStorage.getItem("mode") == "light"){
            darkMode()
      }else{
            lightMode()
      }
})

function darkMode(){
      html.classList.add("dark")
      themeToggle.classList.replace("ri-moon-line", "ri-sun-line")
      localStorage.setItem("mode","dark")
}

function lightMode(){
      html.classList.remove("dark")
      themeToggle.classList.replace("ri-sun-line","ri-moon-line")
      localStorage.setItem("mode","light")
}

/*~~~~~~~~~~~~~~~ TABS ~~~~~~~~~~~~~~~*/
let tabs = document.querySelectorAll(".tab")
let indicator  = document.querySelector(".indicator")
const all = document.querySelectorAll(".work_card")
const brandings = document.querySelectorAll(".branding")
const uiuxs = document.querySelectorAll(".uiux")
const apps = document.querySelectorAll(".app")

indicator.style.width = tabs[0].getBoundingClientRect().width + "px";
indicator.style.left = tabs[0].getBoundingClientRect().left - tabs[0].parentElement.getBoundingClientRect().left + "px";

tabs.forEach(tab=>{
      tab.addEventListener("click",()=>{
            indicator.style.width = tab.getBoundingClientRect().width + "px";
            indicator.style.left = tab.getBoundingClientRect().left - tab.parentElement.getBoundingClientRect().left + "px";

            tabs.forEach(t=>t.classList.remove("text-whiteColor"))
            tab.classList.add("text-whiteColor")



            const tabVal = tab.getAttribute("data-tabs")

            all.forEach(item => item.style.display = "none")

            if(tabVal == "uiux"){
                  uiuxs.forEach( i => i.style.display = 'block')
            }else if(tabVal == "branding"){
                  brandings.forEach( i => i.style.display = 'block')
            }else if(tabVal == "app"){
                  apps.forEach( i => i.style.display = 'block')
            }else{
                  all.forEach( i => i.style.display = 'block')
            }
      })
})

/*~~~~~~~~~~~~~~~ CHANGE BACKGROUND HEADER ~~~~~~~~~~~~~~~*/

const chnageHeader = ()=>{

      const navbar = document.getElementById("navbar")
      const atag = document.querySelectorAll("nav ul li a")
      const themeToggle = document.getElementById("theme-toggle")
      const hamburger = document.getElementById("hamburger")
      const logo = document.getElementById("logo")
      const whiteLogo = document.getElementById("white-logo")


      if(this.scrollY >= 200){
            navbar.classList.add("bg-primaryColor")
            atag.forEach( a => a.classList.add("text-whiteColor"))

            themeToggle.classList.add("text-whiteColor")
            hamburger.classList.add("text-whiteColor")
      }else{
            navbar.classList.remove("bg-primaryColor")
            atag.forEach( a => a.classList.remove("text-whiteColor"))
            themeToggle.classList.remove("text-whiteColor")
            hamburger.classList.remove("text-whiteColor")
      }




}



window.addEventListener("scroll", chnageHeader)

/*~~~~~~~~~~~~~~~ SHOW SCROLL UP ~~~~~~~~~~~~~~~*/
const scrollUp = ()=>{
      const scrollUpBtn = document.querySelector("#scroll-up")

      if(this.scrollY >= 250){
            scrollUpBtn.classList.remove("-bottom-1/2")
            scrollUpBtn.classList.add("bottom-4")
      }else{
            scrollUpBtn.classList.add("-bottom-1/2")
            scrollUpBtn.classList.remove("bottom-4")
      }
}

window.addEventListener("scroll", scrollUp)

/*~~~~~~~~~~~~~~~ SCROLL SECTIONS ACTIVE LINK ~~~~~~~~~~~~~~~*/

const activeLink = () => {
    const sections = document.querySelectorAll('section')
    const navLinks = document.querySelectorAll(".nav-link")

    let current = "hero"

    sections.forEach(section => {
        const sectionTop = section.offsetTop;

        if (this.scrollY >= sectionTop - 60) {
            current = section.getAttribute("id")
        }
    })

    navLinks.forEach(item => {
        item.classList.remove("active")

        if (item.href.includes(current)) {
            item.classList.add("active")
        }
    })

}
window.addEventListener("scroll", activeLink)


/*~~~~~~~~~~~~~~~ SCROLL REVEAL ANIMATION ~~~~~~~~~~~~~~~*/
const sr = ScrollReveal({
    origin: "top",
    distance: "60px",
    duration: 2500,
    delay: 300,
    reset: true
})


sr.reveal(".hero__image")
sr.reveal(".hero__content", {origin:"bottom"})
sr.reveal(".hero__footer", {origin:"bottom",delay:1200})

sr.reveal(".service__top", {origin:"bottom"})
sr.reveal(".service__item", {origin:"bottom", interval: 300})

sr.reveal(".recent_works_top", {origin:"bottom"})
sr.reveal(".recent_works_tabs", {origin:"bottom",delay:800})
sr.reveal(".work_card", {origin:"bottom",delay:1200})

sr.reveal(".exp_top", {origin:"top"})
sr.reveal(".exp_card", {origin:"left", interval: 300})

sr.reveal(".edu_top", {origin:"top"})
sr.reveal(".edu_card", {origin:"left", interval: 300})


sr.reveal(".skills_top", {origin:"bottom"})
sr.reveal(".skills_card", {origin:"bottom", interval: 300})
 
sr.reveal(".blog_top", {origin:"top"})
sr.reveal(".blog_card", {origin:"top", interval: 300})

sr.reveal(".contact-form", {origin:"left"})
sr.reveal(".contact_item", {origin:"right", interval: 300})