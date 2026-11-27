async function intializeLogin() {
    var email = document.getElementById('emailLogin').value
    var senha = document.getElementById('senhaLogin').value
    try {
        const response = await fetch('./engine/user.json')
        const users = await response.json()
        const userValided = users.find(u =>
            u.email === email
            &&
            u.password === senha
        )

        if (userValided) {
            localStorage.setItem('usuarioAtual', JSON.stringify(userValided))
            console.log(userValided)
            setTimeout(() => {
                window.location.href = './dashboard.html'
            }, 3000);
        } else {
            alert('Erro ao processar o login, verifique os dados')
        }
    } catch (e) {
        console.error('Erro ao buscar os dados:', e)
    }
}

async function loadUserStorage() {
    const loadUser = JSON.parse(localStorage.getItem('usuarioAtual'))
    console.log(loadUser.extrato)
    if (loadUser.photoUrl != "") {
        document.getElementById("load-img").innerHTML = `<img src="${loadUser.photoUrl}" alt="${loadUser.name}" class="img-fluid rounded-start" width="100%">`
    } else {
        document.getElementById("load-img").innerHTML = `<img src="./assets/logo_claro.png" alt="Logo Padrão" class="img-fluid rounded-start" width="100%">`
    }
    document.getElementById("load-nome").innerText = loadUser.name
    document.getElementById("load-email").innerText = loadUser.email
    document.getElementById("load-data").innerText = new Date(Date.now()).toLocaleDateString('pt-BR')
    let coin = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-book text-warning" viewBox="0 0 16 16">
        <path d="M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783"/>
        </svg>
    `
    
    let money =`
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" class="bi bi-cash-coin text-warning" viewBox="0 0 16 16">
        <path fill-rule="evenodd" d="M11 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8m5-4a5 5 0 1 1-10 0 5 5 0 0 1 10 0"/>
        <path d="M9.438 11.944c.047.596.518 1.06 1.363 1.116v.44h.375v-.443c.875-.061 1.386-.529 1.386-1.207 0-.618-.39-.936-1.09-1.1l-.296-.07v-1.2c.376.043.614.248.671.532h.658c-.047-.575-.54-1.024-1.329-1.073V8.5h-.375v.45c-.747.073-1.255.522-1.255 1.158 0 .562.378.92 1.007 1.066l.248.061v1.272c-.384-.058-.639-.27-.696-.563h-.668zm1.36-1.354c-.369-.085-.569-.26-.569-.522 0-.294.216-.514.572-.578v1.1zm.432.746c.449.104.655.272.655.569 0 .339-.257.571-.709.614v-1.195z"/>
        <path d="M1 0a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h4.083q.088-.517.258-1H3a2 2 0 0 0-2-2V3a2 2 0 0 0 2-2h10a2 2 0 0 0 2 2v3.528c.38.34.717.728 1 1.154V1a1 1 0 0 0-1-1z"/>
        <path d="M9.998 5.083 10 5a2 2 0 1 0-3.132 1.65 6 6 0 0 1 3.13-1.567"/>
        </svg>
    `
    let troca = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-arrow-repeat text-warning" viewBox="0 0 16 16">
        <path d="M11.534 7h3.932a.25.25 0 0 1 .192.41l-1.966 2.36a.25.25 0 0 1-.384 0l-1.966-2.36a.25.25 0 0 1 .192-.41m-11 2h3.932a.25.25 0 0 0 .192-.41L2.692 6.23a.25.25 0 0 0-.384 0L.342 8.59A.25.25 0 0 0 .534 9"/>
        <path fill-rule="evenodd" d="M8 3c-1.552 0-2.94.707-3.857 1.818a.5.5 0 1 1-.771-.636A6.002 6.002 0 0 1 13.917 7H12.9A5 5 0 0 0 8 3M3.1 9a5.002 5.002 0 0 0 8.757 2.182.5.5 0 1 1 .771.636A6.002 6.002 0 0 1 2.083 9z"/>
        </svg>
    `
    
    let extrato = `<div class="badge text-bg-primary text-wrap" style="width: 8rem;margin-right: 15px;">
    Seus pontos: ${loadUser.pontos.toFixed(2)}
    </div>
    `
    for (let i = 0; i < loadUser.extrato.length; i++) {
    extrato += `
    <div class="list-group" style="margin-bottom: 2px; margin-top: 7px;">
        <a href="#" class="list-group-item list-group-item-action" aria-current="true">
            <div class="d-flex w-100 justify-content-between">
            <h5 class="mb-1">${loadUser.extrato[i].valor < 0 ? coin : loadUser.extrato[i].valor > 0 ? money : troca} ${loadUser.extrato[i].descricao}</h5>
            <small>${loadUser.extrato[i].valor}</small>
            </div>
            <small>${loadUser.extrato[i].data}</small>
        </a>
    </div>
    `
    }
    document.getElementById("login-extrato").innerHTML = extrato
    document.getElementById("load-extrato").innerHTML = extrato
}