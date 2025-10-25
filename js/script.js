const $ = selector => document.querySelector(selector)

const fetchIPInfo = ip => {
    return fetch(`https://free.freeipapi.com/api/json/${ip}`)
        .then(res => res.json())
        .catch(err => console.error(err))
}

const $form = $('#form')
const $input = $('#input')
const $submit = $('#submit')
const $results = $('#results')

$form.addEventListener('submit', async (event) => {
    event.preventDefault();
    
    const {value} = $input;
    
    if (!value) return

    $submit.setAttribute('disabled', '');

    const ipInfo = await fetchIPInfo(value);

    if (ipInfo) {
        $results.style.display = 'block';
        $results.innerHTML = JSON.stringify(ipInfo, null, 2)
    }

    $submit.removeAttribute('disabled')
})