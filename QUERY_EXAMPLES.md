# 📋 Guía de Uso - Query Strings

## 🎯 Archivos HTML Individuales

- `graphic_2.html` → data_2.json (CREDITOS X1)
- `graphic_3.html` → data_3.json (CREDITOS X2)
- `graphic_4.html` → data_4.json (CREDITOS X1)
- `graphic_5.html` → data_5.json (CREDITOS X2)
- `graphic_logo.html` → logotipo.json

---

## 🔧 Parámetros Disponibles

### 📝 Modificación de Textos

| Parámetro | Descripción | Ejemplo |
|-----------|-------------|---------|
| `text` | Modifica el primer texto (txt_credito_1) | `?text=Canal%20RCN` |
| `text1` | Modifica txt_credito_1 | `?text1=Producción` |
| `text2` | Modifica txt_credito_2 | `?text2=Juan%20Pérez` |
| `text3` | Modifica txt_credito_3 | `?text3=Director` |

### ▶️ Control de Reproducción

| Parámetro | Valores | Descripción |
|-----------|---------|-------------|
| `autoplay` | `true` / `false` | Reproduce automáticamente al cargar |
| `loop` | `true` / `false` | Reproduce en bucle |
| `speed` | Número (ej: `0.5`, `1`, `2`) | Velocidad de reproducción |
| `startFrame` | Número (0-36) | Frame inicial (default: 0) |
| `endFrame` | Número (0-36) | Frame final (default: 24) |
| `autoreverse` | `true` / `false` | Ejecuta reverse automáticamente al terminar |
| `keyboard` | `true` / `false` | Activa controles de teclado |

### 🏷️ Control del Logo (Overlay)

| Parámetro | Valores | Descripción |
|-----------|---------|-------------|
| `logo` | `true` / `false` | Muestra el logo automáticamente |
| `logoSpeed` | Número (ej: `0.5`, `1`, `2`) | Velocidad del logo |

---

## 📚 Ejemplos de Uso

### Ejemplo 1: Cambiar un texto simple
```
graphic_2.html?text=Canal%20RCN%20Televisión
```

### Ejemplo 2: Cambiar múltiples textos
```
graphic_3.html?text1=Producción&text2=María%20García
```

### Ejemplo 3: Autoplay con velocidad personalizada
```
graphic_4.html?autoplay=true&speed=1.5
```

### Ejemplo 4: Reproducción en bucle
```
graphic_5.html?autoplay=true&loop=true
```

### Ejemplo 5: Segmento personalizado
```
graphic_2.html?autoplay=true&startFrame=0&endFrame=12
```

### Ejemplo 6: Texto + Autoplay + Reverse automático
```
graphic_3.html?text1=Director&text2=Pedro%20López&autoplay=true&autoreverse=true
```

### Ejemplo 7: Control por teclado
```
graphic_4.html?keyboard=true
```
**Teclas:**
- `SPACE` o `ENTER` → Play gráfica
- `BACKSPACE` o `ESC` → Reverse gráfica
- `L` → Mostrar logo
- `H` → Ocultar logo
- `P` → Pause
- `S` → Stop

### Ejemplo 8: Combinación completa
```
graphic_5.html?text1=Producción%20Ejecutiva&text2=Ana%20Martínez&autoplay=true&speed=0.8&keyboard=true
```

### Ejemplo 9: Gráfica con logo
```
graphic_2.html?text=Director&autoplay=true&logo=true
```

### Ejemplo 10: Logo con velocidad personalizada
```
graphic_3.html?text1=Producción&logo=true&logoSpeed=1.5
```

### Ejemplo 11: Todo junto (gráfica + logo + teclado)
```
graphic_4.html?text=Canal%20RCN&keyboard=true
```
**Flujo de trabajo:**
1. Carga la página con `keyboard=true`
2. Presiona `SPACE` → Entra la gráfica
3. Presiona `L` → Entra el logo (sobre la gráfica)
4. Presiona `H` → Sale el logo
5. Presiona `ESC` → Sale la gráfica

### Ejemplo 12: Autoplay gráfica, logo manual
```
graphic_2.html?text=Director&autoplay=true&keyboard=true
```
La gráfica entra automáticamente, pero el logo lo controlas con `L` y `H`

---

## 🎯 EJEMPLOS PRÁCTICOS - LAS 5 GRÁFICAS CON KEYBOARD

### 📊 Gráfica 2 (data_2.json - CREDITOS X1)
```
# Control manual total
graphic_2.html?text=Canal%20RCN&keyboard=true

# Con autoplay
graphic_2.html?text=Canal%20RCN&autoplay=true&keyboard=true

# Velocidad lenta
graphic_2.html?text=Producción%20General&keyboard=true&speed=0.8

# Con logo automático
graphic_2.html?text=Director&autoplay=true&logo=true&keyboard=true
```

### 📊 Gráfica 3 (data_3.json - CREDITOS X2)
```
# Dos textos con control manual
graphic_3.html?text1=Producción&text2=Juan%20Pérez&keyboard=true

# Autoplay con dos textos
graphic_3.html?text1=Director&text2=María%20García&autoplay=true&keyboard=true

# Velocidad rápida
graphic_3.html?text1=Cámara&text2=Pedro%20López&keyboard=true&speed=1.5

# Con logo manual
graphic_3.html?text1=Edición&text2=Ana%20Martínez&autoplay=true&keyboard=true
```

### 📊 Gráfica 4 (data_4.json - CREDITOS X1)
```
# Control manual
graphic_4.html?text=Dirección%20General&keyboard=true

# Autoplay + logo automático
graphic_4.html?text=Producción%20Ejecutiva&autoplay=true&logo=true&keyboard=true

# Velocidad normal
graphic_4.html?text=Guión&keyboard=true&speed=1

# Loop infinito
graphic_4.html?text=Música&autoplay=true&loop=true&keyboard=true
```

### 📊 Gráfica 5 (data_5.json - CREDITOS X2)
```
# Dos textos control manual
graphic_5.html?text1=Fotografía&text2=Carlos%20Ruiz&keyboard=true

# Autoplay con dos textos
graphic_5.html?text1=Sonido&text2=Laura%20Gómez&autoplay=true&keyboard=true

# Con logo y velocidad personalizada
graphic_5.html?text1=Maquillaje&text2=Sofia%20Torres&autoplay=true&logo=true&logoSpeed=2&keyboard=true

# Reverse automático
graphic_5.html?text1=Vestuario&text2=Diego%20Morales&autoplay=true&autoreverse=true&keyboard=true
```

### 📊 Logo Independiente (logotipo.json)
```
# Solo logo (página dedicada)
graphic_logo.html?autoplay=true&keyboard=true

# Logo con velocidad lenta
graphic_logo.html?autoplay=true&speed=0.5&keyboard=true

# Logo con loop
graphic_logo.html?autoplay=true&loop=true&keyboard=true
```

---

## 🎬 FLUJOS DE TRABAJO TÍPICOS

### Flujo 1: Producción en vivo (control manual total)
```
graphic_2.html?text=EN%20VIVO&keyboard=true
```
1. Operador presiona `SPACE` → Entra gráfica
2. Operador presiona `L` → Entra logo
3. Operador presiona `H` → Sale logo
4. Operador presiona `ESC` → Sale gráfica

### Flujo 2: Créditos automáticos con logo
```
graphic_3.html?text1=Producción&text2=Juan%20Pérez&autoplay=true&logo=true&autoreverse=true
```
Todo automático: entra gráfica + logo, espera, sale todo

### Flujo 3: Streaming (OBS/vMix)
```
graphic_4.html?text=SUSCRÍBETE&autoplay=true&loop=true
```
Loop infinito para overlay permanente

### Flujo 4: Evento en vivo (control preciso)
```
graphic_5.html?text1=Invitado&text2=Dr.%20Roberto%20Silva&keyboard=true&speed=0.8
```
Velocidad lenta para lectura, control manual del operador

---

## 🎮 Controles desde Consola del Navegador


```javascript
// Reproducir entrada (frames 0-24)
playAnimation()

// Reproducir salida (frames 24-36)
reverseAnimation()

// Pausar
pauseAnimation()

// Detener
stopAnimation()

// Cambiar velocidad
setSpeed(1.5)

// Ir a un frame específico
goToFrame(12)

// Reproducir segmento personalizado
playSegments(10, 20)

// Mostrar logo
showLogo()

// Ocultar logo
hideLogo()
```

---

## 🔍 Identificar IDs de Texto en tus JSON


- `"ty": 5` (tipo texto)
- `"nm": "txt_credito_X"` (nombre de la capa)

Ejemplo en data_2.json:
```json
{
  "nm": "txt_credito_1",
  "ty": 5,
  "t": {
    "d": {
      "k": [{
        "s": {
          "t": "Canal RCN"  ← Este es el texto que se modifica
        }
      }]
    }
  }
}
```

---

## 💡 Tips

1. **Espacios en URLs**: Usa `%20` para espacios
   - ✅ `text=Canal%20RCN`
   - ❌ `text=Canal RCN`

2. **Caracteres especiales**: Codifica con `encodeURIComponent()`
   ```javascript
   var texto = "Producción & Dirección";
   var url = "graphic_2.html?text=" + encodeURIComponent(texto);
   ```

3. **Múltiples parámetros**: Usa `&` para separar
   ```
   graphic_3.html?text1=Hola&text2=Mundo&autoplay=true
   ```

4. **Testing rápido**: Usa la consola para probar sin recargar
   ```javascript
   playSegments(0, 24)  // Probar entrada
   playSegments(24, 36) // Probar salida
   ```

---

## 🚀 Integración con Sistemas Externos

### CasparCG
```html
<template>
  <url>http://localhost/graphic_2.html?text1=[TEXT1]&text2=[TEXT2]&autoplay=true</url>
</template>
```

### vMix
```
http://localhost/graphic_3.html?text=PRODUCCIÓN&autoplay=true&speed=1
```

### OBS Browser Source
```
http://localhost/graphic_4.html?text1=Director&autoplay=true&loop=false
```
