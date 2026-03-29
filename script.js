// 1. Data Store
let userData = {
    personal: {},
    summary: "",
    skills: "",
    projects: [],
    experience: [],
    educationList: [],
    certs: "",
    hobbies: ""
};

// 2. Data Sync Logic
function updatePreview() {
    userData.personal = {
        name: document.getElementById('fullName').value || "YOUR NAME",
        title: document.getElementById('jobTitle').value || "Professional Title",
        email: document.getElementById('email').value || "",
        phone: document.getElementById('phone').value || "",
        location: document.getElementById('location').value || "",
        linkedin: document.getElementById('linkedin').value || "",
        github: document.getElementById('github').value || ""
    };
    
    userData.summary = document.getElementById('summaryInput').value || "";
    userData.skills = document.getElementById('skillsInput').value || "";
    userData.certs = document.getElementById('certInput').value || "";
    userData.hobbies = document.getElementById('hobbiesInput').value || "";

    // Sync Projects
    userData.projects = [];
    document.querySelectorAll('#projectList .dynamic-input').forEach(div => {
        userData.projects.push({
            title: div.querySelector('.proj-title').value,
            tech: div.querySelector('.proj-tech').value,
            desc: div.querySelector('.proj-desc').value
        });
    });

    // Sync Experience
    userData.experience = [];
    document.querySelectorAll('#experienceList .dynamic-input').forEach(div => {
        userData.experience.push({
            company: div.querySelector('.exp-title').value,
            role: div.querySelector('.exp-subtitle').value,
            desc: div.querySelector('.exp-desc').value
        });
    });

    // Sync Education
    userData.educationList = [];
    document.querySelectorAll('#educationList .dynamic-input').forEach(div => {
        userData.educationList.push({
            degree: div.querySelector('.edu-title').value,
            school: div.querySelector('.edu-subtitle').value,
            year: div.querySelector('.edu-desc').value
        });
    });

    renderResume(); 
}

// 3. Rendering Logic
function renderResume() {
    const container = document.getElementById('resumeRender');
    
    let html = `
        <div class="resume-header">
            <h1>${userData.personal.name.toUpperCase()}</h1>
            <p class="job-title">${userData.personal.title}</p>
            <div class="contact-info">
                <span>${userData.personal.email}</span> 
                ${userData.personal.phone ? ' | ' + userData.personal.phone : ''} 
                ${userData.personal.location ? ' | ' + userData.personal.location : ''}
            </div>
            <div class="contact-info">
                <small>${userData.personal.linkedin} ${userData.personal.github ? ' | ' + userData.personal.github : ''}</small>
            </div>
        </div>

        <div class="resume-section">
            <h3>Professional Summary</h3>
            <p>${userData.summary || "Your professional summary..."}</p>
        </div>
    `;

    if (userData.skills) {
        html += `<div class="resume-section"><h3>Technical Skills</h3><p>${userData.skills}</p></div>`;
    }

    if (userData.projects.some(p => p.title)) {
        html += `<div class="resume-section"><h3>Projects</h3>`;
        userData.projects.forEach(p => {
            if(p.title) html += `<div class="project-entry"><strong>${p.title}</strong> | <small>${p.tech}</small><p>${p.desc}</p></div>`;
        });
        html += `</div>`;
    }

    if (userData.experience.some(e => e.company)) {
        html += `<div class="resume-section"><h3>Work Experience</h3>`;
        userData.experience.forEach(e => {
            if(e.company) html += `<div class="experience-entry"><strong>${e.company}</strong> - <em>${e.role}</em><p>${e.desc}</p></div>`;
        });
        html += `</div>`;
    }

    if (userData.certs) {
        html += `<div class="resume-section"><h3>Certifications</h3><p style="white-space: pre-line;">${userData.certs}</p></div>`;
    }

    if (userData.educationList.some(edu => edu.degree)) {
        html += `<div class="resume-section"><h3>Education</h3>`;
        userData.educationList.forEach(edu => {
            if(edu.degree) {
                html += `<div class="experience-entry"><strong>${edu.degree}</strong> - <em>${edu.school}</em><p>${edu.year}</p></div>`;
            }
        });
        html += `</div>`;
    }

    if (userData.hobbies) {
        html += `<div class="resume-section"><h3>Hobbies</h3><p>${userData.hobbies}</p></div>`;
    }

    container.innerHTML = html;
}

// 4. Field Generators
function addProject() {
    const list = document.getElementById('projectList');
    const div = document.createElement('div');
    div.className = 'dynamic-input';
    div.innerHTML = `
        <input type="text" placeholder="Project Name" class="proj-title" oninput="updatePreview()">
        <input type="text" placeholder="Tech Stack" class="proj-tech" oninput="updatePreview()">
        <textarea placeholder="Description" class="proj-desc" oninput="updatePreview()"></textarea>`;
    list.appendChild(div);
}

function addExperience() {
    const list = document.getElementById('experienceList');
    const div = document.createElement('div');
    div.className = 'dynamic-input';
    div.innerHTML = `
        <input type="text" placeholder="Company" class="exp-title" oninput="updatePreview()">
        <input type="text" placeholder="Role" class="exp-subtitle" oninput="updatePreview()">
        <textarea placeholder="Achievements" class="exp-desc" oninput="updatePreview()"></textarea>`;
    list.appendChild(div);
}

function addEducation() {
    const list = document.getElementById('educationList');
    const div = document.createElement('div');
    div.className = 'dynamic-input';
    div.innerHTML = `
        <input type="text" placeholder="Degree" class="edu-title" oninput="updatePreview()">
        <input type="text" placeholder="University" class="edu-subtitle" oninput="updatePreview()">
        <input type="text" placeholder="Year" class="edu-desc" oninput="updatePreview()">`;
    list.appendChild(div);
    div.scrollIntoView({ behavior: 'smooth' });
}

// 5. Template & UI Helpers
function setTemplate(styleName) {
    const resume = document.getElementById('resumeRender');
    const allThemes = ['modern-theme', 'classic-theme', 'creative-theme', 'minimal-theme', 'executive-theme', 'tech-theme', 'compact-theme', 'elegant-theme', 'bold-theme', 'fresher-theme'];
    resume.classList.remove(...allThemes);
    resume.classList.add(`${styleName}-theme`);
    
    document.querySelectorAll('.temp-card').forEach(c => c.classList.remove('active'));
    if(event.currentTarget) event.currentTarget.classList.add('active');
    renderResume(); 
}

function openTemplateModal() { document.getElementById('templateModal').style.display = 'flex'; }
function closeTemplateModal() { document.getElementById('templateModal').style.display = 'none'; }

function downloadPDF() { 
    const element = document.getElementById('resumeRender');
    const opt = {
        margin: 0,
        filename: 'Elite_Resume.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
}

function toggleMobilePreview() {
    const preview = document.querySelector('.preview-side');
    const toggleBtn = document.getElementById('viewToggleBtn');
    const closeBtn = document.querySelector('.mobile-close-btn'); // X button-ai select panrom
    
    preview.classList.toggle('active');
    
    if (preview.classList.contains('active')) {
        // Resume View-la irukkum bodhu:
        if(toggleBtn) toggleBtn.innerHTML = "<i class='bx bx-edit-alt'></i> <span>Edit</span>";
        if(closeBtn) closeBtn.style.display = "flex"; // X-ai kaattu
    } else {
        // Edit Form-la irukkum bodhu:
        if(toggleBtn) toggleBtn.innerHTML = "<i class='bx bxs-show'></i> <span>View</span>";
        if(closeBtn) closeBtn.style.display = "none"; // X-ai maraichidu
    }
}
function setTemplate(styleName) {
    const resume = document.getElementById('resumeRender');
    
    // 1. List of all theme classes
    const allThemes = [
        'modern-theme', 'classic-theme', 'tech-theme', 'executive-theme', 
        'minimal-theme', 'elegant-theme', 'bold-theme', 'creative-theme', 
        'compact-theme', 'fresher-theme'
    ];
    
    // 2. Clear existing theme classes
    resume.classList.remove(...allThemes);
    
    // 3. Add the selected theme class
    resume.classList.add(`${styleName}-theme`);
    
    // 4. Update Modal UI (Active state highlight)
    document.querySelectorAll('.temp-card').forEach(card => {
        card.classList.remove('active');
    });
    
    // Event null check to handle direct clicks
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }

    // 5. Final Refresh and Close
    renderResume(); // Content-ai refresh pannum
    closeTemplateModal(); // Modal-ai moodum
}