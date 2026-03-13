// Elementos del DOM
const titleText = document.getElementById('title-text');
const descText = document.getElementById('desc-text');
const resultMsg = document.getElementById('result-msg');
const strikeZone = document.getElementById('strike-zone-overlay');
const ballAnim = document.getElementById('ball-animation');
const actionBtn = document.getElementById('action-btn');

// Diccionario de explicaciones al tocar elementos
const explanations = {
    'home': {
        title: "Home Plate (La Casa)",
        desc: "El punto de partida y de llegada. El bateador se para aquí. Para anotar 1 carrera (punto), tienes que dar la vuelta entera y pisar esto otra vez."
    },
    'primera': {
        title: "1ra Base (Primera parada)",
        desc: "Tu primer objetivo seguro. Si golpeas la pelota y corres aquí antes de que la tiren a esta base, estás 'a salvo'."
    },
    'segunda': {
        title: "2da Base (Medio camino)",
        desc: "Estás a la mitad de anotar. Generalmente aquí están los jugadores más rápidos del equipo contrario defendiendo."
    },
    'tercera': {
        title: "3ra Base (La esquina caliente)",
        desc: "¡Estás a solo 90 pies (27 metros) de anotar un punto! Un hit pequeño te llevaría a Home fácilmente."
    },
    'pitcher': {
        title: "El Pitcher (Lanzador)",
        desc: "El dueño de la pelota. Lanza la bola a más de 140km/h intentando que el bateador fallé o haga un mal contacto."
    },
    'catcher': {
        title: "El Catcher (Receptor)",
        desc: "El guardián detrás de Home. Lleva armadura. Atrapa lo que el Pitcher lanza y dirige la estrategia del equipo."
    }
};

// Función para mostrar info en el panel de control
function explain(element) {
    // Restaurar estilos y ocultar zona de strike
    strikeZone.classList.remove('zone-visible');
    
    // Obtener la info del diccionario
    const info = explanations[element];
    
    // Actualizar los textos
    titleText.innerHTML = `📌 ${info.title}`;
    descText.innerText = info.desc;
    
    // Limpiar mensaje de resultado si había uno
    resultMsg.style.display = 'none';
}

// SIMULADOR INTERACTIVO
function simulatePitch() {
    // Bloquear botón durante la animación
    actionBtn.disabled = true;
    
    // Preparar el panel de textos
    titleText.innerText = "¡Lanzamiento (Pitch)!";
    descText.innerText = "Mira la trayectoria de la pelota...";
    
    // Ocultar al bateador mientras simula
    const batter = document.getElementById('batter-avatar');
    if(batter) batter.style.opacity = '0';
    
    // Mostrar recuadro visual de la zona de strike
    strikeZone.classList.add('zone-visible');
    
    // Reseteamos cualquier animación previa de la pelota
    ballAnim.className = '';
    // Forzamos un reflow (truco para reiniciar animación en CSS)
    void ballAnim.offsetWidth; 
    
    // Elegir aleatoriamente qué sucederá (Strike, Bola, o Contacto/Hit)
    const outcome = Math.random();
    
    // 1. Lanzamiento (viaja la bola hacia home)
    ballAnim.classList.add('anim-pitch');
    
    resultMsg.style.display = 'none'; // ocultamos mensaje temporalmente

    // Esperar a que la bola llegue a Home (aprox 800ms según CSS)
    setTimeout(() => {
        resultMsg.style.display = 'block';
        const msgTitle = resultMsg.querySelector('.msg-title') || document.createElement('strong');
        const msgDesc = resultMsg.querySelector('.msg-desc');
        
        if (!resultMsg.querySelector('.msg-title')) {
            msgTitle.className = 'msg-title';
            resultMsg.querySelector('.msg-content').prepend(msgTitle);
        }
        
        // Limpiamos clases de color
        resultMsg.className = 'message-box glass-panel-dark';

        if (outcome < 0.33) {
            // STRIKE
            resultMsg.classList.add('msg-strike');
            msgTitle.innerHTML = '<i class="fa-solid fa-xmark"></i> ¡STRIKE!';
            msgDesc.innerText = "Pasó justo por el centro (la zona blanca) pero el bateador ni la vio. ¡Un lanzamiento perfecto!";
            
            if(batter) batter.style.opacity = '1';
        } else if (outcome < 0.66) {
            // BOLA MALA
            resultMsg.classList.add('msg-ball');
            msgTitle.innerHTML = '<i class="fa-solid fa-circle"></i> ¡BOLA!';
            msgDesc.innerText = "El lanzamiento fue muy desviado o bajo. El bateador fue inteligente en no intentar golpearla.";
            
            if(batter) batter.style.opacity = '1';
        } else {
            // HIT (Contacto)
            strikeZone.classList.remove('zone-visible');
            
            // Re-animar la bola saliendo hacia el campo
            ballAnim.classList.remove('anim-pitch');
            void ballAnim.offsetWidth;
            ballAnim.classList.add('anim-hit');
            
            resultMsg.classList.add('msg-hit');
            msgTitle.innerHTML = '<i class="fa-solid fa-fire"></i> ¡BATAZO (HIT)!';
            msgDesc.innerText = "¡Le dio durísimo! La pelota vuela lejos, es momento de empezar a correr por las bases rápido.";
            
            if(batter) {
                // Animar corrido a primera
                batter.style.opacity = '1';
                batter.style.transition = 'all 1.5s ease';
                // Movemos bateador a 1ra
                batter.style.top = '50%';
                batter.style.left = 'calc(100% - 40px)';
                
                // Restablecer después del hit
                setTimeout(()=>{
                    batter.style.transition = 'none';
                    batter.style.top = 'calc(100% - 40px)';
                    batter.style.left = 'calc(50% - 25px)';
                }, 3000);
            }
        }
        
        // Liberar el botón
        actionBtn.disabled = false;
        
    }, 850);
}