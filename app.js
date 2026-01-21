const API_URL = "https://api.wuyinkeji.com/api/voice/composite";

class LogManager {
    constructor() {
        this.storageKey = "tts_logs";
        this.maxLogs = 100;
    }

    getLogs() {
        const logs = localStorage.getItem(this.storageKey);
        return logs ? JSON.parse(logs) : [];
    }

    addLog(type, message, data = {}) {
        const logs = this.getLogs();
        const log = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            type: type,
            message: message,
            data: data
        };
        logs.unshift(log);
        
        if (logs.length > this.maxLogs) {
            logs.pop();
        }
        
        localStorage.setItem(this.storageKey, JSON.stringify(logs));
        return log;
    }

    clearLogs() {
        localStorage.removeItem(this.storageKey);
    }

    exportLogs() {
        const logs = this.getLogs();
        const content = JSON.stringify(logs, null, 2);
        const blob = new Blob([content], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `tts_logs_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
}

class TTSApp {
    constructor() {
        this.logManager = new LogManager();
        this.initElements();
        this.initEventListeners();
        this.populateVoiceSelect();
        this.loadLogs();
    }

    initElements() {
        this.apiKey = document.getElementById("apiKey");
        this.voiceSelect = document.getElementById("voiceSelect");
        this.textInput = document.getElementById("textInput");
        this.charCount = document.getElementById("charCount");
        this.speedRange = document.getElementById("speedRange");
        this.speedValue = document.getElementById("speedValue");
        this.volRange = document.getElementById("volRange");
        this.volValue = document.getElementById("volValue");
        this.languageBoost = document.getElementById("languageBoost");
        this.generateBtn = document.getElementById("generateBtn");
        this.audioPlayer = document.getElementById("audioPlayer");
        this.audio = document.getElementById("audio");
        this.duration = document.getElementById("duration");
        this.words = document.getElementById("words");
        this.loading = document.getElementById("loading");
        this.error = document.getElementById("error");
        this.logContainer = document.getElementById("logContainer");
        this.exportLogBtn = document.getElementById("exportLogBtn");
        this.clearLogBtn = document.getElementById("clearLogBtn");
    }

    initEventListeners() {
        this.textInput.addEventListener("input", () => this.updateCharCount());
        this.speedRange.addEventListener("input", () => this.updateSpeedValue());
        this.volRange.addEventListener("input", () => this.updateVolValue());
        this.generateBtn.addEventListener("click", () => this.generateSpeech());
        this.audio.addEventListener("loadedmetadata", () => this.updateAudioInfo());
        this.exportLogBtn.addEventListener("click", () => this.logManager.exportLogs());
        this.clearLogBtn.addEventListener("click", () => this.clearLogs());
    }

    populateVoiceSelect() {
        const categories = [...new Set(voices.map(v => v.category))];
        
        categories.forEach(category => {
            const optgroup = document.createElement("optgroup");
            optgroup.label = category;
            
            voices
                .filter(v => v.category === category)
                .forEach(voice => {
                    const option = document.createElement("option");
                    option.value = voice.id;
                    option.textContent = voice.name;
                    optgroup.appendChild(option);
                });
            
            this.voiceSelect.appendChild(optgroup);
        });
    }

    updateCharCount() {
        const count = this.textInput.value.length;
        this.charCount.textContent = count;
    }

    updateSpeedValue() {
        this.speedValue.textContent = this.speedRange.value;
    }

    updateVolValue() {
        this.volValue.textContent = this.volRange.value;
    }

    async generateSpeech() {
        const text = this.textInput.value.trim();
        const voiceId = this.voiceSelect.value;
        const voiceName = this.voiceSelect.options[this.voiceSelect.selectedIndex]?.text || voiceId;
        const speed = parseFloat(this.speedRange.value);
        const vol = parseFloat(this.volRange.value);
        const languageBoost = this.languageBoost.value || null;
        const apiKey = this.apiKey.value.trim();

        if (!apiKey) {
            this.showError("请输入API密钥");
            this.logManager.addLog("error", "未输入API密钥");
            return;
        }

        if (!text) {
            this.showError("请输入文本");
            this.logManager.addLog("error", "未输入文本");
            return;
        }

        if (!voiceId) {
            this.showError("请选择音色");
            this.logManager.addLog("error", "未选择音色");
            return;
        }

        this.showLoading(true);
        this.hideError();
        this.audioPlayer.classList.add("hidden");

        this.logManager.addLog("info", "开始生成语音", {
            voice: voiceName,
            voiceId: voiceId,
            textLength: text.length,
            speed: speed,
            vol: vol,
            languageBoost: languageBoost
        });

        try {
            const response = await this.callTTSAPI(text, voiceId, speed, vol, languageBoost, apiKey);
            
            if (response.code === 200 && response.data && response.data.url) {
                this.audio.src = response.data.url;
                this.audioPlayer.classList.remove("hidden");
                this.words.textContent = response.data.words || text.length;
                
                this.logManager.addLog("success", "语音生成成功", {
                    voice: voiceName,
                    textLength: text.length,
                    duration: response.data.duration,
                    words: response.data.words,
                    url: response.data.url
                });
            } else {
                this.showError(response.msg || "生成语音失败");
                this.logManager.addLog("error", "语音生成失败", {
                    voice: voiceName,
                    code: response.code,
                    msg: response.msg
                });
            }
        } catch (err) {
            this.showError("网络错误，请稍后重试");
            console.error(err);
            this.logManager.addLog("error", "网络错误", {
                error: err.message
            });
        } finally {
            this.showLoading(false);
        }
    }

    async callTTSAPI(text, voiceId, speed, vol, languageBoost, apiKey) {
        const payload = {
            text: text,
            voice_id: voiceId,
            speed: speed,
            vol: vol
        };

        if (languageBoost) {
            payload.language_boost = languageBoost;
        }

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json;charset:utf-8;",
                "Authorization": apiKey
            },
            body: JSON.stringify(payload)
        });

        return await response.json();
    }

    updateAudioInfo() {
        this.duration.textContent = this.audio.duration.toFixed(2);
    }

    showLoading(show) {
        if (show) {
            this.loading.classList.remove("hidden");
            this.generateBtn.disabled = true;
            this.generateBtn.textContent = "生成中...";
        } else {
            this.loading.classList.add("hidden");
            this.generateBtn.disabled = false;
            this.generateBtn.textContent = "生成语音";
        }
    }

    showError(message) {
        this.error.textContent = message;
        this.error.classList.remove("hidden");
    }

    hideError() {
        this.error.classList.add("hidden");
    }

    loadLogs() {
        const logs = this.logManager.getLogs();
        this.renderLogs(logs);
    }

    renderLogs(logs) {
        if (logs.length === 0) {
            this.logContainer.innerHTML = '<div class="log-empty">暂无日志记录</div>';
            return;
        }

        this.logContainer.innerHTML = logs.map(log => {
            const typeClass = `log-${log.type}`;
            const time = new Date(log.timestamp).toLocaleString('zh-CN');
            const dataStr = Object.keys(log.data).length > 0 ? 
                `<div class="log-data">${JSON.stringify(log.data, null, 2)}</div>` : '';
            
            return `
                <div class="log-item ${typeClass}">
                    <div class="log-header">
                        <span class="log-time">${time}</span>
                        <span class="log-type">${this.getTypeLabel(log.type)}</span>
                    </div>
                    <div class="log-message">${log.message}</div>
                    ${dataStr}
                </div>
            `;
        }).join('');
    }

    getTypeLabel(type) {
        const labels = {
            'info': '信息',
            'success': '成功',
            'error': '错误'
        };
        return labels[type] || type;
    }

    clearLogs() {
        if (confirm('确定要清除所有日志吗？')) {
            this.logManager.clearLogs();
            this.loadLogs();
        }
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new TTSApp();
});