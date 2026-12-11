const tabs = document.querySelectorAll('[data-tab-target]')
const tabContents = document.querySelectorAll('[tab-content]')
const carousel = document.querySelector('.carousel')
const slides = carousel.querySelector('.slides')
const prev = carousel.querySelector('.prev')
const next = carousel.querySelector('.next')
let slideIndex = 0;

tabs.forEach(tab => {tab.addEventListener('click', () => {
    const target = document.querySelector(tab.dataset.tabTarget)
    tabContents.forEach(tabContent => {tabContent.classList.remove('active')})
    tabs.forEach(tab => {tab.classList.remove('active')})
    tab.classList.add('active')
    target.classList.add('active')
    })
})

prev.addEventListener('click', () => {
    slides.scrollBy({left: -slides.clientWidth, behavior: 'smooth'})
    slideIndex--
    updateArrowVisibility()
})

next.addEventListener('click', () => {
    slides.scrollBy({left: slides.clientWidth, behavior: 'smooth'})
    slideIndex++
    updateArrowVisibility()
})

updateArrowVisibility()

function updateArrowVisibility() {
    prev.classList.toggle('hidden', slideIndex === 0)
    next.classList.toggle('hidden', slideIndex === slides.getElementsByClassName('slide').length - 1)
}