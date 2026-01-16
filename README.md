# 🎵 Vizualizatè Mizik

Yon aplikasyon web entèraktif pou vizualize mizik ou an tan reyèl avèk efè vizuèl bèl ak plizyè mod.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Web Audio API](https://img.shields.io/badge/Web_Audio_API-✓-orange)

## ✨ Karakteristik

### 🎧 Audio Support
- ✅ Upload fichye audio lokal
- ✅ Drag & drop support
- ✅ Fòma sipòte:
  - MP3
  - WAV
  - OGG
  - M4A
  - AAC
- ✅ Demo tracks (test tone)

### 🎮 Player Controls
- ▶️ **Play** - Kòmanse mizik
- ⏸️ **Pause** - Poz mizik
- ⏹️ **Stop** - Sispann ak reset
- 🔊 **Volume** - 0-100% ajistab
- 📊 **Progress Bar** - Clickable seek
- ⏱️ **Time Display** - Current / Duration

### 🎨 4 Mod Vizualizasyon

#### 📊 Bars Mode
- Frequency bars vètikal
- Classic spectrum analyzer
- Responsive to bass & treble

#### 〰️ Wave Mode
- Waveform visualization
- Smooth curves
- Shows amplitude

#### ⭕ Circle Mode
- Circular spectrum
- 360° visualization
- Radial bars

#### ✨ Particles Mode
- Particle grid
- Reactive dots
- Modern look

### 🌈 6 Color Schemes

| Scheme | Deskripsyon | Range |
|--------|-------------|-------|
| 🌈 Rainbow | Tout koulè spektral | 0-360° |
| 💜 Neon | Koulè vibran neon | Bright |
| 🔥 Fire | Wouj → Oranj → Jòn | 20-60° |
| 🌊 Ocean | Ble → Cyan → Vèt | 180-240° |
| 💜 Purple | Violet → Magenta | 270-300° |
| 💚 Green | Vèt variasyon | 120-180° |

### ⚙️ Settings Ajistab
- **Mirror Effect** - Refleksyon symetrik
- **Smoothing** - Smooth transitions (0-0.8)
- **Sensitivity** - 50-200% (amplitude)
- **Real-time Changes** - Apply imedya

### 📊 Live Stats
- **FPS Counter** - Frame rate (target: 60)
- **Frequency Bands** - 128 (FFT size: 256)
- **Status** - Playing/Paused/Ready

## 🛠️ Teknoloji Itilize

- **HTML5** - Estrikti
- **CSS3** - Design ak animations
- **JavaScript (Vanilla)** - Lojik
- **Web Audio API** - Audio processing
- **Canvas API** - Rendering vizuèl
- **AnalyserNode** - Frequency analysis
- **FFT (Fast Fourier Transform)** - Spectrum data

## 📁 Estrikti Pwojè

```
music-visualizer/
├── index.html          # Interface itilizatè
├── style.css           # Design ak layout
├── script.js           # Lojik audio ak vizualizasyon
└── README.md           # Dokumentasyon
```

## 🚀 Kòman pou Itilize

### Enstalasyon

```bash
# Clone repo a
git clone https://github.com/christopher801/music-visualizer.git
# Antre nan dosye pwojè a
cd music-visualizer

# Louvri nan navigatè ou
# Double-click sou index.html
```

### Itilizasyon

#### 1. Upload Audio

**Metòd 1: Click**
1. Klike "➕ Chwazi Audio"
2. Seleksyone fichye MP3/WAV
3. Audio chaje otomatikman

**Metòd 2: Drag & Drop**
1. Drag fichye audio
2. Drop sou zòn upload
3. Vizualizatè louvri

**Metòd 3: Demo Track**
1. Klike "🎹 Demo 1"
2. Test tone jwe
3. Bon pou teste

#### 2. Play Music

1. Klike ▶️ Play
2. Wè vizualizasyon an aksyon
3. Ajiste volume si nesesè

#### 3. Change Mode

Klike sou mod diferan:
- **📊 Bars** - Classic look
- **〰️ Wave** - Smooth waveform
- **⭕ Circle** - Circular design
- **✨ Particles** - Modern particles

#### 4. Apply Color Scheme

1. Chwazi nan dropdown
2. Try diferan koulè:
   - Rainbow (pi popilè)
   - Neon (vibran)
   - Fire (cho)
   - Ocean (frèt)

#### 5. Adjust Settings

**Mirror Effect:**
- ✅ ON - Refleksyon symetrik
- ❌ OFF - Senp vizualizasyon

**Smoothing:**
- ✅ ON - Smooth transitions
- ❌ OFF - Raw, rapid changes

**Sensitivity:**
- 50% - Subtle
- 100% - Normal
- 200% - Exaggerated

#### 6. Control Playback

**Progress Bar:**
- Klike nenpòt kote pou seek
- Jump to specific time

**Volume:**
- Slide pou ajiste
- 0% (mute) → 100% (max)

## 💡 Use Cases

### 🎧 Pou Music Lovers
- Visualize favorite songs
- Discover music patterns
- Enhance listening experience
- Party mode

### 🎬 Pou Content Creators
- Music video backgrounds
- Stream overlays
- Social media content
- Presentations

### 🎓 Pou Etidyan
- Learn audio concepts
- Study frequency spectrum
- Understand waveforms
- Educational demos

### 💻 Pou Developers
- Learn Web Audio API
- Canvas rendering practice
- Real-time visualizations
- Performance optimization

## 🔧 Fonksyonalite Teknik

### Web Audio API Setup

```javascript
// Create audio context
const audioContext = new AudioContext();

// Create analyser
const analyser = audioContext.createAnalyser();
analyser.fftSize = 256; // 128 frequency bands

// Connect nodes
source.connect(analyser);
analyser.connect(audioContext.destination);

// Get frequency data
const dataArray = new Uint8Array(analyser.frequencyBinCount);
analyser.getByteFrequencyData(dataArray);
```

### Canvas Rendering

```javascript
function drawBars() {
    const barWidth = canvas.width / bufferLength * 2.5;
    let x = 0;
    
    for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * canvas.height;
        ctx.fillStyle = getColor(i, bufferLength);
        ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
        x += barWidth + 1;
    }
}
```

### FFT Analysis

```
FFT Size: 256
Frequency Bins: 128
Sample Rate: 44100 Hz (typical)
Frequency Resolution: ~172 Hz per bin
Range: 0 Hz - 22050 Hz
```

### Performance Optimization

- **RequestAnimationFrame** - Smooth 60 FPS
- **Efficient Rendering** - Clear only necessary areas
- **Data Reuse** - Single array allocation
- **Conditional Drawing** - Skip invisible elements

## 📊 Audio Analysis Details

### Frequency Bands

```
Low Frequencies (Bass): 0-250 Hz
Mid Frequencies: 250-2000 Hz
High Frequencies (Treble): 2000-20000 Hz
```

### Visualization Mapping

```javascript
// Map frequency data to visual height
const height = (frequencyData / 255) * canvasHeight * sensitivity;

// Color based on frequency
const hue = (index / totalBands) * 360;
const color = `hsl(${hue}, 100%, 50%)`;
```

## 🎨 Customization

### Add New Color Scheme

Nan `script.js`:

```javascript
function getColor(index, total) {
    const hue = (index / total) * 360;
    
    switch(colorScheme) {
        // ... lòt schemes
        case 'custom':
            return `hsl(${hue + 180}, 80%, 60%)`;
        default:
            return `hsl(${hue}, 100%, 50%)`;
    }
}
```

Nan `index.html`:

```html
<select id="colorScheme">
    <!-- ... lòt options -->
    <option value="custom">Custom</option>
</select>
```

### Add New Visualization Mode

```javascript
// Nan drawFunctions
function drawCustom() {
    // Ou custom rendering logic
    for (let i = 0; i < bufferLength; i++) {
        const value = dataArray[i];
        // Draw custom shapes
    }
}

// Nan visualize()
switch(currentMode) {
    // ... lòt modes
    case 'custom':
        drawCustom();
        break;
}
```

### Adjust FFT Size

```javascript
// More detail (slower)
analyser.fftSize = 512; // 256 bands

// Less detail (faster)
analyser.fftSize = 128; // 64 bands
```

## 📱 Konpatibilite

### Desktop Browsers
- ✅ Chrome 90+ (Perfect)
- ✅ Firefox 88+ (Perfect)
- ✅ Safari 14+ (Perfect)
- ✅ Edge 90+ (Perfect)
- ✅ Opera 76+ (Perfect)

### Mobile Browsers
- ✅ iOS Safari 14+
- ✅ Chrome Mobile
- ⚠️ Firefox Mobile (Limited)
- ✅ Samsung Internet

### Required APIs
- ✅ Web Audio API
- ✅ Canvas API
- ✅ FileReader API
- ✅ RequestAnimationFrame

### Browser Limitations

**iOS Safari:**
- Requires user interaction to start audio
- May have autoplay restrictions

**Firefox:**
- Some audio codecs may not work
- Try different file formats

**All Browsers:**
- DRM-protected files not supported
- Streaming URLs not supported (file only)

## ⚠️ Known Issues & Solutions

### Audio Not Playing?

**Solution 1: Check File Format**
```javascript
// Supported formats vary by browser
// Use MP3 for best compatibility
```

**Solution 2: User Gesture Required**
```javascript
// Click Play AFTER uploading
// Some browsers block autoplay
```

### Visualization Not Showing?

**Check Console:**
```javascript
// Enable in DevTools
console.log('Analyser:', analyser);
console.log('Data:', dataArray);
```

**Verify Audio Context:**
```javascript
if (audioContext.state === 'suspended') {
    audioContext.resume();
}
```

### Performance Issues?

**Reduce FFT Size:**
```javascript
analyser.fftSize = 128; // Instead of 256
```

**Lower FPS:**
```javascript
let frameSkip = 0;
function visualize() {
    frameSkip++;
    if (frameSkip % 2 === 0) return; // 30 FPS instead of 60
    // ... render
}
```

## 🚧 Amelyorasyon Fiti

### Version 1.1
- [ ] Fullscreen mode
- [ ] Screenshot capture
- [ ] Record visualization
- [ ] Multiple file queue
- [ ] Playlist support

### Version 2.0
- [ ] More visualization modes:
  - Spectrogram
  - 3D visualization
  - Waveform history
  - Beat detection
- [ ] Advanced effects:
  - Glow
  - Trails
  - Bloom
- [ ] Audio effects (EQ, reverb)

### Version 3.0
- [ ] Microphone input
- [ ] Real-time mixing
- [ ] Save custom presets
- [ ] WebGL rendering
- [ ] VR mode
- [ ] Streaming support (YouTube, Spotify)

## 🔧 Advanced Features

### Add Beat Detection

```javascript
function detectBeat(dataArray) {
    const bass = dataArray.slice(0, 10);
    const avgBass = bass.reduce((a, b) => a + b) / bass.length;
    
    if (avgBass > 200) {
        // Beat detected!
        canvas.style.filter = 'brightness(1.5)';
        setTimeout(() => {
            canvas.style.filter = 'brightness(1)';
        }, 100);
    }
}
```

### Add Record Feature

```javascript
const mediaRecorder = new MediaRecorder(canvas.captureStream(60));
const chunks = [];

mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
mediaRecorder.onstop = () => {
    const blob = new Blob(chunks, { type: 'video/webm' });
    const url = URL.createObjectURL(blob);
    // Download video
};

// Start recording
mediaRecorder.start();
```

## 🤝 Kontribitè

Kontribisyon yo akeyi! Tanpri:

1. Fork repo a
2. Kreye branch ou (`git checkout -b feature/BeatDetection`)
3. Commit chanjman ou yo (`git commit -m 'Add beat detection'`)
4. Push nan branch la (`git push origin feature/BeatDetection`)
5. Louvri yon Pull Request

## 📄 Lisans

MIT License - Gade [LICENSE](LICENSE) pou detay

## 👨‍💻 Otè

**Ou-Non-Isit**
- GitHub:(https://github.com/christopher801)
- Pwojè: #15/30 - 30 Days 30 Projects Challenge

## 🙏 Remèsiman

- Web Audio API specification
- Canvas API documentation
- MDN Web Docs
- Music lovers community

## 📊 Stats Pwojè

- **Lines of Code:** ~700
- **Files:** 3 (HTML, CSS, JS)
- **Dependencies:** None
- **Load Time:** < 500ms
- **Target FPS:** 60
- **FFT Bands:** 128

## 💬 FAQ

**Q: Ki fòma audio ki sipòte?**  
A: MP3, WAV, OGG, M4A - depann de navigatè ou.

**Q: Èske mwen ka itilize Spotify/YouTube?**  
A: Non, sèlman fichye lokal. Streaming pral vin nan v3.0.

**Q: Poukisa FPS mwen ba?**  
A: Redui FFT size oswa sensitivity. Check CPU usage.

**Q: Èske li mache sou mobile?**  
A: Wi, men pèfòmans ka varye. iOS Safari meyè.

**Q: Kijan pou mwen chanje FFT size?**  
A: Nan script.js: `analyser.fftSize = 512` (double)

**Q: Èske mwen ka sove vizualizasyon kòm video?**  
A: Pa ankò, men Record feature ap vini.

**Q: Poukisa audio pa jwe?**  
A: Kèk browser mande user click avan audio jwe.

---

⭐ Si pwojè sa a fè ou apresye mizik ou pi plis, bay li yon zetwal!

**Dat Kreyasyon:** Janvye 2026  
**Pwojè:** #15 - 30 Days 30 Projects Challenge  
**Status:** ✅ Production Ready

## 📸 Screenshots

*(Ajoute screenshot isit la)*

### Bars Mode
![Bars](screenshots/bars.png)

### Wave Mode
![Wave](screenshots/wave.png)

### Circle Mode
![Circle](screenshots/circle.png)

### Particles Mode
![Particles](screenshots/particles.png)

---

Made with 🎵 and ❤️ for music visualization!