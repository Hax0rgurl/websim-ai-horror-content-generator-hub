function renderCards(projects) {
    const cardGrid = document.querySelector('.card-grid');
    cardGrid.innerHTML = '';
    
    projects.forEach(project => {
        const card = document.createElement('a');
        card.className = 'card';
        card.href = project.url;
        card.target = '_blank';
        
        card.innerHTML = `
            <img src="${project.thumbnail}" alt="${project.name}" class="card-thumbnail">
            <div class="card-content">
                <h3 class="card-title">${project.name}</h3>
            </div>
        `;
        
        cardGrid.appendChild(card);
    });
}