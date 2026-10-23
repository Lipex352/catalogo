const projects = [
    {
        id: 9,
        title: "Ishii Advogados",
        tag: "Direito de Família",
        image: "assets/ishii.png",
        url: "https://adv.ishiiadvogados.com/divorcio/",
        category: "familia"
    },
    {
        id: 10,
        title: "Eulálio Oliveira",
        tag: "Direito Bancário",
        image: "assets/eulalio.png",
        url: "https://escritorioeulaliooliveira.com.br/advogado-bancario/",
        category: ["bancario", "civil"]
    },
    {
        id: 11,
        title: "Finkler Advocacia",
        tag: "Direito Trabalhista",
        image: "assets/finkler.png",
        url: "https://adv.finkleradvocacia.com/",
        category: "trabalhista"
    },
    {
        id: 12,
        title: "FSG Advogados",
        tag: "Direito à Saúde",
        image: "assets/fsg.png",
        url: "https://www.fsgadvogados.com.br/",
        category: "civil"
    },
    {
        id: 13,
        title: "Veloso & Ferreira",
        tag: "Sucessões & Inventário",
        image: "assets/vfg.png",
        url: "https://vfgadvogados.com.br/inventario/",
        category: "familia"
    },
    {
        id: 14,
        title: "Carvalho Advocacia",
        tag: "Direito Trabalhista",
        image: "assets/carvalho.png",
        url: "https://carvalhoadvocaciaofc.com/",
        category: "trabalhista"
    },
    {
        id: 8,
        title: "Luís Garcia",
        tag: "Direito Tributário",
        image: "assets/luisgarcia.png",
        url: "https://advluisgarcia.com/tributario/",
        category: "tributario"
    },
    {
        id: 1,
        title: "Teixeira & Associados",
        tag: "Direito Civil & Digital",
        image: "assets/teixeira.png",
        url: "https://teixeiraassociados.com/",
        category: "civil"
    },
    {
        id: 2,
        title: "Nathalia Carneiro",
        tag: "Direito de Família",
        image: "assets/nathalia.png",
        url: "https://nathaliacarneiroadv.com/",
        category: "familia"
    },
    {
        id: 3,
        title: "Lando Bonatti",
        tag: "Sucessões & Família",
        image: "assets/lando.png",
        url: "https://landobonattiadv.com/",
        category: "familia"
    },
    {
        id: 4,
        title: "Ana Paula Boaventura",
        tag: "Direito de Família",
        image: "assets/boaventura.png",
        url: "https://advboaventura.com.br/familia/",
        category: "familia"
    },
    {
        id: 5,
        title: "Avallone Advogados",
        tag: "Direito Premium",
        image: "assets/avallone.png",
        url: "https://avalloneadvs.com/",
        category: "civil"
    },
    {
        id: 6,
        title: "Dar Trabalhista",
        tag: "Direito do Trabalho",
        image: "assets/dartrabalhista.png",
        url: "https://dartrabalhista.com/",
        category: "trabalhista"
    },
    {
        id: 7,
        title: "Robson Zilio",
        tag: "Direito do Trabalho",
        image: "assets/robsonzilio.png",
        url: "https://robsonzilioadv.com/trabalhista/",
        category: "trabalhista"
    }
];

function renderProjects(filter = 'all') {
    const grid = document.getElementById('catalogGrid');
    grid.innerHTML = '';

    const filtered = filter === 'all' 
        ? projects 
        : projects.filter(p => p.category === filter || (Array.isArray(p.category) && p.category.includes(filter)));

    filtered.forEach(project => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-img-container">
                <img src="${project.image}" alt="${project.title}" class="card-img" onerror="this.src='https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800'">
                <div class="card-overlay">
                    <a href="${project.url}" target="_blank" class="view-btn">VISUALIZAR PÁGINA</a>
                </div>
            </div>
            <div class="card-content">
                <span class="card-tag">${project.tag}</span>
                <h3 class="card-title">${project.title}</h3>
                <p class="card-desc">Landing page de alta conversão otimizada para advocacia premium.</p>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Initial render
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();

    // Filter logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Render filtered projects
            const filter = btn.getAttribute('data-filter');
            renderProjects(filter);
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.padding = '1rem 5%';
            header.style.background = 'rgba(5, 10, 20, 0.95)';
        } else {
            header.style.padding = '1.5rem 5%';
            header.style.background = 'var(--glass-bg)';
        }
    });
});
