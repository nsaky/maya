// This file is ONLY for dashboard.html
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. DATA & TRANSLATIONS (No Changes) ---
    const mockData = {
        en: [
            { ayushTerm: 'Ajirna', englishTerm: 'Indigestion', symptoms: 'Stomach heaviness, bloating, loss of appetite', namaste: 'AVD.GAST.001', icd: 'DD90.3', ayushMed: 'Hingwashtak Churna, Trikatu', allopathicMed: 'Esomeprazole, Pantoprazole', confidence: 0.98 },
            { ayushTerm: 'Amavata', englishTerm: 'Rheumatoid Arthritis', symptoms: 'Joint pain, swelling, stiffness, fever', namaste: 'AVD.MUSC.005', icd: 'FA20.0', ayushMed: 'Simhanada Guggulu, Yograj Guggulu', allopathicMed: 'Methotrexate, Ibuprofen', confidence: 0.95 },
            { ayushTerm: 'Madhumeha', englishTerm: 'Diabetes', symptoms: 'Frequent urination, excessive thirst, fatigue', namaste: 'AVD.ENDO.001', icd: '5A11', ayushMed: 'Chandraprabha Vati, Karela', allopathicMed: 'Metformin, Insulin', confidence: 0.92 },
            { ayushTerm: 'Kasa', englishTerm: 'Cough', symptoms: 'Throat irritation, chest congestion', namaste: 'AVD.RESP.002', icd: 'MD12', ayushMed: 'Sitopaladi Churna, Vasavaleha', allopathicMed: 'Dextromethorphan, Guaifenesin', confidence: 0.89 },
            { ayushTerm: 'Pandu', englishTerm: 'Anemia', symptoms: 'Paleness, fatigue, weakness', namaste: 'AVD.HEMA.001', icd: '3A00', ayushMed: 'Punarnava Mandoor, Lohasava', allopathicMed: 'Ferrous Sulfate, Folic Acid', confidence: 0.88 },
            { ayushTerm: 'Gridhrasi', englishTerm: 'Sciatica', symptoms: 'Radiating leg pain, numbness', namaste: 'AVD.NEURO.003', icd: 'ME84.3', ayushMed: 'Mahayograj Guggulu, Rasnadi Guggulu', allopathicMed: 'Ibuprofen, Gabapentin', confidence: 0.85 },
            { ayushTerm: 'Arsha', englishTerm: 'Hemorrhoids', symptoms: 'Pain during bowel movements, rectal bleeding', namaste: 'AVD.GAST.009', icd: 'DB60', ayushMed: 'Abhayarishta, Kankayan Vati', allopathicMed: 'Docusate, Hydrocortisone cream', confidence: 0.82 },
            { ayushTerm: 'Hikka', englishTerm: 'Hiccup', symptoms: 'Involuntary contraction of the diaphragm', namaste: 'AVD.RESP.004', icd: '8A06.21', ayushMed: 'Mayur Piccha Bhasma, Sutshekhar Ras', allopathicMed: 'Chlorpromazine, Metoclopramide', confidence: 0.80 },
            { ayushTerm: 'Jwara', englishTerm: 'Fever', symptoms: 'High body temperature, body aches', namaste: 'AVD.INFEC.001', icd: 'MG26', ayushMed: 'Sudarshan Churna, Tribhuvan Kirti Ras', allopathicMed: 'Paracetamol, Ibuprofen', confidence: 0.78 },
            { ayushTerm: 'Kamala', englishTerm: 'Jaundice', symptoms: 'Yellowing of skin and eyes, dark urine', namaste: 'AVD.HEPA.002', icd: 'ME10.1', ayushMed: 'Arogyavardhini Vati, Kutki Churna', allopathicMed: 'Ursodiol, Cholestyramine', confidence: 0.75 }
        ],
        hi: [
            { hindiTerm: 'अपच', symptoms: 'पेट में भारीपन, सूजन, भूख न लगना', namaste: 'AVD.GAST.001', icd: 'DD90.3', ayushMed: 'हिंगवष्टक चूर्ण, त्रिकटु', allopathicMed: 'एसोमेप्राज़ोल, पैंटोप्राज़ोल', confidence: 0.98 },
            { hindiTerm: 'आमवात', symptoms: 'जोड़ों में दर्द, सूजन, अकड़न, बुखार', namaste: 'AVD.MUSC.005', icd: 'FA20.0', ayushMed: 'सिंहनाद गुग्गुलु, योगराज गुग्गुलु', allopathicMed: 'मेथोट्रेक्सेट, इबुप्रोफेन', confidence: 0.95 },
            { hindiTerm: 'मधुमेह', symptoms: 'बार-बार पेशाब आना, अत्यधिक प्यास, थकान', namaste: 'AVD.ENDO.001', icd: '5A11', ayushMed: 'चंद्रप्रभा वटी, करेला', allopathicMed: 'मेटफॉर्मिन, इंसुलिन', confidence: 0.92 },
            { hindiTerm: 'खांसी', symptoms: 'गले में जलन, सीने में जकड़न', namaste: 'AVD.RESP.002', icd: 'MD12', ayushMed: 'सितोपलादि चूर्ण, वासावलेह', allopathicMed: 'डेक्सट्रोमेथॉर्फ़न, ग्वाइफेनेसिन', confidence: 0.89 },
            { hindiTerm: 'एनीमिया', symptoms: 'पीलापन, थकान, कमजोरी', namaste: 'AVD.HEMA.001', icd: '3A00', ayushMed: 'पुनर्नवा मंडूर, लोहासव', allopathicMed: 'फेरस सल्फेट, फोलिक एसिड', confidence: 0.88 },
            { hindiTerm: 'साइटिका', symptoms: 'पैर में दर्द, सुन्न होना', namaste: 'AVD.NEURO.003', icd: 'ME84.3', ayushMed: 'महायोगराज गुग्गुलु, रास्नादि गुग्गुलु', allopathicMed: 'इबुप्रोफेन, गैबापेंटिन', confidence: 0.85 },
            { hindiTerm: 'बवासीर', symptoms: 'शौच के दौरान दर्द, मलाशय से खून बहना', namaste: 'AVD.GAST.009', icd: 'DB60', ayushMed: 'अभयारिष्ट, कंकायन वटी', allopathicMed: 'डोक्यूसेट, हाइड्रोकार्टिसोन क्रीम', confidence: 0.82 },
            { hindiTerm: 'हिचकी', symptoms: 'डायाफ्राम का अनैच्छिक संकुचन', namaste: 'AVD.RESP.004', icd: '8A06.21', ayushMed: 'मयूर पिच्छ भस्म, सूतशेखर रस', allopathicMed: 'क्लोरप्रोमाज़ीन, मेटोक्लोप्रमाइड', confidence: 0.80 },
            { hindiTerm: 'बुखार', symptoms: 'शरीर का उच्च तापमान, बदन दर्द', namaste: 'AVD.INFEC.001', icd: 'MG26', ayushMed: 'सुदर्शन चूर्ण, त्रिभुवन कीर्ति रस', allopathicMed: 'पैरासिटामोल, इबुप्रोफेन', confidence: 0.78 },
            { hindiTerm: 'पीलिया', symptoms: 'त्वचा और आंखों का पीला पड़ना, गहरा मूत्र', namaste: 'AVD.HEPA.002', icd: 'ME10.1', ayushMed: 'आरोग्यवर्धिनी वटी, कुटकी चूर्ण', allopathicMed: 'उर्सोडिओल, कोलेस्टारामिन', confidence: 0.75 }
        ]
    };
    const translations = {
        en: {
            login_title: "Doctor Login", doctor_id: "Doctor ID", password: "Password", submit: "Submit", forgot_password: "Forgot Password?",
            welcome_doctor: "Welcome, Dr. ForgeCrypt",
            settings: "Settings", add_patient: "Add Patient", patient_records: "Patient Records",
            appointments_today: "Appointments Today", recent_activity: "Recent Activity", new_report_added: "New lab report added for Patient ID: P002",
            add_new_patient: "Add New Patient", patient_id: "Patient ID", patient_name: "Name", patient_age: "Age", patient_sex: "Sex",
            male: "Male", female: "Female", other: "Other", cancel: "Cancel", save_continue: "Save and Continue",
            new_patient_consultation: "New Patient Consultation", address: "Address", patient_history: "Patient History", diagnosis: "Diagnosis",
            prescribed_treatment: "Prescribed Treatment", submit_record: "Submit Record", patient_consultation_details: "Patient Consultation Details",
            edit_record: "Edit Record", close: "Close", disease: "Disease", description: "Description", namaste_code: "NAMASTE Code",
            icd_code: "ICD Code", treatment_prescribed: "Treatment Prescribed", view_details: "See Details", symptoms: "Symptoms",
            ayush_med: "Ayush Medicine", allopathic_med: "Allopathic Medicine", success: "Success!", record_saved: "Patient record has been saved successfully.", okay: "Okay",
            delete_record: "Delete Record", no_records: "No patient records found. Add a new patient to get started."
        },
        hi: {
            login_title: "डॉक्टर लॉगिन", doctor_id: "डॉक्टर आईडी", password: "पासवर्ड", submit: "प्रस्तुत", forgot_password: "पासवर्ड भूल गए?",
            welcome_doctor: "स्वागत है, डॉ. फोर्जक्रिप्ट",
            settings: "सेटिंग्स", add_patient: "रोगी जोड़ें", patient_records: "रोगी रिकॉर्ड",
            appointments_today: "आज की नियुक्तियाँ", recent_activity: "हाल की गतिविधि", new_report_added: "रोगी आईडी P002 के लिए नई लैब रिपोर्ट जोड़ी गई",
            add_new_patient: "नया रोगी जोड़ें", patient_id: "रोगी आईडी", patient_name: "नाम", patient_age: "उम्र", patient_sex: "लिंग",
            male: "पुरुष", female: "महिला", other: "अन्य", cancel: "रद्द करें", save_continue: "सहेजें और जारी रखें",
            new_patient_consultation: "नया रोगी परामर्श", address: "पता", patient_history: "रोगी का इतिहास", diagnosis: "निदान",
            prescribed_treatment: "निर्धारित उपचार", submit_record: "रिकॉर्ड जमा करें", patient_consultation_details: "रोगी परामर्श विवरण",
            edit_record: "रिकॉर्ड संपादित करें", close: "बंद करें", disease: "रोग", description: "विवरण", namaste_code: "नमस्ते कोड",
            icd_code: "आईसीडी कोड", treatment_prescribed: "निर्धारित उपचार", view_details: "विवरण देखें", symptoms: "लक्षण",
            ayush_med: "आयुष औषधि", allopathic_med: "एलोपैथिक औषधि", success: "सफलता!", record_saved: "रोगी का रिकॉर्ड सफलतापूर्वक सहेजा गया है।", okay: "ठीक है",
            delete_record: "रिकॉर्ड हटाएं", no_records: "कोई रोगी रिकॉर्ड नहीं मिला। आरंभ करने के लिए एक नया रोगी जोड़ें।"
        }
    };

    // --- 2. GET ALL DOM ELEMENTS ---
    const addPatientBtn = document.getElementById('addPatientBtn');
    const initialPopup = document.getElementById('addPatientInitialPopup');
    const cancelInitialBtn = document.getElementById('cancelInitialBtn');
    const initialPatientForm = document.getElementById('initialPatientForm');
    const fullPatientForm = document.getElementById('fullPatientForm');
    const diagnosisSearch = document.getElementById('diagnosisSearch');
    const autocompleteSuggestions = document.getElementById('autocompleteSuggestions');
    const selectedDiagnosisEl = document.getElementById('selectedDiagnosis');
    const patientDetailsPopup = document.getElementById('patientDetailsPopup');
    const closeDetailsBtn = document.getElementById('closeDetailsBtn');
    const successPopup = document.getElementById('successPopup');
    const successOkBtn = document.getElementById('successOkBtn');
    const languageSwitcher = document.getElementById('languageSwitcher');
    const patientRecordsContainer = document.getElementById('patientRecordsContainer');

    // --- 3. DEFINE STATE VARIABLES ---
    let currentLanguage = localStorage.getItem('maya-lang') || 'en';
    let currentPatientInfo = {};
    let selectedDiagnosisData = null;

    // --- 4. DEFINE ALL FUNCTIONS ---
    const setLanguage = (lang) => {
        currentLanguage = lang;
        localStorage.setItem('maya-lang', lang);
        document.querySelectorAll('[data-lang]').forEach(el => {
            const key = el.getAttribute('data-lang');
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });
        if (languageSwitcher) languageSwitcher.value = lang;
    };

    const showView = (viewId) => {
        document.getElementById('dashboardView').classList.add('hidden');
        document.getElementById('fullPatientFormView').classList.add('hidden');
        document.getElementById(viewId).classList.remove('hidden');
    };

    const renderPatientCards = () => {
        if (!patientRecordsContainer) return;
        patientRecordsContainer.innerHTML = '';
        let patientData = JSON.parse(localStorage.getItem('maya-patients')) || [];
        
        if (patientData.length === 0) {
            patientRecordsContainer.innerHTML = `<p data-lang="no_records">${translations[currentLanguage].no_records}</p>`;
            return;
        }

        patientData.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

        patientData.forEach(record => {
            const langData = currentLanguage === 'hi' ? mockData.hi : mockData.en;
            const diagnosisForDisplay = langData.find(d => d.namaste === record.diagnosis.namaste) || {};
            const diseaseName = currentLanguage === 'hi' ? diagnosisForDisplay.hindiTerm : `${record.diagnosis.ayushTerm} (${record.diagnosis.englishTerm})`;

            const card = document.createElement('div');
            card.classList.add('record-card');
            
            const date = new Date(record.timestamp);
            const formattedDate = date.toLocaleDateString(currentLanguage === 'hi' ? 'hi-IN' : 'en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

            card.innerHTML = `
                <div class="card-header">
                    <div class="patient-info">
                        <h3>${record.name}</h3>
                        <p>ID: ${record.id} • ${record.age} years • ${translations[currentLanguage][record.sex.toLowerCase()] || record.sex}</p>
                    </div>
                    <div class="card-date">${formattedDate}</div>
                </div>
                <div class="card-body">
                    <p><strong>${translations[currentLanguage].diagnosis}:</strong></p>
                    <p>${diseaseName}</p>
                    <p><strong>${translations[currentLanguage].namaste_code}:</strong></p>
                    <p>${record.diagnosis.namaste}</p>
                    <p><strong>${translations[currentLanguage].icd_code}:</strong></p>
                    <p>${record.diagnosis.icd}</p>
                </div>
            `;
            card.addEventListener('click', () => showPatientDetails(record));
            patientRecordsContainer.appendChild(card);
        });
    };

    const showPatientDetails = (recordToShow) => {
        const langData = currentLanguage === 'hi' ? mockData.hi : mockData.en;
        const langDiagnosis = langData.find(d => d.namaste === recordToShow.diagnosis.namaste) || recordToShow.diagnosis;
        const diseaseName = currentLanguage === 'hi' ? langDiagnosis.hindiTerm : `${recordToShow.diagnosis.ayushTerm} (${recordToShow.diagnosis.englishTerm})`;
        const contentEl = document.getElementById('patientDetailsContent');
        const date = new Date(recordToShow.timestamp);

        contentEl.innerHTML = `
            <p><strong>${translations[currentLanguage].patient_id}:</strong> ${recordToShow.id}</p>
            <p><strong>${translations[currentLanguage].patient_name}:</strong> ${recordToShow.name}</p>
            <p><strong>${translations[currentLanguage].patient_age}:</strong> ${recordToShow.age}</p>
            <p><strong>${translations[currentLanguage].patient_sex}:</strong> ${translations[currentLanguage][recordToShow.sex.toLowerCase()] || recordToShow.sex}</p>
            <p><strong>Date:</strong> ${date.toLocaleString(currentLanguage === 'hi' ? 'hi-IN' : 'en-US')}</p>
            <p><strong>Address:</strong> ${recordToShow.address}</p>
            <hr>
            <h4>${translations[currentLanguage].diagnosis}</h4>
            <p><strong>${translations[currentLanguage].disease}:</strong> ${diseaseName}</p>
            <p><strong>${translations[currentLanguage].symptoms}:</strong> ${langDiagnosis.symptoms}</p>
            <p><strong>${translations[currentLanguage].namaste_code}:</strong> ${recordToShow.diagnosis.namaste}</p>
            <p><strong>${translations[currentLanguage].icd_code}:</strong> ${recordToShow.diagnosis.icd}</p>
            <hr>
            <h4>Consultation Notes</h4>
            <p><strong>${translations[currentLanguage].patient_history}:</strong> ${recordToShow.history}</p>
            <p><strong>${translations[currentLanguage].prescribed_treatment}:</strong> ${recordToShow.prescribedTreatment}</p>
        `;
        
        const deleteBtn = document.getElementById('deleteRecordBtn');
        const newDeleteBtn = deleteBtn.cloneNode(true);
        newDeleteBtn.setAttribute('data-lang', 'delete_record');
        newDeleteBtn.textContent = translations[currentLanguage].delete_record;
        deleteBtn.parentNode.replaceChild(newDeleteBtn, deleteBtn);

        newDeleteBtn.addEventListener('click', () => deleteRecord(recordToShow.id));
        
        patientDetailsPopup.classList.add('active');
    };

    const deleteRecord = (patientId) => {
        const confirmMsg = currentLanguage === 'hi' ? 'क्या आप वाकई इस रोगी रिकॉर्ड को हटाना चाहते हैं? यह क्रिया पूर्ववत नहीं की जा सकती।' : 'Are you sure you want to delete this patient record? This action cannot be undone.';
        if (confirm(confirmMsg)) {
            let patientData = JSON.parse(localStorage.getItem('maya-patients')) || [];
            patientData = patientData.filter(p => p.id !== patientId);
            localStorage.setItem('maya-patients', JSON.stringify(patientData));
            patientDetailsPopup.classList.remove('active');
            renderPatientCards();
        }
    };

    const selectDiagnosis = (item) => {
        selectedDiagnosisData = mockData.en.find(d => d.namaste === item.namaste);
        autocompleteSuggestions.innerHTML = '';
        const diseaseName = currentLanguage === 'hi' ? item.hindiTerm : `${item.ayushTerm} (${item.englishTerm})`;
        diagnosisSearch.value = diseaseName;
        
        selectedDiagnosisEl.innerHTML = `<div class="patient-card"><h3>${translations[currentLanguage].disease}: ${diseaseName}</h3><p><strong>${translations[currentLanguage].symptoms}:</strong> ${item.symptoms}</p><p><strong>${translations[currentLanguage].namaste_code}:</strong> ${item.namaste}</p><p><strong>${translations[currentLanguage].icd_code}:</strong> ${item.icd}</p><p><strong>${translations[currentLanguage].ayush_med}:</strong> ${item.ayushMed}</p><p><strong>${translations[currentLanguage].allopathic_med}:</strong> ${item.allopathicMed}</p></div>`;
    };
    
    // --- 5. ATTACH EVENT LISTENERS ---
    addPatientBtn.addEventListener('click', () => {
        initialPatientForm.reset();
        initialPopup.classList.add('active');
    });
    cancelInitialBtn.addEventListener('click', () => initialPopup.classList.remove('active'));
    closeDetailsBtn.addEventListener('click', () => patientDetailsPopup.classList.remove('active'));

    initialPatientForm.addEventListener('submit', (e) => {
        e.preventDefault();
        currentPatientInfo = { id: document.getElementById('patientId').value, name: document.getElementById('patientName').value, age: document.getElementById('patientAge').value, sex: document.getElementById('patientSex').value };
        initialPopup.classList.remove('active');
        showView('fullPatientFormView');
        document.getElementById('formPatientId').textContent = currentPatientInfo.id;
        document.getElementById('formPatientName').textContent = currentPatientInfo.name;
        document.getElementById('formPatientAge').textContent = currentPatientInfo.age;
        document.getElementById('formPatientSex').textContent = currentPatientInfo.sex;
    });

    diagnosisSearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        autocompleteSuggestions.innerHTML = '';
        if (query.length < 1) return;

        const data = currentLanguage === 'hi' ? mockData.hi : mockData.en;
        const results = data.filter(item => {
            const diseaseName = currentLanguage === 'hi' ? item.hindiTerm : `${item.ayushTerm} (${item.englishTerm})`;
            return diseaseName.toLowerCase().includes(query) || item.symptoms.toLowerCase().includes(query);
        });
        results.sort((a, b) => b.confidence - a.confidence);

        results.forEach(item => {
            const card = document.createElement('div');
            card.classList.add('suggestion-card');
            const diseaseName = currentLanguage === 'hi' ? item.hindiTerm : `${item.ayushTerm} (${item.englishTerm})`;
            
            card.innerHTML = `
                <div class="confidence-score">${Math.round(item.confidence * 100)}%</div>
                <p><strong>${translations[currentLanguage].disease}:</strong> ${diseaseName}</p>
                <p><strong>${translations[currentLanguage].symptoms}:</strong> ${item.symptoms}</p>
                <p><strong>${translations[currentLanguage].namaste_code}:</strong> ${item.namaste}</p>
                <p><strong>${translations[currentLanguage].icd_code}:</strong> ${item.icd}</p>
                <p><strong>${translations[currentLanguage].ayush_med}:</strong> ${item.ayushMed}</p>
                <p><strong>${translations[currentLanguage].allopathic_med}:</strong> ${item.allopathicMed}</p>
            `;
            card.addEventListener('click', () => selectDiagnosis(item));
            autocompleteSuggestions.appendChild(card);
        });
    });

    fullPatientForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let patientData = JSON.parse(localStorage.getItem('maya-patients')) || [];
        const newRecord = { ...currentPatientInfo, address: document.getElementById('patientAddress').value, history: document.getElementById('patientHistory').value, diagnosis: selectedDiagnosisData, prescribedTreatment: document.getElementById('prescribedTreatment').value, timestamp: new Date().toISOString() };
        patientData.push(newRecord);
        localStorage.setItem('maya-patients', JSON.stringify(patientData));
        successPopup.classList.add('active');
    });

    successOkBtn.addEventListener('click', () => {
        successPopup.classList.remove('active');
        fullPatientForm.reset();
        selectedDiagnosisEl.innerHTML = '';
        showView('dashboardView');
        renderPatientCards();
    });

    languageSwitcher.addEventListener('change', (e) => {
        // FIX: This now correctly updates the language AND re-renders the cards
        setLanguage(e.target.value);
        renderPatientCards();
    });
    
    // --- 6. INITIALIZE THE DASHBOARD ---
    const initDashboard = () => {
        const initializeMockPatients = () => {
            if (!localStorage.getItem('maya-patients')) {
                const mockPatients = [
                    { id: 'P001', name: 'Rohan Kumar', age: 45, sex: 'Male', address: 'Patna, Bihar', history: 'No significant history.', diagnosis: mockData.en[1], prescribedTreatment: 'Prescribed Simhanada Guggulu. Follow-up in 2 weeks.', timestamp: new Date('2025-09-27T10:30:00Z').toISOString() },
                    { id: 'P002', name: 'Priya Singh', age: 32, sex: 'Female', address: 'Mumbai, Maharashtra', history: 'Patient has a history of seasonal allergies.', diagnosis: mockData.en[3], prescribedTreatment: 'Sitopaladi Churna twice a day. Advised steam inhalation.', timestamp: new Date('2025-09-27T11:15:00Z').toISOString() },
                    { id: 'P003', name: 'Amit Patel', age: 68, sex: 'Male', address: 'Ahmedabad, Gujarat', history: 'Patient has high blood pressure, controlled with medication.', diagnosis: mockData.en[2], prescribedTreatment: 'Advised dietary changes and regular exercise. Prescribed Chandraprabha Vati.', timestamp: new Date('2025-09-26T15:00:00Z').toISOString() }
                ];
                localStorage.setItem('maya-patients', JSON.stringify(mockPatients));
            }
        };
        
        initializeMockPatients();
        setLanguage(currentLanguage);
        renderPatientCards();
    };

    initDashboard();
});