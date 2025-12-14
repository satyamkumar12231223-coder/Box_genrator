let btn = document.querySelector('button');
let main = document.querySelector('main');

btn.addEventListener('click', function () {
    let div = document.createElement('div')

    let x = Math.floor(Math.random() * 100)
    let y = Math.floor(Math.random() * 100)

    let r = Math.floor(Math.random() * 256)
    let g = Math.floor(Math.random() * 256)
    let b = Math.floor(Math.random() * 256)



    div.style.height = '100px'
    div.style.width = '100px'
    // div.style.borderRadius = '10px'
    div.style.backgroundColor = `rgb(${r},${g},${b})`
    div.style.position = 'absolute'
    div.style.left = x + '%'
    div.style.top = y + '%'


    main.appendChild(div)
})