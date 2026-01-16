$(document).ready(function() {
    $('header button').click(function() {
        $('form').slideDown();
    })

    $('form').on('submit', function(e) {
        e.preventDefault();
        
        const receberTarefa = $('#nova-tarefa').val();

        if (receberTarefa === '') {
            alert('Digite uma tarefa !')
            return;
        }

        const novaTarefa = $(`<li>${receberTarefa}</li>`);
        
        $(novaTarefa).appendTo(`ul`);

        $(`#nova-tarefa`).val('');
        
    })

    $(`ul`).on('click', 'li', function() {
        $(this).toggleClass('concluida');
    });
})