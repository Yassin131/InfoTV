class DHLInfoDisplay {
    constructor() {
        this.pages = [
            { id: 'weather-traffic', url: 'weather-traffic.html', name: 'Wetter & Verkehr' },
            { id: 'manual-content', url: 'manual-content.html', name: 'Aktuelle Hinweise' },
            { id: 'announcements', url: 'announcements.html', name: 'Ankündigungen' }
        ];
        
        this.currentPageIndex = 0;
        this.rotationInterval = 10000; // 10 seconds
        this.progress = 0;
        
        this.contentFrame = document.getElementById('contentFrame');
        this.progressFill = document.getElementById('progressFill');
        this.pageIndicators = document.getElementById('pageIndicators');
        
        this.init();
    }
    
    init() {
        this.setupPageIndicators();
        this.startRotation();
        this.setupKeyboardShortcuts();
    }
    
    setupPageIndicators() {
        const indicators = this.pageIndicators.querySelectorAll('.indicator');
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                this.goToPage(index);
            });
            indicator.title = this.pages[index].name;
        });
        this.updatePageIndicators();
    }
    
    startRotation() {
        // Start progress animation
        this.startProgressAnimation();
        
        // Set up page rotation
        this.rotationTimer = setInterval(() => {
            this.nextPage();
        }, this.rotationInterval);
    }
    
    startProgressAnimation() {
        this.progress = 0;
        this.progressFill.style.width = '0%';
        
        const progressStep = 100 / (this.rotationInterval / 100);
        this.progressTimer = setInterval(() => {
            this.progress = Math.min(this.progress + progressStep, 100);
            this.progressFill.style.width = `${this.progress}%`;
        }, 100);
    }
    
    nextPage() {
        this.currentPageIndex = (this.currentPageIndex + 1) % this.pages.length;
        this.loadCurrentPage();
        this.resetProgress();
    }
    
    goToPage(index) {
        if (index >= 0 && index < this.pages.length) {
            this.currentPageIndex = index;
            this.loadCurrentPage();
            this.resetRotation();
        }
    }
    
    loadCurrentPage() {
        const currentPage = this.pages[this.currentPageIndex];
        this.contentFrame.src = currentPage.url;
        this.updatePageIndicators();
    }
    
    updatePageIndicators() {
        const indicators = this.pageIndicators.querySelectorAll('.indicator');
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentPageIndex);
        });
    }
    
    resetProgress() {
        clearInterval(this.progressTimer);
        this.startProgressAnimation();
    }
    
    resetRotation() {
        clearInterval(this.rotationTimer);
        clearInterval(this.progressTimer);
        this.startRotation();
    }
    
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (event) => {
            switch (event.key) {
                case 'ArrowLeft':
                    event.preventDefault();
                    this.goToPage((this.currentPageIndex - 1 + this.pages.length) % this.pages.length);
                    break;
                case 'ArrowRight':
                    event.preventDefault();
                    this.goToPage((this.currentPageIndex + 1) % this.pages.length);
                    break;
                case '1':
                    event.preventDefault();
                    this.goToPage(0);
                    break;
                case '2':
                    event.preventDefault();
                    this.goToPage(1);
                    break;
                case '3':
                    event.preventDefault();
                    this.goToPage(2);
                    break;
                case 'Escape':
                    if (document.fullscreenElement) {
                        document.exitFullscreen();
                    }
                    break;
                case 'F11':
                    event.preventDefault();
                    if (!document.fullscreenElement) {
                        document.documentElement.requestFullscreen();
                    } else {
                        document.exitFullscreen();
                    }
                    break;
            }
        });
    }
}

// Initialize the display when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new DHLInfoDisplay();
});