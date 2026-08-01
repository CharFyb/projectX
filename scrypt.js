const select = document.getElementById('select')
const selectModal = document.getElementById('seleсtModal')
const openSelect = document.getElementById('openSelect')
const btnSelect = document.getElementById('btnSelect')
const boxSelect = document.getElementById('boxSelect')
select.addEventListener('click', () => {
    if (selectModal.style.display === 'none') {
        selectModal.style.display = 'block'

        


    } else {
        selectModal.style.display = 'none'
        boxSelect.style.borderTop = 'none'
        boxSelect.style.borderLeft = 'none'
        boxSelect.style.borderRight = 'none'
    }
})



