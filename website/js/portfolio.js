'use strict';

const architectures = {
    cloud: {
        title: 'From commit to cloud.',
        href: '#cloud-project-1',
        stages: [
            ['GH', 'GitHub', 'Source', 'Version-controlled website and infrastructure. A push to main starts the deployment workflow.'],
            ['CI', 'Actions', 'Deploy', 'GitHub Actions authenticates with AWS and synchronizes the website files to Amazon S3.'],
            ['S3', 'Amazon S3', 'Store', 'Amazon S3 stores the static HTML, styles, scripts, and images that make up this portfolio.'],
            ['CF', 'CloudFront', 'Deliver', 'CloudFront delivers the website from edge locations. Cache invalidation makes new deployments available.']
        ]
    },
    automation: {
        title: 'From inquiry to follow-up.',
        href: '#automation-project-2',
        stages: [
            ['GS', 'Sheets', 'Capture', 'A new row in Google Sheets triggers the n8n workflow with the incoming lead information.'],
            ['TC', 'Classifier', 'Understand', 'An OpenRouter-backed text classifier sorts inquiries into appointment, pricing, general inquiry, partnership, or other categories.'],
            ['AI', 'AI Agent', 'Compose', 'The general inquiry route connects to an AI agent with an OpenRouter chat model for follow-up generation.'],
            ['GM', 'Gmail', 'Follow up', 'The agent output connects to a Gmail send-message step. This diagram explains the configured workflow; it does not send email.']
        ]
    }
};

const architectureButtons = [...document.querySelectorAll('[data-architecture]')];
const nodes = document.getElementById('explorer-nodes');
function selectStage(key, index) {
    const stage = architectures[key].stages[index];
    [...nodes.children].forEach((node, i) => node.setAttribute('aria-pressed', String(i === index)));
    document.getElementById('explorer-step').textContent = `0${index + 1} / ${stage[2].toUpperCase()}`;
    document.getElementById('explorer-stage').textContent = stage[1];
    document.getElementById('explorer-copy').textContent = stage[3];
}

function selectArchitecture(key) {
    const architecture = architectures[key];
    architectureButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.architecture === key)));
    document.querySelector('.hero-panel').dataset.architecture = key;
    document.getElementById('explorer-title').textContent = architecture.title;
    document.getElementById('explorer-link').href = architecture.href;
    nodes.replaceChildren();
    architecture.stages.forEach((stage, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'explorer-node';
        const icon = document.createElement('span');
        icon.className = 'node-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = stage[0];
        const label = document.createElement('span');
        label.textContent = stage[1];
        button.append(icon, label);
        button.addEventListener('click', () => selectStage(key, index));
        nodes.append(button);
    });
    selectStage(key, 0);
}
architectureButtons.forEach(button => button.addEventListener('click', () => selectArchitecture(button.dataset.architecture)));
selectArchitecture('cloud');

const projects = [...document.querySelectorAll('[data-category]')];
const filters = [...document.querySelectorAll('[data-filter]')];
function filterProjects(category) {
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    projects.forEach(project => { project.hidden = category !== 'all' && project.dataset.category !== category; });
    const count = projects.filter(project => !project.hidden).length;
    document.getElementById('project-count').textContent = `Showing ${count} project${count === 1 ? '' : 's'}`;
}
filters.forEach(button => button.addEventListener('click', () => filterProjects(button.dataset.filter)));

// Keep direct project links useful even when a different filter was selected.
function revealLinkedProject(hash) {
    const project = projects.find(item => `#${item.id}` === hash);
    if (project?.hidden) filterProjects('all');
}
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => revealLinkedProject(link.getAttribute('href')));
});
window.addEventListener('hashchange', () => {
    revealLinkedProject(location.hash);
    projects.find(item => `#${item.id}` === location.hash)?.scrollIntoView({ block: 'start' });
});

const dialog = document.getElementById('workflow-dialog');
const zoomButton = document.getElementById('image-zoom');
const imageScroll = dialog.querySelector('.dialog-image-scroll');
if (typeof dialog.showModal === 'function') {
    document.querySelectorAll('.workflow-open').forEach(link => {
        link.setAttribute('aria-haspopup', 'dialog');
        link.setAttribute('aria-controls', dialog.id);
        link.setAttribute('aria-label', 'Explore the n8n workflow screenshot');
        link.addEventListener('click', event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            dialog.showModal();
            document.body.classList.add('dialog-open');
        });
    });
    document.getElementById('image-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => {
        document.body.classList.remove('dialog-open');
        dialog.classList.remove('is-zoomed');
        zoomButton.setAttribute('aria-pressed', 'false');
        zoomButton.textContent = 'Zoom in';
        imageScroll.scrollTo(0, 0);
    });
    zoomButton.addEventListener('click', () => {
        const zoomed = dialog.classList.toggle('is-zoomed');
        zoomButton.setAttribute('aria-pressed', String(zoomed));
        zoomButton.textContent = zoomed ? 'Fit image' : 'Zoom in';
    });
}

const menuToggle = document.getElementById('nav-toggle');
const navLinks = [...document.querySelectorAll('.nav-links a')];
navLinks.forEach(link => link.addEventListener('click', () => { menuToggle.checked = false; }));
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle.checked) {
        menuToggle.checked = false;
        menuToggle.focus();
    }
});
document.addEventListener('click', event => {
    if (!event.target.closest('.site-nav')) menuToggle.checked = false;
});

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            navLinks.forEach(link => {
                if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
                else link.removeAttribute('aria-current');
            });
        });
    }, { rootMargin: '-15% 0px -65% 0px' });
    document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
    const heroObserver = new IntersectionObserver(([entry]) => {
        document.querySelector('.back-to-top').hidden = entry.isIntersecting;
        if (entry.isIntersecting) navLinks.forEach(link => link.removeAttribute('aria-current'));
    });
    heroObserver.observe(document.querySelector('.hero'));
}

document.querySelectorAll('.js-only').forEach(element => { element.hidden = false; });
