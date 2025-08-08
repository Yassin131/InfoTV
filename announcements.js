class AnnouncementsPage {
    constructor() {
        this.announcements = null;
        this.lastUpdate = new Date();
        this.refreshInterval = 10 * 60 * 1000; // 10 minutes
        
        this.init();
    }
    
    init() {
        this.setupClock();
        this.loadAnnouncements();
        this.setupDHLLogo();
        this.startAutoRefresh();
    }
    
    setupClock() {
        const updateClock = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString('de-DE', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
            const dateString = now.toLocaleDateString('de-DE', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            document.getElementById('currentTime').textContent = timeString;
            document.getElementById('currentDate').textContent = dateString;
        };
        
        updateClock();
        setInterval(updateClock, 1000);
    }
    
    async loadAnnouncements() {
        const loading = document.getElementById('loading');
        const announcementsGrid = document.getElementById('announcementsGrid');
        const noAnnouncements = document.getElementById('noAnnouncements');
        
        try {
            loading.style.display = 'block';
            announcementsGrid.style.display = 'none';
            noAnnouncements.style.display = 'none';
            
            const response = await fetch('/content/announcements.json');
            if (!response.ok) throw new Error('Network response was not ok');
            
            const data = await response.json();
            this.announcements = data;
            this.lastUpdate = new Date();
            
            this.renderAnnouncements();
            this.updateLastUpdateTime();
            this.updateAnnouncementCount();
            
        } catch (error) {
            console.error('Error fetching announcements:', error);
            this.loadFallbackAnnouncements();
        } finally {
            loading.style.display = 'none';
        }
    }
    
    loadFallbackAnnouncements() {
        this.announcements = {
            title: "Ankündigungen & Updates",
            lastUpdated: new Date().toISOString(),
            announcements: [
                {
                    id: 1,
                    category: 'System',
                    title: 'Informationen werden geladen',
                    description: 'Die Ankündigungen werden gerade aktualisiert. Bitte haben Sie einen Moment Geduld.',
                    date: new Date().toISOString().split('T')[0],
                    importance: 'medium'
                }
            ]
        };
        this.renderAnnouncements();
    }
    
    renderAnnouncements() {
        const announcementsGrid = document.getElementById('announcementsGrid');
        const noAnnouncements = document.getElementById('noAnnouncements');
        const pageTitle = document.getElementById('pageTitle');
        
        // Update page title
        pageTitle.textContent = this.announcements.title;
        
        if (!this.announcements.announcements || this.announcements.announcements.length === 0) {
            announcementsGrid.style.display = 'none';
            noAnnouncements.style.display = 'block';
            return;
        }
        
        announcementsGrid.innerHTML = '';
        announcementsGrid.style.display = 'grid';
        noAnnouncements.style.display = 'none';
        
        this.announcements.announcements.forEach(announcement => {
            const announcementItem = this.createAnnouncementItem(announcement);
            announcementsGrid.appendChild(announcementItem);
        });
    }
    
    createAnnouncementItem(announcement) {
        const itemDiv = document.createElement('div');
        const categoryClass = announcement.category.toLowerCase();
        itemDiv.className = `announcement-item ${categoryClass}`;
        
        const categoryIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        categoryIcon.classList.add('icon', 'category-icon', categoryClass);
        this.setCategoryIcon(categoryIcon, announcement.category);
        
        const categoryBadge = this.createCategoryBadge(announcement.category);
        const importanceBadge = this.createImportanceBadge(announcement.importance);
        const formattedDate = this.formatDate(announcement.date);
        
        itemDiv.innerHTML = `
            <div class="announcement-header">
                <div class="category-section">
                </div>
                <div class="header-row">
                    <h3 class="announcement-title">${announcement.title}</h3>
                </div>
            </div>
            <div class="announcement-content">
                <p class="announcement-description">${announcement.description}</p>
                <div class="announcement-footer">
                    <svg class="icon date-icon">
                        <use href="#calendar-icon"></use>
                    </svg>
                    <span>Datum: ${formattedDate}</span>
                </div>
            </div>
        `;
        
        // Insert category icon and badge
        const categorySection = itemDiv.querySelector('.category-section');
        categorySection.appendChild(categoryIcon);
        categorySection.appendChild(categoryBadge);
        
        // Insert importance badge
        const headerRow = itemDiv.querySelector('.header-row');
        headerRow.appendChild(importanceBadge);
        
        return itemDiv;
    }
    
    setCategoryIcon(svgElement, category) {
        const useElement = document.createElementNS('http://www.w3.org/2000/svg', 'use');
        let iconId;
        
        switch (category.toLowerCase()) {
            case 'system':
                iconId = '#settings-icon';
                break;
            case 'event':
                iconId = '#calendar-icon';
                break;
            case 'training':
                iconId = '#users-icon';
                break;
            case 'safety':
                iconId = '#shield-icon';
                break;
            default:
                iconId = '#megaphone-icon';
        }
        
        useElement.setAttribute('href', iconId);
        svgElement.innerHTML = '';
        svgElement.appendChild(useElement);
    }
    
    createCategoryBadge(category) {
        const badge = document.createElement('span');
        badge.className = 'badge badge-outline category-badge';
        badge.textContent = category;
        return badge;
    }
    
    createImportanceBadge(importance) {
        const badge = document.createElement('span');
        badge.className = `badge importance-badge`;
        
        const importanceText = {
            'high': 'Wichtig',
            'medium': 'Normal',
            'low': 'Info'
        };
        
        const importanceClass = {
            'high': 'wichtig',
            'medium': 'normal',
            'low': 'info'
        };
        
        badge.classList.add(importanceClass[importance] || 'info');
        badge.textContent = importanceText[importance] || 'Unbekannt';
        return badge;
    }
    
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('de-DE', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    }
    
    updateLastUpdateTime() {
        const lastUpdateElement = document.getElementById('lastUpdate');
        const timeString = this.lastUpdate.toLocaleString('de-DE');
        lastUpdateElement.textContent = timeString;
    }
    
    updateAnnouncementCount() {
        const countBadge = document.getElementById('countBadge');
        const count = this.announcements.announcements ? this.announcements.announcements.length : 0;
        countBadge.textContent = `${count} Ankündigungen`;
    }
    
    startAutoRefresh() {
        setInterval(() => {
            this.loadAnnouncements();
        }, this.refreshInterval);
    }
    
    setupDHLLogo() {
        const logo = document.getElementById('dhlLogo');
        if (logo && !logo.src.includes('data:') && !logo.complete) {
            // Fallback if logo doesn't load
            logo.onerror = () => {
                logo.style.display = 'none';
                const logoSection = document.querySelector('.logo-section');
                const textLogo = document.createElement('div');
                textLogo.innerHTML = '<strong style="color: var(--dhl-yellow); font-size: 24px;">DHL</strong>';
                logoSection.insertBefore(textLogo, logoSection.firstChild);
            };
        }
    }
}

// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AnnouncementsPage();
});