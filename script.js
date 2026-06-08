// ========== CORAZONES AL TOCAR/CLICK ==========
    const heartsContainer = document.getElementById('heartsContainer');
    
    // Función para crear corazón flotante en posición (x, y)
    function createHeartAt(x, y) {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        
        // Seleccionar corazón aleatorio (emoji o carácter)
        const heartVariants = ['❤️', '💖', '💗', '💓', '💕', '💞', '❤️‍🔥', '♥️', '💘', '💝'];
        const randomHeart = heartVariants[Math.floor(Math.random() * heartVariants.length)];
        heart.innerHTML = randomHeart;
        
        // Tamaño aleatorio entre 18px y 42px
        const size = Math.floor(Math.random() * 28) + 20;
        heart.style.fontSize = size + 'px';
        
        // Desplazamiento lateral aleatorio para la animación
        const moveX = (Math.random() - 0.5) * 50; // -25px a 25px
        heart.style.setProperty('--moveX', moveX + 'px');
        
        // Posicionar donde ocurrió el evento (ajustando coordenadas)
        heart.style.left = (x - size/2) + 'px';
        heart.style.top = (y - size/2) + 'px';
        
        // Duración ligeramente aleatoria
        const duration = Math.random() * 0.6 + 0.9; // 0.9s a 1.5s
        heart.style.animationDuration = duration + 's';
        
        heartsContainer.appendChild(heart);
        
        // Eliminar después de la animación
        setTimeout(() => {
            if (heart && heart.remove) heart.remove();
        }, duration * 1000);
    }
    
    // Manejar clicks (computadora) y touches (móvil)
    function handleTap(e) {
        // Prevenir zoom accidental en doble toque? No es necesario, pero mejoramos experiencia
        let clientX, clientY;
        
        if (e.touches) {
            // Evento táctil
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
            e.preventDefault(); // evitar scroll accidental mínimo, pero no afecta navegación
        } else {
            // Evento click
            clientX = e.clientX;
            clientY = e.clientY;
        }
        
        // Crear entre 1 y 3 corazones por toque para más magia
        const numHearts = Math.floor(Math.random() * 2) + 1; // 1 o 2 corazones
        for (let i = 0; i < numHearts; i++) {
            // Pequeña dispersión para que no salgan todos exactamente en el mismo punto
            const offsetX = (Math.random() - 0.5) * 30;
            const offsetY = (Math.random() - 0.5) * 30;
            setTimeout(() => {
                createHeartAt(clientX + offsetX, clientY + offsetY);
            }, i * 40);
        }
        
        // A veces crear un corazón adicional con efecto especial (opcional)
        if (numHearts === 1 && Math.random() > 0.6) {
            setTimeout(() => {
                createHeartAt(clientX + (Math.random() - 0.5)*25, clientY + (Math.random() - 0.5)*25);
            }, 20);
        }
    }
    
    // Agregar eventos a toda la pantalla (document) para que cualquier toque genere corazones
    document.addEventListener('click', handleTap);
    document.addEventListener('touchstart', handleTap, { passive: false });
    
    // ========== CONFIGURACIÓN CORAZÓN Y MÚSICA ==========
    const canvas = document.getElementById('heartCanvas');
    const ctx = canvas.getContext('2d');
    
    const size = 600;
    canvas.width = size;
    canvas.height = size;
    
    const ARCHIVO_MUSICA = "Pienso En Ti.mp3";
    
    let audioElement = null;
    let isAudioPlaying = true;
    
    let xBase = [];
    let yBase = [];
    
    const points = 2000;
    for (let i = 0; i <= points; i++) {
        let angle = (i / points) * Math.PI * 2;
        let x = 18 * Math.pow(Math.sin(angle), 3) * 1.4;
        let y = (14 * Math.cos(angle) - 5 * Math.cos(2*angle) - 2 * Math.cos(3*angle) - 1.5 * Math.cos(4*angle)) * 1.5;
        y = y + 2;
        
        let scale = 12;
        let offsetX = size/2;
        let offsetY = size/2 - 10;
        
        xBase.push(offsetX + x * scale);
        yBase.push(offsetY - y * scale);
    }
    
    let etapa = 0;
    let frameDibujo = 0;
    let latidoAngulo = 0;
    let animationId = null;
    let audioStarted = false;
    
    function initAudio() {
        if (audioElement) return;
        
        try {
            audioElement = new Audio();
            audioElement.src = ARCHIVO_MUSICA;
            audioElement.loop = true;
            audioElement.volume = 0.5;
            
            const volumeSlider = document.getElementById('volumeControl');
            volumeSlider.addEventListener('input', (e) => {
                if (audioElement) {
                    audioElement.volume = e.target.value / 100;
                }
            });
            
            audioElement.addEventListener('canplaythrough', () => {
                document.getElementById('statusText').innerHTML = `✅ Audio listo: ${ARCHIVO_MUSICA}`;
                document.getElementById('statusText').style.color = '#aaffaa';
                setTimeout(() => {
                    document.getElementById('statusText').style.opacity = '0.5';
                }, 3000);
            });
            
            audioElement.addEventListener('error', (e) => {
                document.getElementById('statusText').innerHTML = `❌ No se encontró "${ARCHIVO_MUSICA}"`;
                document.getElementById('statusText').style.color = '#ff8888';
            });
            
            audioElement.load();
        } catch(e) {
            document.getElementById('statusText').innerHTML = `⚠️ Error de audio`;
        }
    }
    
    function playMusic() {
        if (!audioElement) initAudio();
        
        if (audioElement && !isAudioPlaying) {
            audioElement.play().then(() => {
                isAudioPlaying = true;
                document.getElementById('musicToggle').innerHTML = '🎵 MUSICA ON';
                document.getElementById('musicToggle').style.background = 'rgba(255,80,80,0.6)';
            }).catch(() => {
                document.getElementById('statusText').innerHTML = `⚠️ Toca el botón MUSICA`;
                setTimeout(() => {
                    if(document.getElementById('statusText').innerHTML.includes("Toca")) 
                        document.getElementById('statusText').innerHTML = `💿 Haz clic en el botón`;
                }, 2000);
            });
        }
    }
    
    function stopMusic() {
        if (audioElement && isAudioPlaying) {
            audioElement.pause();
            isAudioPlaying = false;
            document.getElementById('musicToggle').innerHTML = '🔇 MUSICA OFF';
            document.getElementById('musicToggle').style.background = 'rgba(0,0,0,0.7)';
        }
    }
    
    function toggleMusic() {
        if (isAudioPlaying) stopMusic();
        else playMusic();
    }
    
    function drawHeart(pointsToDraw, factor = 1, intensity = 0.5) {
        ctx.clearRect(0, 0, size, size);
        
        const grad = ctx.createRadialGradient(size/2, size/2, 50, size/2, size/2, 300);
        grad.addColorStop(0, '#1a0a0a');
        grad.addColorStop(1, '#050505');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);
        
        if (pointsToDraw === 0) return;
        
        ctx.beginPath();
        let firstPoint = true;
        
        for (let i = 0; i <= pointsToDraw && i < xBase.length; i++) {
            let x = xBase[i];
            let y = yBase[i];
            
            if (factor !== 1) {
                let centerX = size/2;
                let centerY = size/2 - 10;
                x = centerX + (x - centerX) * factor;
                y = centerY + (y - centerY) * factor;
            }
            
            if (firstPoint) {
                ctx.moveTo(x, y);
                firstPoint = false;
            } else {
                ctx.lineTo(x, y);
            }
        }
        
        let red = 1.0;
        let green = 0.3 + intensity * 0.3;
        let blue = 0.3 + intensity * 0.3;
        ctx.strokeStyle = `rgb(${red * 255}, ${green * 255}, ${blue * 255})`;
        ctx.lineWidth = 4 + intensity * 5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
        
        if (intensity > 0.7) {
            ctx.shadowBlur = 15;
            ctx.shadowColor = `rgba(255, ${50 + intensity * 50}, ${50 + intensity * 50}, 0.8)`;
            ctx.stroke();
            ctx.shadowBlur = 0;
        }
    }
    
    let animStartTime = null;
    const topTextElement = document.getElementById('topText');
    const bottomTextElement = document.getElementById('bottomText');
    
    // ========== EFECTO MÁQUINA DE ESCRIBIR CARTA ==========
    const cartaCompleta = `Daniela, desde que llegaste a mi vida, cada día tiene algo especial. Tu sonrisa ilumina mis momentos más simples y tu forma de ser hace que todo parezca mejor. Me encanta la manera en que ves el mundo, tu alegría, tu inteligencia y cada pequeño detalle que te hace única.

Quiero que sepas que no dejo de pensar en ti y que cada conversación, cada risa y cada instante compartido se han vuelto muy importantes para mí. Poco a poco te has ganado un lugar muy especial en mi corazón.

Hoy quiero decirte algo que siento con sinceridad: me gustas mucho, Daniela. Me haces feliz de una forma que no imaginaba y me encantaría seguir conociéndote, compartir más momentos contigo y descubrir todo lo que la vida pueda ofrecernos juntos.

No sé qué nos depara el futuro, pero sí sé que cada vez que estoy contigo siento que estoy exactamente donde quiero estar.

❤️ Daniela, ¿me permitirías ser una persona especial en tu vida? ❤️`;
    
    let textoActual = "";
    let indiceCaracter = 0;
    let escribiendo = false;
    let intervaloEscritura = null;
    const elementoTexto = document.getElementById('textoEscrito');
    
    function iniciarEscrituraCarta() {
        if (escribiendo) return;
        escribiendo = true;
        if (intervaloEscritura) clearInterval(intervaloEscritura);
        elementoTexto.innerHTML = "";
        textoActual = "";
        indiceCaracter = 0;
        
        intervaloEscritura = setInterval(() => {
            if (indiceCaracter < cartaCompleta.length) {
                textoActual += cartaCompleta[indiceCaracter];
                let textoHtml = textoActual.replace(/\n/g, '<br>');
                elementoTexto.innerHTML = textoHtml;
                indiceCaracter++;
                const contenedorCarta = document.querySelector('.carta-contenido');
                if (contenedorCarta) {
                    contenedorCarta.scrollTop = contenedorCarta.scrollHeight;
                }
            } else {
                clearInterval(intervaloEscritura);
                escribiendo = false;
                const firmaDiv = document.querySelector('.carta-firma');
                if(firmaDiv) {
                    firmaDiv.style.transform = "scale(1.02)";
                    setTimeout(() => { if(firmaDiv) firmaDiv.style.transform = "scale(1)"; }, 400);
                }
            }
        }, 30);
    }
    
    let cartaIniciada = false;
    
    // Animación del corazón + iniciar carta
    function animateHeartConCarta(timestamp) {
        if (!animStartTime) animStartTime = timestamp;
        let elapsed = timestamp - animStartTime;
        let frames = Math.floor(elapsed / 18);
        
        if (etapa === 0) {
            let totalPoints = xBase.length;
            frameDibujo = Math.min(frames * 7, totalPoints);
            let progress = frameDibujo / totalPoints;
            
            if (progress > 0.6) {
                let alpha = Math.min(1, (progress - 0.6) * 3);
                topTextElement.style.opacity = alpha;
                bottomTextElement.style.opacity = alpha;
            }
            
            drawHeart(frameDibujo, 1, 0.5);
            
            if (frameDibujo >= totalPoints) {
                etapa = 1;
                topTextElement.style.opacity = 1;
                bottomTextElement.style.opacity = 1;
                setTimeout(() => {
                    if (!audioStarted) {
                        audioStarted = true;
                        playMusic();
                    }
                }, 500);
            }
        } 
        else if (etapa === 1) {
            latidoAngulo += 0.08;
            let latidoValor = Math.abs(Math.sin(latidoAngulo));
            let factor = 1 + Math.pow(latidoValor, 1.5) * 0.06;
            let intensidad = 0.5 + latidoValor * 0.5;
            
            let scaleTop = 1 + latidoValor * 0.1;
            let scaleBottom = 1 + latidoValor * 0.12;
            topTextElement.style.transform = `translateX(-50%) translateY(-50%) scale(${scaleTop})`;
            bottomTextElement.style.transform = `translateX(-50%) translateY(-50%) scale(${scaleBottom})`;
            
            let r = 255;
            let g = 100 + Math.floor(latidoValor * 100);
            let b = 100 + Math.floor(latidoValor * 100);
            topTextElement.style.color = `rgb(${r}, ${g}, ${b})`;
            bottomTextElement.style.color = `rgb(${r}, ${g}, ${b})`;
            
            drawHeart(xBase.length, factor, intensidad);
        }
        
        if (!cartaIniciada && etapa === 1) {
            cartaIniciada = true;
            setTimeout(() => { iniciarEscrituraCarta(); }, 400);
        }
        
        animationId = requestAnimationFrame(animateHeartConCarta);
    }
    
    function createParticles() {
        const particlesDiv = document.getElementById('particles');
        for (let i = 0; i < 60; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            const pSize = Math.random() * 5 + 2;
            particle.style.width = pSize + 'px';
            particle.style.height = pSize + 'px';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = Math.random() * 8 + 5 + 's';
            particle.style.animationDelay = Math.random() * 10 + 's';
            particle.style.opacity = Math.random() * 0.5 + 0.2;
            particlesDiv.appendChild(particle);
        }
    }
    
    function start() {
        topTextElement.style.opacity = '0';
        bottomTextElement.style.opacity = '0';
        topTextElement.style.transition = 'opacity 0.5s ease, transform 0.1s ease, color 0.1s';
        bottomTextElement.style.transition = 'opacity 0.5s ease, transform 0.1s ease, color 0.1s';
        
        createParticles();
        initAudio();
        
        const musicBtn = document.getElementById('musicToggle');
        if(musicBtn) musicBtn.addEventListener('click', toggleMusic);
        
        animationId = requestAnimationFrame(animateHeartConCarta);
    }
    
    start();