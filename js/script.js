/* ===== Menu no celular ===== */
const menuBotao = document.querySelector('.menu-botao');
const menu = document.querySelector('#menu');

function abrirMenu(aberto) {
  menu.classList.toggle('aberto', aberto);
  menuBotao.setAttribute('aria-expanded', String(aberto));
  menuBotao.textContent = aberto ? 'Fechar' : 'Menu';
}

menuBotao.addEventListener('click', () => abrirMenu(!menu.classList.contains('aberto')));
menu.addEventListener('click', (evento) => {
  if (evento.target.closest('a')) abrirMenu(false);
});
document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && menu.classList.contains('aberto')) {
    abrirMenu(false);
    menuBotao.focus();
  }
});

/* ===== Portfólio: monta os projetos de js/projetos.js e aplica o filtro ===== */
const lista = document.querySelector('#lista-projetos');
const filtroAviso = document.querySelector('#filtro-aviso');
const filtros = document.querySelectorAll('[data-filtro]');

function mostrarProjetos(tipo) {
  const visiveis = PROJETOS.filter((projeto) => tipo === 'todos' || projeto.tipo === tipo);
  lista.innerHTML = visiveis.map((projeto) => `
    <article class="projeto">
      <svg viewBox="0 0 320 200" aria-hidden="true">${projeto.desenho}</svg>
      <h3>${projeto.titulo}</h3>
      <p>${projeto.descricao}</p>
      <p class="projeto__tec">${projeto.tecnologias.join(', ')}</p>
    </article>`).join('');
  return visiveis.length;
}

filtros.forEach((botao) => {
  botao.addEventListener('click', () => {
    filtros.forEach((outro) => outro.setAttribute('aria-pressed', String(outro === botao)));
    const total = mostrarProjetos(botao.dataset.filtro);
    filtroAviso.textContent = total === 1 ? '1 projeto' : `${total} projetos`;
  });
});

mostrarProjetos('todos');

/* ===== Entrada suave e item atual do menu ===== */
const revelar = document.querySelectorAll('.revelar');
const links = [...menu.querySelectorAll('a')];

if ('IntersectionObserver' in window) {
  const entrada = new IntersectionObserver((itens) => {
    itens.forEach((item) => {
      if (!item.isIntersecting) return;
      item.target.classList.add('visivel');
      entrada.unobserve(item.target);
    });
  }, { threshold: 0.1 });
  revelar.forEach((elemento) => entrada.observe(elemento));

  const secaoAtual = new IntersectionObserver((itens) => {
    itens.forEach((item) => {
      if (!item.isIntersecting) return;
      links.forEach((link) => {
        if (link.hash === `#${item.target.id}`) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main > section').forEach((secao) => secaoAtual.observe(secao));
} else {
  revelar.forEach((elemento) => elemento.classList.add('visivel'));
}

/* ===== Formulário ===== */
const formulario = document.querySelector('#formulario');
const retorno = document.querySelector('#retorno');
const campos = [...formulario.querySelectorAll('input, select, textarea')];

const MENSAGENS = {
  nome: 'Escreva seu nome.',
  email: 'Escreva um e-mail válido, como nome@exemplo.com.',
  servico: 'Escolha uma opção.',
  mensagem: 'Conte um pouco mais, com pelo menos 10 letras.'
};

function validar(campo) {
  const valido = campo.checkValidity() && campo.value.trim() !== '';
  campo.setAttribute('aria-invalid', String(!valido));
  document.querySelector(`#erro-${campo.id}`).textContent = valido ? '' : MENSAGENS[campo.id];
  return valido;
}

/* Depois do primeiro erro, corrige o aviso enquanto a pessoa digita */
campos.forEach((campo) => {
  campo.addEventListener('input', () => {
    if (campo.getAttribute('aria-invalid') === 'true') validar(campo);
  });
});

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  retorno.textContent = '';
  const invalidos = campos.filter((campo) => !validar(campo));
  if (invalidos.length > 0) {
    invalidos[0].focus();
    return;
  }
  /* Demonstração: nada é enviado. Em um site real, o envio (fetch) entra aqui. */
  retorno.textContent = 'Tudo certo com o formulário! Como esta é uma demonstração, nada foi enviado.';
  formulario.reset();
  campos.forEach((campo) => campo.removeAttribute('aria-invalid'));
});
