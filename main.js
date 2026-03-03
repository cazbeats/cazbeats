document.getElementById('year').textContent = new Date().getFullYear();

async function init() {
    try {
        const res = await fetch('data.json');
        const data = await res.json();
        
        renderServices(data.services);
        renderWhatIDo(data.whatIDo);
        renderWhyMe(data.whyMe);
        
        lucide.createIcons();
        initAnimations();
    } catch (error) {
        console.error('Error loading data:', error);
    }
}

function renderServices(services) {
    const container = document.getElementById('services-grid');
    services.forEach(service => {
        const card = document.createElement('div');
        card.className = 'service-card bg-brand-card border border-white/5 rounded-2xl p-6 group cursor-pointer';
        card.innerHTML = `
            <div class="service-icon-wrapper w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center text-zinc-400 mb-6">
                <i data-lucide="${service.icon}"></i>
            </div>
            <h3 class="font-display text-xl font-bold text-white group-hover:text-brand-purple transition-colors">${service.title}</h3>
        `;
        container.appendChild(card);
    });
}

function renderWhatIDo(items) {
    const container = document.getElementById('what-i-do-list');
    items.forEach(item => {
        const li = document.createElement('li');
        li.className = 'flex items-center gap-3 text-zinc-300';
        li.innerHTML = `
            <i data-lucide="check-circle-2" class="text-brand-blue w-5 h-5 flex-shrink-0"></i>
            <span>${item}</span>
        `;
        container.appendChild(li);
    });
}

function renderWhyMe(items) {
    const container = document.getElementById('why-me-list');
    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'bg-zinc-900/50 border border-white/5 p-4 rounded-xl flex items-start gap-3';
        div.innerHTML = `
            <i data-lucide="zap" class="text-brand-purple w-5 h-5 flex-shrink-0 mt-0.5"></i>
            <span class="text-sm font-medium text-zinc-200">${item}</span>
        `;
        container.appendChild(div);
    });
}

function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);
    
    gsap.utils.toArray('.gs-reveal').forEach(function(elem) {
        gsap.set(elem, { autoAlpha: 0, y: 30 });
        ScrollTrigger.create({
            trigger: elem,
            start: 'top 85%',
            onEnter: function() {
                gsap.to(elem, { duration: 0.8, autoAlpha: 1, y: 0, ease: 'power3.out' });
            }
        });
    });

    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg', 'border-white/10');
            navbar.classList.remove('border-white/5');
        } else {
            navbar.classList.remove('shadow-lg', 'border-white/10');
            navbar.classList.add('border-white/5');
        }
    });
}

document.addEventListener('DOMContentLoaded', init);
