// ===== Scroll Animation =====
document.addEventListener('DOMContentLoaded', () => {
    // Fade-in 애니메이션 관찰자
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // 순차적 애니메이션을 위한 딜레이
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                fadeObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    fadeElements.forEach(element => {
        fadeObserver.observe(element);
    });

    // ===== 네비게이션 스크롤 효과 =====
    const nav = document.querySelector('.nav');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // 스크롤 방향에 따른 네비게이션 표시/숨김
        if (currentScroll > lastScroll && currentScroll > 100) {
            nav.style.transform = 'translateY(-100%)';
        } else {
            nav.style.transform = 'translateY(0)';
        }
        
        // 배경 투명도 조절
        if (currentScroll > 50) {
            nav.style.background = 'rgba(15, 15, 15, 0.95)';
        } else {
            nav.style.background = 'rgba(15, 15, 15, 0.8)';
        }
        
        lastScroll = currentScroll;
    });

    // ===== 네비게이션 링크 활성화 =====
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    const activateNavLink = () => {
        const scrollPosition = window.scrollY + 200;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.style.color = '#ff6b35';
                    } else {
                        link.style.color = '';
                    }
                });
            }
        });
    };
    
    window.addEventListener('scroll', activateNavLink);

    // ===== 부드러운 스크롤 =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== 마우스 커서 효과 (선택적) =====
    const cards = document.querySelectorAll('.content-card, .trait-card, .goal-card, .timeline-content');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // ===== 타이핑 효과 (히어로 섹션) =====
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        const text = heroSubtitle.textContent;
        heroSubtitle.textContent = '';
        heroSubtitle.style.opacity = '1';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroSubtitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        // 페이지 로드 후 약간의 딜레이 후 타이핑 시작
        setTimeout(typeWriter, 500);
    }

    // ===== 패럴랙스 효과 (배경 원) =====
    const circles = document.querySelectorAll('.circle');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        circles.forEach((circle, index) => {
            const speed = (index + 1) * 0.1;
            circle.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // ===== 카드 호버 시 글로우 효과 =====
    const glowCards = document.querySelectorAll('.content-card, .goal-card');
    
    glowCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.boxShadow = '0 0 30px rgba(255, 107, 53, 0.15)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = '';
        });
    });

    // ===== 섹션 번호 카운트업 애니메이션 =====
    const sectionNumbers = document.querySelectorAll('.section-number');
    
    const numberObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.5 });
    
    sectionNumbers.forEach(number => {
        number.style.opacity = '0';
        number.style.transform = 'translateY(20px)';
        number.style.transition = 'all 0.5s ease';
        numberObserver.observe(number);
    });

    // ===== 생활신조 섹션 특별 효과 =====
    const mottoQuote = document.querySelector('.motto-quote');
    
    if (mottoQuote) {
        const mottoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    mottoQuote.style.animation = 'pulse 2s ease-in-out infinite';
                } else {
                    mottoQuote.style.animation = '';
                }
            });
        }, { threshold: 0.5 });
        
        mottoObserver.observe(mottoQuote);
    }

    // 펄스 애니메이션 추가
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.02); }
        }
    `;
    document.head.appendChild(style);

    console.log('✨ 자기소개서 페이지가 로드되었습니다.');
});

