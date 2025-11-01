
(function(){
  var y = new Date().getFullYear();
  document.getElementById('year') && (document.getElementById('year').textContent = y);
  document.getElementById('year-2') && (document.getElementById('year-2').textContent = y);
  document.getElementById('year-3') && (document.getElementById('year-3').textContent = y);

  // máscaras simples
  function onlyDigits(s){return s.replace(/\D/g,'')}
  function maskCPF(v){ v=onlyDigits(v).slice(0,11); v=v.replace(/(\d{3})(\d)/,'$1.$2'); v=v.replace(/(\d{3})\.(\d{3})(\d)/,'$1.$2.$3'); v=v.replace(/(\d{3})\.(\d{3})\.(\d{3})(\d)/,'$1.$2.$3-$4'); return v; }
  function maskPhone(v){ v=onlyDigits(v).slice(0,11); if(v.length<=10) v=v.replace(/(\d{2})(\d)/,'($1) $2'); else v=v.replace(/(\d{2})(\d{5})(\d{4})/,'($1) $2-$3'); return v; }
  function maskCEP(v){ v=onlyDigits(v).slice(0,8); v=v.replace(/(\d{5})(\d)/,'$1-$2'); return v; }

  var cpf = document.getElementById('cpf');
  var tel = document.getElementById('telefone');
  var cep = document.getElementById('cep');
  function bind(el, fn){ if(!el) return; el.addEventListener('input', function(){ var pos=this.selectionStart; this.value=fn(this.value); this.setSelectionRange(pos,pos); }); }
  bind(cpf, maskCPF); bind(tel, maskPhone); bind(cep, maskCEP);

  var form = document.getElementById('registro');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      if(!form.checkValidity()){
        var invalid = form.querySelector(':invalid');
        invalid && invalid.focus();
        document.getElementById('form-status').textContent = 'Por favor corrija os campos em destaque.';
        return;
      }
      document.getElementById('form-status').textContent = 'Cadastro enviado com sucesso. Obrigado!';
      form.reset();
    });
  }

  // Doação (simulada)
  var donateBtns = document.querySelectorAll('.donate');
  donateBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      var amount = btn.getAttribute('data-amount');
      alert('Simulação: Obrigado pela intenção de doar R$' + amount + '. (Não é pagamento real)');
    });
  });
})();
