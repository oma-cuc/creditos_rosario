// ============================================================================
// SCRIPT QUERY - Control de animaciones individuales con Query Strings
// ============================================================================

var anim;
var animLogo;
var animationData;
var urlParams;

// ============================================================================
// FUNCIONES DE UTILIDAD
// ============================================================================

/**
 * Corrige las rutas de imágenes en los assets
 * @param {Object} data - Datos JSON de la animación
 * @param {string} jsonPath - Ruta del JSON
 * @returns {Object} - Datos con rutas corregidas
 */
function fixImagePaths(data, jsonPath) {
    if (data.assets && data.assets.length > 0) {
        // Obtener la carpeta del JSON
        var jsonFolder = jsonPath.substring(0, jsonPath.lastIndexOf('/') + 1);
        
        data.assets.forEach(function(asset) {
            if (asset.u && asset.p) {
                // Si la ruta es relativa (como "images/"), agregarle la carpeta del JSON
                if (!asset.u.startsWith('http') && !asset.u.startsWith('/')) {
                    asset.u = jsonFolder + asset.u;
                    console.log('Ruta de imagen corregida:', asset.u + asset.p);
                }
            }
        });
    }
    return data;
}

/**
 * Obtiene los parámetros de la URL
 * @returns {URLSearchParams}
 */
function getURLParams() {
    return new URLSearchParams(window.location.search);
}

/**
 * Precarga las fuentes para evitar problemas de renderizado
 * @returns {Promise}
 */
function preloadFonts() {
    if (document.fonts && document.fonts.load) {
        return Promise.all([
            document.fonts.load('400 80px "Source Sans Pro"'),
            document.fonts.load('700 80px "Source Sans Pro"')
        ]).then(function() {
            console.log('Fuentes precargadas correctamente');
        }).catch(function(error) {
            console.error('Error precargando fuentes:', error);
        });
    }
    return Promise.resolve();
}

// ============================================================================
// MODIFICACIÓN DE TEXTOS EN JSON
// ============================================================================

/**
 * Modifica los textos en el JSON según los parámetros de la URL
 * Soporta: text, text1, text2, text3, etc.
 * @param {Object} data - Datos JSON de la animación
 * @returns {Object} - Datos modificados
 */
function modifyTextsFromURL(data) {
    urlParams = getURLParams();
    
    // Buscar parámetros de texto (text, text1, text2, text3, etc.)
    var textParams = {};
    
    // Parámetro genérico "text" aplica al primer txt_credito_1
    if (urlParams.has('text')) {
        textParams['txt_credito_1'] = urlParams.get('text');
    }
    
    // Parámetros específicos text1, text2, text3, etc.
    for (var i = 1; i <= 10; i++) {
        var paramName = 'text' + i;
        if (urlParams.has(paramName)) {
            textParams['txt_credito_' + i] = urlParams.get(paramName);
        }
    }
    
    // Si no hay parámetros de texto, retornar sin modificar
    if (Object.keys(textParams).length === 0) {
        return data;
    }
    
    console.log('Modificando textos:', textParams);
    
    // Modificar las capas de texto
    if (data.layers) {
        data.layers.forEach(function(layer) {
            if (layer.ty === 5 && layer.nm && textParams[layer.nm]) {
                // Capa de texto encontrada
                var newText = textParams[layer.nm];
                
                if (layer.t && layer.t.d && layer.t.d.k && layer.t.d.k[0]) {
                    layer.t.d.k[0].s.t = newText;
                    console.log('Texto modificado en capa "' + layer.nm + '": ' + newText);
                }
            }
        });
    }
    
    return data;
}

// ============================================================================
// INICIALIZACIÓN DE LA ANIMACIÓN
// ============================================================================

/**
 * Inicializa la animación con el JSON especificado
 * @param {string} jsonPath - Ruta al archivo JSON
 */
function initGraphic(jsonPath) {
    urlParams = getURLParams();
    
    // Precargar fuentes primero
    preloadFonts().then(function() {
        // Cargar el JSON
        fetch(jsonPath)
            .then(function(response) {
                return response.json();
            })
            .then(function(data) {
                // Corregir rutas de imágenes si es necesario
                data = fixImagePaths(data, jsonPath);
                
                // Modificar textos si hay parámetros
                animationData = modifyTextsFromURL(data);
                
                // Configurar parámetros de Lottie
                var params = {
                    container: document.getElementById('lottie-container'),
                    renderer: 'svg',
                    loop: urlParams.get('loop') === 'true',
                    autoplay: false,
                    animationData: animationData
                };
                
                // Crear la animación
                anim = lottie.loadAnimation(params);
                
                // Configurar velocidad si está especificada
                var speed = parseFloat(urlParams.get('speed'));
                if (!isNaN(speed) && speed > 0) {
                    anim.setSpeed(speed);
                    console.log('Velocidad configurada:', speed);
                }
                
                // Evento cuando la animación está lista
                anim.addEventListener('DOMLoaded', function() {
                    console.log('Animación cargada');
                    
                    // Autoplay si está especificado
                    var autoplay = urlParams.get('autoplay');
                    var startFrame = parseInt(urlParams.get('startFrame')) || 0;
                    var endFrame = parseInt(urlParams.get('endFrame')) || 24;
                    
                    if (autoplay === 'true') {
                        console.log('Autoplay activado: frames ' + startFrame + '-' + endFrame);
                        anim.playSegments([startFrame, endFrame], true);
                    }
                    
                    // Exponer controles globales
                    setupGlobalControls();
                });
                
                // Evento cuando la animación completa
                anim.addEventListener('complete', function() {
                    console.log('Animación completada');
                    
                    // Auto-reverse si está especificado
                    if (urlParams.get('autoreverse') === 'true') {
                        console.log('Auto-reverse activado');
                        anim.playSegments([24, 36], true);
                    }
                });
            })
            .catch(function(error) {
                console.error('Error cargando el JSON:', error);
            });
    });
}

// ============================================================================
// CONTROLES GLOBALES (accesibles desde consola o URL)
// ============================================================================

/**
 * Configura controles globales accesibles desde la consola del navegador
 */
function setupGlobalControls() {
    // Exponer funciones globales
    window.playAnimation = function() {
        if (anim) {
            anim.playSegments([0, 24], true);
            console.log('▶ Play: frames 0-24');
        }
    };
    
    window.reverseAnimation = function() {
        if (anim) {
            anim.playSegments([24, 36], true);
            console.log('◀ Reverse: frames 24-36');
        }
    };
    
    window.pauseAnimation = function() {
        if (anim) {
            anim.pause();
            console.log('⏸ Pause');
        }
    };
    
    window.stopAnimation = function() {
        if (anim) {
            anim.stop();
            console.log('⏹ Stop');
        }
    };
    
    window.setSpeed = function(speed) {
        if (anim) {
            anim.setSpeed(speed);
            console.log('⚡ Velocidad:', speed);
        }
    };
    
    window.goToFrame = function(frame) {
        if (anim) {
            anim.goToAndStop(frame, true);
            console.log('📍 Frame:', frame);
        }
    };
    
    window.playSegments = function(start, end) {
        if (anim) {
            anim.playSegments([start, end], true);
            console.log('▶ Segmentos:', start + '-' + end);
        }
    };
    
    // Controles del logo
    window.showLogo = function() {
        if (animLogo) {
            animLogo.playSegments([0, 24], true);
            console.log('🏷️ Logo: Mostrar');
        }
    };
    
    window.hideLogo = function() {
        if (animLogo) {
            animLogo.playSegments([24, 36], true);
            console.log('🏷️ Logo: Ocultar');
        }
    };
    
    console.log('='.repeat(60));
    console.log('CONTROLES DISPONIBLES:');
    console.log('='.repeat(60));
    console.log('playAnimation()          - Reproduce entrada (0-24)');
    console.log('reverseAnimation()       - Reproduce salida (24-36)');
    console.log('pauseAnimation()         - Pausa la animación');
    console.log('stopAnimation()          - Detiene la animación');
    console.log('setSpeed(speed)          - Cambia velocidad (ej: 0.5, 1, 2)');
    console.log('goToFrame(frame)         - Va a un frame específico');
    console.log('playSegments(start, end) - Reproduce segmento personalizado');
    console.log('---');
    console.log('showLogo()               - Muestra el logo (0-24)');
    console.log('hideLogo()               - Oculta el logo (24-36)');
    console.log('='.repeat(60));
}

// ============================================================================
// CONTROLES POR TECLADO (OPCIONAL)
// ============================================================================

// Activar controles por teclado si el parámetro keyboard=true
document.addEventListener('DOMContentLoaded', function() {
    urlParams = getURLParams();
    
    if (urlParams.get('keyboard') === 'true') {
        document.addEventListener('keydown', function(e) {
            switch(e.key.toLowerCase()) {
                case ' ':
                case 'enter':
                    e.preventDefault();
                    window.playAnimation();
                    break;
                case 'backspace':
                case 'escape':
                    e.preventDefault();
                    window.reverseAnimation();
                    break;
                case 'p':
                    e.preventDefault();
                    window.pauseAnimation();
                    break;
                case 's':
                    e.preventDefault();
                    window.stopAnimation();
                    break;
                case 'l':
                    e.preventDefault();
                    window.showLogo();
                    break;
                case 'h':
                    e.preventDefault();
                    window.hideLogo();
                    break;
            }
        });
        console.log('⌨️ Controles de teclado activados:');
        console.log('   SPACE/ENTER = Play gráfica | BACKSPACE/ESC = Reverse gráfica');
        console.log('   L = Mostrar logo | H = Ocultar logo');
        console.log('   P = Pause | S = Stop');
    }
});


// ============================================================================
// CONTROL DEL LOGO (OVERLAY INDEPENDIENTE)
// ============================================================================

/**
 * Inicializa el logo como overlay independiente
 * Parámetros URL:
 * - logo=true : Muestra el logo automáticamente
 * - logo=false : No muestra el logo (default)
 * - logoSpeed=1.5 : Velocidad del logo
 */
function initLogo() {
    var logoContainer = document.getElementById('logo-container');
    if (!logoContainer) {
        console.log('No hay contenedor de logo en esta página');
        return;
    }
    
    urlParams = getURLParams();
    
    // Precargar fuentes primero
    preloadFonts().then(function() {
        // Cargar el JSON del logo
        fetch('./json/logotipo.json')
            .then(function(response) {
                return response.json();
            })
            .then(function(data) {
                // Corregir rutas de imágenes
                data = fixImagePaths(data, './json/logotipo.json');
                
                // Configurar parámetros de Lottie para el logo
                var paramsLogo = {
                    container: logoContainer,
                    renderer: 'svg',
                    loop: false,
                    autoplay: false,
                    animationData: data
                };
                
                // Crear la animación del logo
                animLogo = lottie.loadAnimation(paramsLogo);
                
                // Configurar velocidad del logo si está especificada
                var logoSpeed = parseFloat(urlParams.get('logoSpeed'));
                if (!isNaN(logoSpeed) && logoSpeed > 0) {
                    animLogo.setSpeed(logoSpeed);
                    console.log('Velocidad del logo:', logoSpeed);
                }
                
                // Evento cuando el logo está listo
                animLogo.addEventListener('DOMLoaded', function() {
                    console.log('Logo cargado y listo');
                    
                    // Mostrar logo automáticamente si logo=true
                    var showLogo = urlParams.get('logo');
                    if (showLogo === 'true') {
                        console.log('Mostrando logo automáticamente');
                        animLogo.playSegments([0, 24], true);
                    }
                });
            })
            .catch(function(error) {
                console.error('Error cargando el logo:', error);
            });
    });
}
