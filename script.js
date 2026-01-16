// ========== STATE ==========
let audioContext;
let analyser;
let dataArray;
let bufferLength;
let source;
let audioElement;
let animationId;
let isPlaying = false;

// Settings
let currentMode = 'bars';
let colorScheme = 'rainbow';
let mirrorEffect = true;
let smoothing = true;
let sensitivity = 100;

// FPS counter
let lastFrameTime = Date.now();
let fps = 60;

// ========== DOM ELEMENTS ==========
const fileInput = document.getElementById('fileInput');
const uploadBtn = document.getElementById('uploadBtn');
const uploadArea = document.getElementById('uploadArea');
const uploadSection = document.getElementById('uploadSection');
const visualizerSection = document.getElementById('visualizerSection');
const canvas = document.getElementById('visualizer');
const ctx = canvas.getContext('2d');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const stopBtn = document.getElementById('stopBtn');
const volumeSlider = document.getElementById('volumeSlider');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const modeBtns = document.querySelectorAll('.mode-btn');
const sampleBtns = document.querySelectorAll('.sample-btn');

// ========== SETUP CANVAS ==========
function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// ========== UPLOAD ==========
uploadBtn.addEventListener('click', () => fileInput.click());
uploadArea.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', handleFileUpload);

// Drag & Drop
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('audio/')) {
        loadAudio(file);
    }
});

function handleFileUpload(e) {
    const file = e.target.files[0];
    if (file) loadAudio(file);
    fileInput.value = '';
}

function loadAudio(file) {
    const url = URL.createObjectURL(file);
    setupAudio(url, file.name);
}

// ========== SAMPLE TRACKS ==========
sampleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Use microphone or oscillator for demo
        setupMicrophoneDemo();
    });
});

function setupMicrophoneDemo() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    // Create oscillator for demo
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;
    bufferLength = analyser.frequencyBinCount;
    dataArray = new Uint8Array(bufferLength);
    
    oscillator.connect(gainNode);
    gainNode.connect(analyser);
    analyser.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    oscillator.start();
    
    document.getElementById('trackName').textContent = 'Demo Track (Test Tone)';
    showVisualizer();
    startVisualization();
    isPlaying = true;
    updatePlayPauseButtons();
    
    // Stop after 30 seconds
    setTimeout(() => {
        oscillator.stop();
        stopVisualization();
    }, 30000);
}

// ========== AUDIO SETUP ==========
function setupAudio(url, name) {
    if (audioElement) {
        audioElement.pause();
        audioElement = null;
    }

    audioElement = new Audio(url);
    audioElement.volume = volumeSlider.value / 100;

    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = smoothing ? 0.8 : 0;
    
    bufferLength = analyser.frequencyBinCount;
    dataArray = new Uint8Array(bufferLength);

    source = audioContext.createMediaElementSource(audioElement);
    source.connect(analyser);
    analyser.connect(audioContext.destination);

    document.getElementById('trackName').textContent = name;
    updateDuration();
    showVisualizer();

    audioElement.addEventListener('timeupdate', updateProgress);
    audioElement.addEventListener('ended', () => {
        stopVisualization();
    });
}

function showVisualizer() {
    uploadSection.classList.add('hidden');
    visualizerSection.classList.remove('hidden');
}

// ========== PLAYBACK CONTROLS ==========
playBtn.addEventListener('click', play);
pauseBtn.addEventListener('click', pause);
stopBtn.addEventListener('click', stop);

function play() {
    if (audioElement) {
        audioElement.play();
        isPlaying = true;
        updatePlayPauseButtons();
        startVisualization();
    }
}

function pause() {
    if (audioElement) {
        audioElement.pause();
        isPlaying = false;
        updatePlayPauseButtons();
    }
}

function stop() {
    if (audioElement) {
        audioElement.pause();
        audioElement.currentTime = 0;
        isPlaying = false;
        updatePlayPauseButtons();
        stopVisualization();
    }
}

function updatePlayPauseButtons() {
    if (isPlaying) {
        playBtn.style.display = 'none';
        pauseBtn.style.display = 'flex';
        document.getElementById('status').textContent = 'Playing';
    } else {
        playBtn.style.display = 'flex';
        pauseBtn.style.display = 'none';
        document.getElementById('status').textContent = 'Paused';
    }
}

// ========== VOLUME ==========
volumeSlider.addEventListener('input', (e) => {
    const volume = e.target.value;
    if (audioElement) audioElement.volume = volume / 100;
    document.getElementById('volumeValue').textContent = volume + '%';
});

// ========== PROGRESS ==========
progressBar.addEventListener('click', (e) => {
    if (!audioElement) return;
    const rect = progressBar.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    audioElement.currentTime = pos * audioElement.duration;
});

function updateProgress() {
    if (!audioElement) return;
    const progress = (audioElement.currentTime / audioElement.duration) * 100;
    progressFill.style.width = progress + '%';
    
    const current = formatTime(audioElement.currentTime);
    document.getElementById('currentTime').textContent = current;
}

function updateDuration() {
    audioElement.addEventListener('loadedmetadata', () => {
        const duration = formatTime(audioElement.duration);
        document.getElementById('duration').textContent = duration;
    });
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// ========== VISUALIZATION MODES ==========
modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentMode = btn.dataset.mode;
    });
});

// ========== SETTINGS ==========
document.getElementById('colorScheme').addEventListener('change', (e) => {
    colorScheme = e.target.value;
});

document.getElementById('mirrorEffect').addEventListener('change', (e) => {
    mirrorEffect = e.target.checked;
});

document.getElementById('smoothing').addEventListener('change', (e) => {
    smoothing = e.target.checked;
    if (analyser) analyser.smoothingTimeConstant = smoothing ? 0.8 : 0;
});

document.getElementById('sensitivity').addEventListener('input', (e) => {
    sensitivity = e.target.value;
    document.getElementById('sensitivityValue').textContent = sensitivity + '%';
});

// ========== VISUALIZATION ==========
function startVisualization() {
    visualize();
}

function stopVisualization() {
    if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function visualize() {
    animationId = requestAnimationFrame(visualize);
    
    if (!analyser) return;
    
    analyser.getByteFrequencyData(dataArray);
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    switch(currentMode) {
        case 'bars':
            drawBars();
            break;
        case 'wave':
            drawWave();
            break;
        case 'circle':
            drawCircle();
            break;
        case 'particles':
            drawParticles();
            break;
    }
    
    updateFPS();
}

// ========== DRAW FUNCTIONS ==========
function drawBars() {
    const barWidth = canvas.width / bufferLength * 2.5;
    let x = 0;
    
    for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * canvas.height * (sensitivity / 100);
        const color = getColor(i, bufferLength);
        
        ctx.fillStyle = color;
        ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
        
        if (mirrorEffect) {
            ctx.fillRect(x, 0, barWidth, barHeight);
        }
        
        x += barWidth + 1;
    }
}

function drawWave() {
    ctx.lineWidth = 3;
    ctx.strokeStyle = getColor(0, 1);
    ctx.beginPath();
    
    const sliceWidth = canvas.width / bufferLength;
    let x = 0;
    
    for (let i = 0; i < bufferLength; i++) {
        const v = (dataArray[i] / 255) * (sensitivity / 100);
        const y = canvas.height / 2 + (v * canvas.height / 2) - (canvas.height / 4);
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
        
        x += sliceWidth;
    }
    
    ctx.stroke();
    
    if (mirrorEffect) {
        ctx.beginPath();
        x = 0;
        for (let i = 0; i < bufferLength; i++) {
            const v = (dataArray[i] / 255) * (sensitivity / 100);
            const y = canvas.height / 2 - (v * canvas.height / 2) + (canvas.height / 4);
            
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
            
            x += sliceWidth;
        }
        ctx.stroke();
    }
}

function drawCircle() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) * 0.6;
    
    for (let i = 0; i < bufferLength; i++) {
        const angle = (i / bufferLength) * Math.PI * 2;
        const value = (dataArray[i] / 255) * 100 * (sensitivity / 100);
        
        const x1 = centerX + Math.cos(angle) * radius;
        const y1 = centerY + Math.sin(angle) * radius;
        const x2 = centerX + Math.cos(angle) * (radius + value);
        const y2 = centerY + Math.sin(angle) * (radius + value);
        
        ctx.strokeStyle = getColor(i, bufferLength);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
    }
}

function drawParticles() {
    const cols = 32;
    const rows = 16;
    const cellWidth = canvas.width / cols;
    const cellHeight = canvas.height / rows;
    
    for (let i = 0; i < Math.min(bufferLength, cols * rows); i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const value = (dataArray[i] / 255) * (sensitivity / 100);
        const size = value * Math.min(cellWidth, cellHeight);
        
        const x = col * cellWidth + cellWidth / 2;
        const y = row * cellHeight + cellHeight / 2;
        
        ctx.fillStyle = getColor(i, bufferLength);
        ctx.beginPath();
        ctx.arc(x, y, size / 2, 0, Math.PI * 2);
        ctx.fill();
    }
}

// ========== COLOR SCHEMES ==========
function getColor(index, total) {
    const hue = (index / total) * 360;
    
    switch(colorScheme) {
        case 'rainbow':
            return `hsl(${hue}, 100%, 50%)`;
        case 'neon':
            return `hsl(${hue}, 100%, 70%)`;
        case 'fire':
            return `hsl(${20 + (index / total) * 40}, 100%, 50%)`;
        case 'ocean':
            return `hsl(${180 + (index / total) * 60}, 70%, 50%)`;
        case 'purple':
            return `hsl(${270 + (index / total) * 30}, 80%, 60%)`;
        case 'green':
            return `hsl(${120 + (index / total) * 60}, 70%, 50%)`;
        default:
            return `hsl(${hue}, 100%, 50%)`;
    }
}

// ========== FPS COUNTER ==========
function updateFPS() {
    const now = Date.now();
    fps = Math.round(1000 / (now - lastFrameTime));
    lastFrameTime = now;
    document.getElementById('fps').textContent = fps;
}

// ========== NEW TRACK ==========
document.getElementById('newTrackBtn').addEventListener('click', () => {
    if (confirm('Chanje chanson? Mizik kounye a ap sispann.')) {
        stop();
        if (source) source.disconnect();
        visualizerSection.classList.add('hidden');
        uploadSection.classList.remove('hidden');
    }
});