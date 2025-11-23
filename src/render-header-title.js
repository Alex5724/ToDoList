export default function renderHeaderTitle(activeHeader) {
  const header = document.querySelector('header');
  const oldTitle = header.querySelector('.header-title');

  if (oldTitle) oldTitle.remove(); 

  const newTitle = document.createElement('h1');
  newTitle.className = 'header-title';
  newTitle.textContent = activeHeader;

  header.prepend(newTitle); 
}

