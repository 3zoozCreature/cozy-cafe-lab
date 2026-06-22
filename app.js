
const bodyEl = document.querySelector('body')
const mainTitleEl = document.querySelector('#main-title')
const pEl = document.querySelector('p')
const colorBtnEl = document.querySelector('#bg-color-btn')
const highlightEl = document.querySelector('.highlight-title')
const pastUlEl = document.querySelector('#past-menu-items')
const specialUlEl = document.querySelector('#cafe-specialties')
const pastLiEl = document.createElement('li')
const specialLiEl = document.createElement('li')
const divEl = document.createElement('div')
const hEl = document.createElement('h3')
const pBlogEl = document.createElement('p')
const blogEl = document.querySelector('#blogs')

// Part 1
mainTitleEl.computedStyleMap.textAlign = 'center'
mainTitleEl.textContent = 'Welcome to the Cozy Cafe'


// Part 2
colorBtnEl.addEventListener('click', function () {
    bodyEl.style.backgroundColor = 'bisque'
})

// Part 3
pEl.textContent = 'it is what it is senior'

// Part 4
highlightEl.style.fontStyle = 'italic'


// Part 5
pastLiEl.textContent = 'Rose Cake'
pastUlEl.append(pastLiEl)


// Part 6
specialLiEl.textContent = 'Karak Tea'
specialUlEl.append(specialLiEl)


// Part 7
divEl.classList = '.blog-post'
hEl.style.fontStyle = 'italic'
divEl.append(hEl, pBlogEl)

hEl.textContent = 'checking if Karak is better than V60'
pBlogEl.textContent = 'idk never had V60 I like Karak'

blogEl.append(divEl)