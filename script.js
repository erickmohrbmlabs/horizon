// Smooth scroll para links internos
document.addEventListener('DOMContentLoaded', function() {
    // Adicionar funcionalidade aos botões de CTA
    const ctaButtons = document.querySelectorAll('.btn-primary');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Aqui você pode adicionar a integração com seu sistema de pagamento
            // Por exemplo: redirecionar para checkout, abrir modal, etc.
            
            // Exemplo de ação (substitua pela sua lógica de checkout)
            alert('Redirecionando para o checkout...\n\nEm breve você será direcionado para finalizar sua compra!');
            
            // Exemplo de redirecionamento (descomente e ajuste conforme necessário)
            // window.location.href = 'https://seu-link-de-checkout.com';
        });
    });

    // Animação suave ao fazer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Aplicar animação aos cards
    const animatedElements = document.querySelectorAll('.benefit-card, .testimonial-card, .feature-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Efeito de hover nos cards
    const cards = document.querySelectorAll('.benefit-card, .testimonial-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-5px)';
        });
    });
});
