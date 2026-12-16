document.addEventListener("DOMContentLoaded", function () {
    const bar = document.getElementById("progress-bar");
    const track = document.getElementById("progress-container");
    const label = document.getElementById("progress-label");
    const statusText = document.getElementById("status");
    const speedText = document.getElementById("speed");
    const etaText = document.getElementById("eta");

    const startBtn = document.getElementById("start-download");
    const pauseBtn = document.getElementById("pause-download");
    const increaseBtn = document.getElementById("increase-progress");
    const resetBtn = document.getElementById("reset-progress");

    const FILE_SIZE_MB = 120;
    const TICK_MS = 300;

    let progress = 0;
    let timer = null;
    let paused = false;
    let avgSpeed = 0;

    function render() {
        const p = Math.min(100, Math.max(0, progress));
        bar.style.width = p + "%";
        label.textContent = Math.round(p) + "%";
        track.setAttribute("aria-valuenow", Math.round(p));

        bar.className = "progress-bar " +
            (p >= 100 ? "done" : p >= 60 ? "high" : p >= 30 ? "mid" : "low");
    }

    function stopTimer() {
        clearInterval(timer);
        timer = null;
    }

    function finish() {
        stopTimer();
        progress = 100;
        render();
        statusText.textContent = "Download complete!";
        speedText.textContent = "0.0 MB/s";
        etaText.textContent = "ETA: 0s";
        startBtn.disabled = true;
        pauseBtn.disabled = true;
        increaseBtn.disabled = true;
    }

    function tick() {
        // 10% chance of a network stall (no progress this tick)
        let step = 0;
        if (Math.random() > 0.1) {
            step = 0.5 + Math.random() * 3.5; // 0.5% - 4% per tick
        }

        progress = Math.min(100, progress + step);
        render();

        const speed = ((step / 100) * FILE_SIZE_MB) / (TICK_MS / 1000);
        avgSpeed = avgSpeed * 0.8 + speed * 0.2; // smoothed speed
        speedText.textContent = speed.toFixed(1) + " MB/s";

        if (step === 0) {
            statusText.textContent = "Connection slow...";
        } else {
            statusText.textContent = "Downloading...";
        }

        const remainingMB = ((100 - progress) / 100) * FILE_SIZE_MB;
        etaText.textContent = avgSpeed > 0.1
            ? "ETA: " + Math.ceil(remainingMB / avgSpeed) + "s"
            : "ETA: --";

        if (progress >= 100) {
            finish();
        }
    }

    // Start / simulate download
    startBtn.addEventListener("click", function () {
        if (timer || progress >= 100) return;
        paused = false;
        statusText.textContent = "Downloading...";
        startBtn.disabled = true;
        pauseBtn.disabled = false;
        pauseBtn.textContent = "Pause";
        timer = setInterval(tick, TICK_MS);
    });

    // Pause / resume
    pauseBtn.addEventListener("click", function () {
        if (!paused) {
            stopTimer();
            paused = true;
            pauseBtn.textContent = "Resume";
            statusText.textContent = "Paused";
            speedText.textContent = "0.0 MB/s";
        } else {
            paused = false;
            pauseBtn.textContent = "Pause";
            statusText.textContent = "Downloading...";
            timer = setInterval(tick, TICK_MS);
        }
    });

    // Manual +10%
    increaseBtn.addEventListener("click", function () {
        if (progress < 100) {
            progress = Math.min(100, progress + 10);
            render();
            if (progress >= 100) finish();
        }
    });

    // Interactive: click on the bar to set progress
    track.addEventListener("click", function (e) {
        if (progress >= 100 && !startBtn.disabled === false) return;
        const rect = track.getBoundingClientRect();
        progress = ((e.clientX - rect.left) / rect.width) * 100;
        render();
        if (progress >= 100) finish();
    });

    // Reset everything
    resetBtn.addEventListener("click", function () {
        stopTimer();
        paused = false;
        progress = 0;
        avgSpeed = 0;
        render();
        statusText.textContent = "Ready";
        speedText.textContent = "0.0 MB/s";
        etaText.textContent = "ETA: --";
        startBtn.disabled = false;
        pauseBtn.disabled = true;
        pauseBtn.textContent = "Pause";
        increaseBtn.disabled = false;
    });

    render();
});