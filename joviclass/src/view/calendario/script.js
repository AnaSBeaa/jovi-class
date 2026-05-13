/* Gera os dias do mês */
    var grade = document.getElementById('grade');
    var dias = [];
    for (var i = 1; i <= 28; i++) { dias.push(i + ''); }
    dias.push('29');
    dias.push('30/31');

    for (var i = 0; i < dias.length; i++) {
      var link = document.createElement('a');
      link.href = '../dentro-calendario/dentro-calendario.html';
      link.className = 'dia';
      link.innerHTML = '<span class="dia-num">' + dias[i] + '</span>'
                     + '<button class="btn-nota"><i class="fa-solid fa-circle-plus" aria-hidden="true"></i> ADICIONAR NOTA</button>';
      grade.appendChild(link);
    }