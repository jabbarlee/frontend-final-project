// app.js
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('scentForm');
    const resultsDiv = document.getElementById('results');
    const aiOutput = document.getElementById('ai-output');
    const sessionIdLabel = document.getElementById('sessionId');
    const progressBar = document.getElementById('wizardProgressBar');
    const progressText = document.getElementById('wizardProgressText');
    const nextButton = document.getElementById('nextButton');
    const backButton = document.getElementById('backButton');
    const submitButton = document.getElementById('submitButton');
    const steps = Array.from(document.querySelectorAll('.wizard-step'));
    const storage = window.MixMistScentStorage;

    const stepDefinitions = [
        { key: 'baseNotes', label: 'Base notes' },
        { key: 'heartNotes', label: 'Heart notes' },
        { key: 'topNotes', label: 'Top notes' },
        { key: 'environment', label: 'Environment' },
        { key: 'occasion', label: 'Occasion' },
    ];

    const noteCopy = {
        vanilla: 'Warm vanilla',
        amber: 'Golden amber',
        musk: 'Soft musk',
        floral: 'Floral heart',
        spicy: 'Spiced heart',
        herbal: 'Herbal heart',
        citrus: 'Citrus lift',
        fresh: 'Fresh opening',
        green: 'Green opening',
        summer: 'Summer setting',
        winter: 'Winter setting',
        fall: 'Fall setting',
        spring: 'Spring setting',
        'date-night': 'Date night',
        gym: 'Gym',
        casual: 'Casual',
        other: 'Other',
    };

    const scentSession = storage ? storage.createSession() : null;
    let currentStep = 0;

    function getStepValue(stepKey) {
        return form.querySelector(`input[name="${stepKey}"]:checked`)?.value || '';
    }

    function collectAnswers() {
        return stepDefinitions.reduce((answers, step) => {
            answers[step.key] = getStepValue(step.key);
            return answers;
        }, {});
    }

    function persistSession(extra = {}) {
        if (!storage || !scentSession) {
            return;
        }

        storage.saveSession({
            ...scentSession,
            ...extra,
            currentStep,
            answers: collectAnswers(),
        });
    }

    function updateProgress() {
        const totalSteps = steps.length;
        const progress = ((currentStep + 1) / totalSteps) * 100;

        steps.forEach((step, index) => {
            step.hidden = index !== currentStep;
            step.classList.toggle('is-active', index === currentStep);
        });

        progressBar.style.width = `${progress}%`;
        progressText.textContent = `Step ${currentStep + 1} of ${totalSteps}`;
        backButton.hidden = currentStep === 0;
        nextButton.hidden = currentStep === totalSteps - 1;
        submitButton.hidden = currentStep !== totalSteps - 1;
        persistSession();
    }

    function moveNext() {
        if (currentStep < steps.length - 1) {
            currentStep += 1;
            updateProgress();
        }
    }

    function moveBack() {
        if (currentStep > 0) {
            currentStep -= 1;
            updateProgress();
        }
    }

    if (sessionIdLabel && scentSession) {
        sessionIdLabel.textContent = scentSession.id;
    }

    if (form && storage && scentSession) {
        form.dataset.sessionId = scentSession.id;
    }

    if (form) {
        form.addEventListener('change', () => {
            persistSession();
        });

        nextButton.addEventListener('click', () => {
            moveNext();
        });

        backButton.addEventListener('click', () => {
            moveBack();
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload

            const answers = collectAnswers();
            const profile = {
                ...scentSession,
                status: 'complete',
                currentStep: steps.length - 1,
                answers,
            };

            persistSession({ status: 'complete' });

            const baseNotes = noteCopy[answers.baseNotes] || 'Base notes';
            const heartNotes = noteCopy[answers.heartNotes] || 'Heart notes';
            const topNotes = noteCopy[answers.topNotes] || 'Top notes';
            const environment = noteCopy[answers.environment] || 'Environment';
            const occasion = noteCopy[answers.occasion] || 'Occasion';

            resultsDiv.hidden = false;
            aiOutput.textContent = 'Analyzing your scent profile...';
            aiOutput.style.color = "var(--text-light)";
            
            setTimeout(() => {
                aiOutput.style.color = "var(--accent)";
                aiOutput.innerHTML = `
                  <strong>Session ID:</strong> ${profile.id}<br><br>
                  <strong>Base:</strong> ${baseNotes}<br>
                  <strong>Heart:</strong> ${heartNotes}<br>
                  <strong>Top:</strong> ${topNotes}<br>
                  <strong>Environment:</strong> ${environment}<br>
                  <strong>Occasion:</strong> ${occasion}
                `;
            }, 1500);
        });

        updateProgress();
    }
});