
let reservationState = {
    currentStep: 1,
    guestCount: 0,
    date: '',
    time: '',
    customerInfo: null,
    currentMonth: new Date().getMonth(), 
    currentYear: new Date().getFullYear()
};
function renderHomeView() {
    return `
        <div class="page home-page-premium">
            
            <div class="home-content-side">
                <div class="home-hero">
                    <h1>JARDİN DU PARADİS</h1>
                    <p class="subtitle">Modern Fransız Mutfağının İzinde Bir Gastronomi Deneyimi</p>
                </div>

                <div class="premium-info-zone">
                    <span class="zone-title">Rezervasyon Politikamız</span>
                    
                    <div class="policy-item">
                        <span class="policy-num">01</span>
                        <p><strong>Kıyafet Kuralı (Dress Code):</strong> Restoranımızda 'Akıllı Şık' (Smart Casual) giyim kuralı uygulanmaktadır. Şort, spor atlet ve terlik ile giriş yapılamamaktadır.</p>
                    </div>
                    
                    <div class="policy-item">
                        <span class="policy-num">02</span>
                        <p><strong>Çocuk Politikası:</strong> Gastronomi deneyiminin uzunluğu ve konsepti gereği, restoranımıza 10 yaş ve üzeri misafirlerimizi kabul edebilmekteyiz.</p>
                    </div>
                    
                    <div class="policy-item">
                        <span class="policy-num">03</span>
                        <p><strong>Gecikme Payı:</strong> Masanız, rezervasyon saatinizden itibaren en fazla 20 dakika bekletilir. Gecikme durumunda rezervasyonunuz otomatik olarak iptal edilebilir.</p>
                    </div>
                    
                    <div class="policy-item">
                        <span class="policy-num">04</span>
                        <p><strong>Alerji ve Hassasiyetler:</strong> Deneyiminizin kusursuz olması için lütfen alerjilerinizi ve özel diyet gereksinimlerinizi rezervasyon adımındaki "Özel Notlar" kısmında belirtiniz.</p>
                    </div>
                </div>

                <button class="btn-primary main-booking-btn" onclick="navigateTo('booking')">
                    Rezervasyon Yapın
                </button>
            </div>

           <div class="home-image-side">
               <img src="soupe.jpg" alt="Soupe à l'oignon - Jardin">
                <div class="image-overlay-text">Paris - İstanbul</div>
            </div>
        </div>
    `;
}
function renderBookingView() {
    return `
        <div class="page booking-page">
            <div class="stepper">
                <div class="step ${reservationState.currentStep >= 1 ? 'active' : ''}">1. Kişi</div>
                <div class="step ${reservationState.currentStep >= 2 ? 'active' : ''}">2. Tarih</div>
                <div class="step ${reservationState.currentStep >= 3 ? 'active' : ''}">3. Saat</div>
                <div class="step ${reservationState.currentStep >= 4 ? 'active' : ''}">4. Bilgiler</div>
            </div>

            <div id="step-content">
                ${renderCurrentStepContent()}
            </div>
        </div>
    `;
}

function renderCurrentStepContent() {
    if (reservationState.currentStep === 1) {
        return renderGuestStep();
    } else if (reservationState.currentStep === 2) {
        return renderCalendarStep();
    } else if (reservationState.currentStep === 3) {
        return renderTimeStep();
    } else if (reservationState.currentStep === 4) {
        return renderCustomerInfoStep(); //
    }
    
    return '';
}

function renderCalendarStep() {
    const months = [
        "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
        "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
    ];

    return `
        <div class="calendar-selection">
            <h2>Tarih Seçiniz</h2>
            
            <div class="calendar-container">
                <div class="calendar-header">
                    <button onclick="changeMonth(-1)">&lt;</button>
                    <span id="calendar-month-year">${months[reservationState.currentMonth]} ${reservationState.currentYear}</span>
                    <button onclick="changeMonth(1)">&gt;</button>
                </div>

                <div class="calendar-weekdays">
                    <div>Pzt</div><div>Sal</div><div>Çar</div><div>Per</div><div>Cum</div><div>Cmt</div><div>Paz</div>
                </div>

                <div class="calendar-days" id="calendar-days-grid">
                    ${generateCalendarDays()}
                </div>
            </div>
            
            <button class="btn-secondary" onclick="goBackStep(1)">Geri Dön</button>
        </div>
    `;
}

function renderTimeStep() {
    const lunchSlots = ["12:00", "12:30", "13:00", "13:30", "14:00"];
    const dinnerSlots = ["19:00", "19:30", "20:00", "20:30", "21:00", "21:30"];

    let lunchButtonsHTML = '';
    lunchSlots.forEach(time => {
        lunchButtonsHTML += `
            <button class="time-btn" onclick="selectTime('${time}')">${time}</button>
        `;
    });

    let dinnerButtonsHTML = '';
    dinnerSlots.forEach(time => {
        dinnerButtonsHTML += `
            <button class="time-btn" onclick="selectTime('${time}')">${time}</button>
        `;
    });

    return `
        <div class="time-selection">
            <h2>Saat Seçiniz</h2>
            <p class="selected-summary">Seçilen: ${reservationState.guestCount} Kişi | Tarih: ${reservationState.date}</p>

            <div class="service-section">
                <h3>Öğle Yemeği (Lunch)</h3>
                <div class="time-grid">
                    ${lunchButtonsHTML}
                </div>
            </div>

            <div class="service-section">
                <h3>Akşam Yemeği (Dinner)</h3>
                <div class="time-grid">
                    ${dinnerButtonsHTML}
                </div>
            </div>

            <div class="action-buttons">
                <button class="btn-secondary" onclick="goBackStep(2)">Geri Dön</button>
            </div>
        </div>
    `;
}

function renderCustomerInfoStep() {
    return `
        <div class="customer-info-selection">
            <h2>İletişim Bilgileri</h2>
            <p class="selected-summary">
                Özet: ${reservationState.guestCount} Kişi | Tarih: ${reservationState.date} | Saat: ${reservationState.time}
            </p>

            <form id="reservation-form" onsubmit="handleReservationSubmit(event)" class="info-form">
                <div class="form-group">
                    <label for="customer-name">Adınız Soyadınız *</label>
                    <input type="text" id="customer-name" required placeholder="Örn: Ahmet Yılmaz">
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="customer-email">E-posta Adresiniz *</label>
                        <input type="email" id="customer-email" required placeholder="name@example.com">
                    </div>
                    
                    <div class="form-group">
                        <label for="customer-phone">Telefon Numaranız *</label>
                        <input type="tel" id="customer-phone" required placeholder="05XX XXX XX XX">
                    </div>
                </div>

                <div class="form-group">
                    <label for="customer-notes">Özel Notlar (Alerji, Kutlama vb.)</label>
                    <textarea id="customer-notes" rows="3" placeholder="Restorana iletmek istediğiniz notlar..."></textarea>
                </div>

                <div class="form-actions">
                    <button type="button" class="btn-secondary" onclick="goBackStep(3)">Geri Dön</button>
                    <button type="submit" class="btn-primary">Rezervasyonu Tamamla</button>
                </div>
            </form>
        </div>
    `;
}

function renderGuestStep() {
    let buttonsHTML = '';
    for (let i = 1; i <= 8; i++) {
        buttonsHTML += `
            <button class="guest-btn" onclick="selectGuestCount(${i})">
                ${i} Kişi
            </button>
        `;
    }

    return `
        <div class="guest-selection">
            <h2>Kaç kişi olacaksınız?</h2>
            <div class="guest-grid">
                ${buttonsHTML}
            </div>
        </div>
    `;
}

function generateCalendarDays() {
    const year = reservationState.currentYear;
    const month = reservationState.currentMonth;

    let firstDayIndex = new Date(year, month, 1).getDay() - 1;
    if (firstDayIndex === -1) firstDayIndex = 6;

    const totalDays = new Date(year, month + 1, 0).getDate();

    let daysHTML = '';

    for (let i = 0; i < firstDayIndex; i++) {
        daysHTML += `<div class="empty-day"></div>`;
    }

    const today = new Date();
    for (let day = 1; day <= totalDays; day++) {
        const currentLoopDate = new Date(year, month, day);
        
        today.setHours(0,0,0,0);
        const isPast = currentLoopDate < today;

        if (isPast) {
            daysHTML += `<div class="day past-day">${day}</div>`;
        } else {
            const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            daysHTML += `
                <button class="day active-day" onclick="selectDate('${dateString}')">
                    ${day}
                </button>
            `;
        }
    }

    return daysHTML;
}

function selectGuestCount(count) {
    reservationState.guestCount = count;
    reservationState.currentStep = 2;

    const appContainer = document.getElementById('app');
    appContainer.innerHTML = renderBookingView();
}

function renderAdminStats(reservations) {
    const totalRez = reservations.length;

    const activeRez = reservations.filter(r => r.status === 'Onaylandı');

    const totalGuests = activeRez.reduce((sum, r) => sum + Number(r.guestCount), 0);

    const canceledCount = reservations.filter(r => r.status === 'İptal Edildi').length;

    return `
        <div class="admin-stats-grid">
            <div class="stat-card">
                <div class="stat-title">Toplam Talep</div>
                <div class="stat-value">${totalRez}</div>
                <div class="stat-desc">Sistemdeki toplam kayıt</div>
            </div>
            
            <div class="stat-card gold-card">
                <div class="stat-title">Beklenen Misafir</div>
                <div class="stat-value">${totalGuests} Kişi</div>
                <div class="stat-desc">Onaylı masalardaki toplam kişi</div>
            </div>

            <div class="stat-card">
                <div class="stat-title">Aktif Rezervasyon</div>
                <div class="stat-value">${activeRez.length}</div>
                <div class="stat-desc">Gelecek güncel masa sayısı</div>
            </div>

            <div class="stat-card red-card">
                <div class="stat-title">İptal Edilen</div>
                <div class="stat-value">${canceledCount}</div>
                <div class="stat-desc">İptal durumuna çekilenler</div>
            </div>
        </div>
    `;
}

function renderAdminView() {
    const allReservations = JSON.parse(localStorage.getItem('cafe_reservations')) || [];

    let tableRowsHTML = '';
    
    if (allReservations.length === 0) {
        tableRowsHTML = `<tr><td colspan="8" style="text-align:center; color:#666; padding:30px;">Henüz hiç rezervasyon yapılmamış.</td></tr>`;
    } else {
        [...allReservations].reverse().forEach(rez => {
            tableRowsHTML += `
                <tr>
                    <td><strong style="color: #d4af37;">${rez.code}</strong></td>
                    <td>${rez.customer.name}</td>
                    <td>${rez.customer.phone}</td>
                    <td>${rez.date}</td>
                    <td>${rez.time}</td>
                    <td>${rez.guestCount} Kişi</td>
                    <td><span class="status-badge ${rez.status === 'İptal Edildi' ? 'iptal' : 'onaylandi'}">${rez.status}</span></td>
                    <td>
                        ${rez.status === 'Onaylandı' ? 
                            `<button class="btn-cancel" onclick="updateReservationStatus('${rez.code}', 'İptal Edildi')">İptal Et</button>` : 
                            `<button class="btn-approve" onclick="updateReservationStatus('${rez.code}', 'Onaylandı')">Onayla</button>`
                        }
                    </td>
                </tr>
            `;
        });
    }

    return `
        <div class="page admin-page">
            <h1>Yönetim Paneli</h1>
            <p style="margin-bottom: 30px; color: #888;">Sistemdeki tüm rezervasyonları anlık olarak buradan takip edebilir ve durumlarını güncelleyebilirsiniz.</p>

            ${renderAdminStats(allReservations)}

            <h2 style="text-align: left; max-width: 1100px; margin: 40px auto 15px auto; font-size: 20px; font-weight: 400; color: #d4af37;">Rezervasyon Listesi</h2>

            <div class="table-container">
                <table class="admin-table">
                    <thead>
                        <tr>
                            <th>Kod</th>
                            <th>Müşteri</th>
                            <th>Telefon</th>
                            <th>Tarih</th>
                            <th>Saat</th>
                            <th>Kişi</th>
                            <th>Durum</th>
                            <th>İşlemler</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${tableRowsHTML}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function navigateTo(pageName) {
    const appContainer = document.getElementById('app');
    
    if (pageName === 'home') {
        appContainer.innerHTML = renderHomeView();
    } else if (pageName === 'booking') {
        appContainer.innerHTML = renderBookingView();
    } else if (pageName === 'admin') {
        appContainer.innerHTML = renderAdminView();
    } else {
        appContainer.innerHTML = renderHomeView();
    }
}

window.addEventListener('DOMContentLoaded', () => {
    navigateTo('home');
});

function changeMonth(direction) {
    reservationState.currentMonth += direction;

    if (reservationState.currentMonth > 11) {
        reservationState.currentMonth = 0;
        reservationState.currentYear += 1;
    }

    if (reservationState.currentMonth < 0) {
        reservationState.currentMonth = 11;
        reservationState.currentYear -= 1;
    }

    refreshBookingView();
}

function selectDate(selectedDate) {
    reservationState.date = selectedDate;
    reservationState.currentStep = 3; 
    refreshBookingView();
}

function goBackStep(targetStep) {
    reservationState.currentStep = targetStep;
    refreshBookingView();
}

function refreshBookingView() {
    const appContainer = document.getElementById('app');
    appContainer.innerHTML = renderBookingView();
}

function selectTime(selectedTime) {
    reservationState.time = selectedTime;
    
    reservationState.currentStep = 4;
    
    refreshBookingView();
}

function handleReservationSubmit(event) {

    event.preventDefault();
    const name = document.getElementById('customer-name').value;
    const email = document.getElementById('customer-email').value;
    const phone = document.getElementById('customer-phone').value;
    const notes = document.getElementById('customer-notes').value;

    reservationState.customerInfo = { name, email, phone, notes };

    const reservationCode = 'REZ-' + Math.floor(10000 + Math.random() * 90000);

    const finalReservation = {
        code: reservationCode,
        guestCount: reservationState.guestCount,
        date: reservationState.date,
        time: reservationState.time,
        customer: reservationState.customerInfo,
        status: 'Onaylandı', 
        createdAt: new Date().toLocaleString('tr-TR')
    };

    let allReservations = JSON.parse(localStorage.getItem('cafe_reservations')) || [];

    allReservations.push(finalReservation);
    
    localStorage.setItem('cafe_reservations', JSON.stringify(allReservations));

    showSuccessPage(reservationCode);
}

function showSuccessPage(code) {
    const stepContent = document.getElementById('step-content');
    
    stepContent.innerHTML = `
        <div class="success-screen">
            <div class="success-icon">✓</div>
            <h2>Rezervasyonunuz Başarıyla Alındı!</h2>
            <p>Bizi tercih ettiğiniz için teşekkür ederiz. Rezervasyon detaylarınız aşağıdadır:</p>
            
            <div class="success-details">
                <p><strong>Rezervasyon Kodu:</strong> <span class="highlight">${code}</span></p>
                <p><strong>Kişi Sayısı:</strong> ${reservationState.guestCount} Kişi</p>
                <p><strong>Tarih:</strong> ${reservationState.date}</p>
                <p><strong>Saat:</strong> ${reservationState.time}</p>
            </div>

            <div class="success-actions">
                <button class="btn-secondary" onclick="resetReservationFlow(); navigateTo('home');">Ana Sayfaya Dön</button>
                <button class="btn-primary" onclick="resetReservationFlow()">Yeni Rezervasyon Yap</button>
            </div>
        </div>
    `;
}

function resetReservationFlow() {
    reservationState = {
        currentStep: 1,
        guestCount: 0,
        date: '',
        time: '',
        customerInfo: null,
        currentMonth: new Date().getMonth(), 
        currentYear: new Date().getFullYear()
    };
    refreshBookingView();
}

function updateReservationStatus(rezCode, newStatus) {
    // 1. Güncel listeyi localStorage'dan alıyoruz
    let allReservations = JSON.parse(localStorage.getItem('cafe_reservations')) || [];

    allReservations = allReservations.map(rez => {
        if (rez.code === rezCode) {
            rez.status = newStatus;
        }
        return rez;
    });

    localStorage.setItem('cafe_reservations', JSON.stringify(allReservations));

    const appContainer = document.getElementById('app');
    appContainer.innerHTML = renderAdminView();
}


function navigateTo(pageName) {
    const appContainer = document.getElementById('app');
    
    if (pageName === 'home') {
        appContainer.innerHTML = renderHomeView();
    } else if (pageName === 'booking') {
        appContainer.innerHTML = renderBookingView();
    } else if (pageName === 'admin') {
        appContainer.innerHTML = renderAdminView();
    } else {
        appContainer.innerHTML = renderHomeView();
    }
}

window.addEventListener('DOMContentLoaded', () => {

    const urlParams = new URLSearchParams(window.location.search);
    const isAdmin = urlParams.get('admin');

    if (isAdmin === 'true') {
        navigateTo('admin');
    } else {
        navigateTo('home');
    }
});