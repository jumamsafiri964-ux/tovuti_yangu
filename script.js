// Data storage
let events = [
    { id: 1, name: 'New Year Welcome Ceremony', date: '2026-07-15', location: 'Main Hall', description: 'Join us for the exciting opening ceremony of the academic year with performances, announcements, and networking opportunities.' },
    { id: 2, name: 'Leadership Meeting', date: '2026-07-22', location: 'Conference Room', description: 'Monthly leadership team meeting to discuss organization updates and upcoming initiatives.' },
    { id: 3, name: 'Student Workshop: Professional Development', date: '2026-07-29', location: 'Auditorium', description: 'Learn valuable skills on resume writing, interview preparation, and career planning from industry experts.' },
    { id: 4, name: 'Sports Day Celebration', date: '2026-08-05', location: 'Sports Complex', description: 'Fun-filled day featuring various sports competitions, games, and team building activities for all students.' },
    { id: 5, name: 'Cultural Festival', date: '2026-08-12', location: 'Campus Grounds', description: 'Celebrate diversity with performances, food stalls, and activities representing different cultures and backgrounds.' }
];

let announcements = [
    { id: 1, title: 'Welcome to New Academic Year 2026', content: 'We warmly welcome all returning and new students to EASTC! This year promises to be filled with exciting events, learning opportunities, and personal growth. Make sure to check this page regularly for important updates and announcements.' },
    { id: 2, title: 'Office Location Changed', content: 'Please note that the EASTC Student Organization office has relocated to the Student Center Building, Ground Floor, Room 102. You can still reach us at info@eastc.edu.tz or visit us during office hours (Monday to Friday, 9AM-4PM).' },
    { id: 3, title: 'System Maintenance Notice', content: 'Website maintenance is scheduled for Saturday, July 13, 2026, from 2:00 PM to 6:00 PM. During this time, the website may be temporarily unavailable. We apologize for any inconvenience.' },
    { id: 4, title: 'Call for Event Volunteers', content: 'We are looking for enthusiastic volunteers to help organize upcoming student events. If you are interested in gaining experience and making a positive impact, please contact our office or fill out the volunteer form on this website.' },
    { id: 5, title: 'Important: Upcoming Deadline', content: 'The deadline for event proposals is July 30, 2026. Submit your event ideas to be considered for scheduling in the second semester. All proposals should include objectives, timeline, and expected participants.' }
];

let teamMembers = [
    { name: 'MARIO MACHA', position: 'President', image: 'images/mario_macha.jpg' },
    { name: 'NESTA MSOLA', position: 'Vice President', image: 'images/nesta_msola.jpg' },
    { name: 'TUMAINI HOSEA', position: 'Prime Minister', image: 'images/tumaini_hosea.jpg' },
    { name: 'STEVEN LADISLAUS', position: 'Chief Secretary', image: 'images/steven_ladislaus.jpg' },
    { name: 'BRIGHTON JOHN', position: 'Minister of President\'s Office', image: 'images/brighton_john.jpg' },
    { name: 'HERIETH ONESMO', position: 'D/Minister of President\'s Office', image: 'images/herieth_onesmo.jpg' },
    { name: 'ANUWARY MWITIKE', position: 'Minister of Constitution, Justice and Legal Affairs', image: 'images/anuwary_mwitike.jpg' },
    { name: 'ASHA ABDALLAH', position: 'Secretary Minister of Constitution, Justice and Legal Affairs', image: 'images/asha_abdallah.jpg' },
    { name: 'FADHILI JEFTA', position: 'Minister of Finance and Planning', image: 'images/fadhili_jefta.jpg' },
    { name: 'CAROLINE VICTOR', position: 'Secretary Minister of Finance and Planning', image: 'images/caroline_victor.jpg' },
    { name: 'KHADIJA TAFAWA', position: 'Minister of Health and Social Welfare', image: 'images/khadija_tafawa.jpg' },
    { name: 'BRIGHT MTUI', position: 'D/Minister of Health and Social Welfare', image: 'images/bright_mtui.jpg' },
    { name: 'VICTORIA KASAPILA', position: 'Minister of Foreign Affairs', image: 'images/victoria_kasapila.jpg' },
    { name: 'ZAINAB ALI', position: 'Secretary Minister of Foreign Affairs', image: 'images/zainab_ali.jpg' },
    { name: 'AHMAD KIRUSHA', position: 'Minister of Sports and Entertainments', image: 'images/ahmad_kirusha.jpg' },
    { name: 'SELEMANI MAULIDI', position: 'Secretary Minister of Sports and Entertainments', image: 'images/selemani_maulidi.jpg' }
];

// Render functions
function renderEvents() {
    const eventsGrid = document.getElementById('eventsGrid');
    eventsGrid.innerHTML = '';
    events.forEach(event => {
        const eventCard = document.createElement('div');
        eventCard.className = 'event-card';
        const eventDate = new Date(event.date).toLocaleDateString('sw-TZ');
        eventCard.innerHTML = `
            <h3>${event.name}</h3>
            <div class="event-date">📅 ${eventDate}</div>
            <p>${event.description}</p>
            <div class="event-actions">
                <button class="btn btn-secondary" onclick="editEvent(${event.id})">Edit</button>
                <button class="btn btn-danger" onclick="deleteEvent(${event.id})">Delete</button>
            </div>
        `;
        eventsGrid.appendChild(eventCard);
    });
}

function renderAnnouncements() {
    const announcementList = document.getElementById('announcementList');
    announcementList.innerHTML = '';
    announcements.forEach(announcement => {
        const announcementItem = document.createElement('div');
        announcementItem.className = 'announcement-item';
        announcementItem.innerHTML = `
            <h4>${announcement.title}</h4>
            <p>${announcement.content}</p>
            <div class="announcement-date">
                <button class="btn btn-secondary" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;" onclick="editAnnouncement(${announcement.id})">Edit</button>
                <button class="btn btn-danger" style="padding: 0.4rem 0.8rem; font-size: 0.8rem; margin-left: 0.5rem;" onclick="deleteAnnouncement(${announcement.id})">Delete</button>
            </div>
        `;
        announcementList.appendChild(announcementItem);
    });
}

function renderTeam() {
    const teamGrid = document.getElementById('teamGrid');
    teamGrid.innerHTML = '';
    teamMembers.forEach(member => {
        const avatarContent = member.image
            ? `<img src="${member.image}" alt="${member.name}">`
            : member.name.charAt(0);
        const memberCard = document.createElement('div');
        memberCard.className = 'team-member';
        memberCard.innerHTML = `
            <div class="member-avatar">${avatarContent}</div>
            <h4>${member.name}</h4>
            <p>${member.position}</p>
        `;
        teamGrid.appendChild(memberCard);
    });
}

// Event CRUD operations
function openAddEventModal() {
    document.getElementById('addEventModal').style.display = 'block';
}

function closeAddEventModal() {
    document.getElementById('addEventModal').style.display = 'none';
}

function addEvent(e) {
    e.preventDefault();
    const name = document.getElementById('eventName').value;
    const date = document.getElementById('eventDate').value;
    const location = document.getElementById('eventLocation').value;
    const description = document.getElementById('eventDescription').value;

    const newEvent = {
        id: Math.max(...events.map(e => e.id), 0) + 1,
        name: name,
        date: date,
        location: location,
        description: description
    };

    events.push(newEvent);
    renderEvents();
    closeAddEventModal();
    document.getElementById('addEventModal').querySelector('form').reset();
    alert('Event successfully created! 🎉');
}

function editEvent(id) {
    const event = events.find(e => e.id === id);
    if (event) {
        const newName = prompt('Event Name:', event.name);
        const newDescription = prompt('Event Description:', event.description);
        if (newName && newDescription) {
            event.name = newName;
            event.description = newDescription;
            renderEvents();
            alert('Event successfully updated! ✏️');
        }
    }
}

function deleteEvent(id) {
    if (confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
        events = events.filter(e => e.id !== id);
        renderEvents();
        alert('Event successfully deleted! 🗑️');
    }
}

// Announcement CRUD operations
function openAddAnnouncementModal() {
    document.getElementById('addAnnouncementModal').style.display = 'block';
}

function closeAddAnnouncementModal() {
    document.getElementById('addAnnouncementModal').style.display = 'none';
}

function addAnnouncement(e) {
    e.preventDefault();
    const title = document.getElementById('announcementTitle').value;
    const content = document.getElementById('announcementContent').value;

    const newAnnouncement = {
        id: Math.max(...announcements.map(a => a.id), 0) + 1,
        title: title,
        content: content
    };

    announcements.push(newAnnouncement);
    renderAnnouncements();
    closeAddAnnouncementModal();
    document.getElementById('addAnnouncementModal').querySelector('form').reset();
    alert('Announcement successfully posted! 📢');
}

function editAnnouncement(id) {
    const announcement = announcements.find(a => a.id === id);
    if (announcement) {
        const newTitle = prompt('Announcement Title:', announcement.title);
        const newContent = prompt('Announcement Content:', announcement.content);
        if (newTitle && newContent) {
            announcement.title = newTitle;
            announcement.content = newContent;
            renderAnnouncements();
            alert('Announcement successfully updated! ✏️');
        }
    }
}

function deleteAnnouncement(id) {
    if (confirm('Are you sure you want to delete this announcement? This action cannot be undone.')) {
        announcements = announcements.filter(a => a.id !== id);
        renderAnnouncements();
        alert('Announcement successfully deleted! 🗑️');
    }
}

// Contact form
function submitContactForm(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    alert(`Asante ${name}! Ujumbe wako umepokea. Tutawasiliana nawe haraka sana.`);
    e.target.reset();
}

// Scroll to section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    element.scrollIntoView({ behavior: 'smooth' });
}

// Close modals when clicking outside
window.onclick = function(event) {
    const addEventModal = document.getElementById('addEventModal');
    const addAnnouncementModal = document.getElementById('addAnnouncementModal');

    if (event.target === addEventModal) {
        addEventModal.style.display = 'none';
    }
    if (event.target === addAnnouncementModal) {
        addAnnouncementModal.style.display = 'none';
    }
}

// Initialize
renderEvents();
renderAnnouncements();
