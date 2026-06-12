const nameButton = document.getElementById('updateNameBtn')
nameButton.addEventListener('click', ()=>{
    const newName = prompt("Please enter a new username:")
    if (newName !== null && newName.trim() !== '') {
        document.getElementById('profileName').textContent = newName
    }
})

const roleButton = document.getElementById('updateRoleBtn')
roleButton.addEventListener('click', ()=>{
    const newRole = prompt('Please enter your new role: ')
    if (newRole !== null && newRole.trim() !== '') {
        document.getElementById('profileRole').textContent = newRole
    }
})

const toggleStatusButton = document.getElementById('toggleStatusBtn')
toggleStatusButton.addEventListener('click', ()=>{
    document.getElementById('profileCard').classList.toggle('active-status')
})

const changeImageButton = document.getElementById('changeImageBtn')
changeImageButton.addEventListener('click', ()=> {
    const newImage = prompt('Please enter a new image URL:')
    if (newImage !== null && newImage.trim() !== '') {
        document.getElementById('profileImage').src = newImage
    }
})