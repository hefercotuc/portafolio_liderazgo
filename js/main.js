// js/main.js - Interactividad básica

document.addEventListener('DOMContentLoaded', function() {
    // Menú hamburguesa para móvil
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Resaltar enlace activo según la página actual
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Animación de barras de progreso (si existen)
    const progressBars = document.querySelectorAll('.progress');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 300);
    });

    // Gráfico de radar simple con Canvas (para la página de reflexión o competencias)
    const radarCanvas = document.getElementById('radarChart');
    if (radarCanvas) {
        const ctx = radarCanvas.getContext('2d');
        // Datos de ejemplo: competencias de liderazgo
        const labels = ['Comunicación', 'Empatía', 'Técnica', 'Sacrificio', 'Visión', 'Trabajo en Equipo'];
        const values = [85, 90, 80, 75, 88, 95];
        
        // Configuración simple de gráfico radial (sin librerías externas para simplicidad)
        const centerX = radarCanvas.width / 2;
        const centerY = radarCanvas.height / 2;
        const radius = 100;
        
        function drawRadar() {
            ctx.clearRect(0, 0, radarCanvas.width, radarCanvas.height);
            ctx.beginPath();
            // Dibujar ejes
            for (let i = 0; i < labels.length; i++) {
                let angle = (i * 2 * Math.PI / labels.length) - Math.PI / 2;
                let x = centerX + radius * Math.cos(angle);
                let y = centerY + radius * Math.sin(angle);
                ctx.moveTo(centerX, centerY);
                ctx.lineTo(x, y);
                ctx.strokeStyle = '#ddd';
                ctx.stroke();
                // Etiquetas
                ctx.fillStyle = '#1e3c72';
                ctx.font = '10px sans-serif';
                ctx.fillText(labels[i], x - 15, y - 5);
            }
            // Dibujar polígono de valores
            ctx.beginPath();
            for (let i = 0; i < values.length; i++) {
                let angle = (i * 2 * Math.PI / values.length) - Math.PI / 2;
                let r = (values[i] / 100) * radius;
                let x = centerX + r * Math.cos(angle);
                let y = centerY + r * Math.sin(angle);
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.fillStyle = 'rgba(0, 180, 216, 0.3)';
            ctx.fill();
            ctx.strokeStyle = '#00b4d8';
            ctx.stroke();
        }
        drawRadar();
    }
});