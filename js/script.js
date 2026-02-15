// Script simples: filtro de busca, toggle de tema e handlers mínimos
document.addEventListener('DOMContentLoaded', ()=>{
  const search = document.getElementById('search');
  const grid = document.getElementById('articlesGrid');
  const themeToggle = document.getElementById('themeToggle');
  const yearEl = document.getElementById('year');

  // Preencher ano no footer
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Filtro client-side por título
  if(search){
    search.addEventListener('input', (e)=>{
      const q = e.target.value.trim().toLowerCase();
      const cards = grid ? Array.from(grid.querySelectorAll('article.card')) : [];
      cards.forEach(card=>{
        const title = (card.dataset.title || card.querySelector('h3')?.textContent || '').toLowerCase();
        card.style.display = title.includes(q) ? '' : 'none';
      })
    })
  }

  // Toggle de tema (aplica classe .dark no body)
  if(themeToggle){
    themeToggle.addEventListener('click', ()=>{
      document.body.classList.toggle('dark');
      // armazena preferência simples
      const isDark = document.body.classList.contains('dark');
      try{ localStorage.setItem('vitawell:dark', isDark?'1':'0') }catch(e){}
    })

    // aplica preferência salva
    try{
      const saved = localStorage.getItem('vitawell:dark');
      if(saved === '1') document.body.classList.add('dark');
    }catch(e){}
  }

  // Simples tratamento do formulário de assinatura
  const subscribeForm = document.getElementById('subscribeForm');
  if(subscribeForm){
    subscribeForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const email = subscribeForm.querySelector('input[type="email"]').value;
      alert('Obrigado! Nós receberemos: ' + email);
      subscribeForm.reset();
    })
  }
});
