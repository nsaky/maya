document.addEventListener('DOMContentLoaded', () => {
    // --- DATA & TRANSLATIONS ---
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
            logo: "MAYA Code Search",
            title: "Ayush-Biomedical Code Explorer",
            subtitle: "Search by Disease, Symptom, NAMASTE/ICD Code, or Medicine to find mappings.",
            disease: "Disease",
            symptoms: "Symptoms",
            namaste_code: "NAMASTE Code",
            icd_code: "ICD Code",
            ayush_med: "Ayush Medicine",
            allopathic_med: "Allopathic Medicine",
            reset_selections: "Reset All Selections",
            confirm_action: "Confirm Action",
            confirm: "Confirm",
            cancel: "Cancel",
            confirm_reset: "Are you sure you want to clear all selected items?",
            confirm_delete: "Are you sure you want to remove this item?"
        },
        hi: {
            logo: "माया कोड खोज",
            title: "आयुष-बायोमेडिकल कोड एक्सप्लोरर",
            subtitle: "मैपिंग खोजने के लिए रोग, लक्षण, नमस्ते/आईसीडी कोड, या दवा से खोजें।",
            disease: "रोग",
            symptoms: "लक्षण",
            namaste_code: "नमस्ते कोड",
            icd_code: "आईसीडी कोड",
            ayush_med: "आयुष औषधि",
            allopathic_med: "एलोपैथिक औषधि",
            reset_selections: "सभी चयन रीसेट करें",
            confirm_action: "कार्रवाई की पुष्टि करें",
            confirm: "पुष्टि करें",
            cancel: "रद्द करें",
            confirm_reset: "क्या आप वाकई सभी चयनित आइटम साफ़ करना चाहते हैं?",
            confirm_delete: "क्या आप वाकई इस आइटम को हटाना चाहते हैं?"
        }
    };

    // --- STATE MANAGEMENT ---
    let currentLanguage = localStorage.getItem('maya-search-lang') || 'en';
    let selectedResults = [];

    // --- DOM ELEMENTS ---
    const languageSwitcher = document.getElementById('languageSwitcher');
    const mainSearch = document.getElementById('mainSearch');
    const autocompleteSuggestions = document.getElementById('autocompleteSuggestions');
    const selectedResultsContainer = document.getElementById('selectedResultsContainer');
    const resetBtn = document.getElementById('resetBtn');
    const confirmPopup = document.getElementById('confirmPopup');
    const confirmMessage = document.getElementById('confirmMessage');
    const confirmBtn = document.getElementById('confirmBtn');
    const cancelBtn = document.getElementById('cancelBtn');

    // --- UTILITY FUNCTIONS ---
    const setLanguage = (lang) => {
        currentLanguage = lang;
        localStorage.setItem('maya-search-lang', lang);
        document.querySelectorAll('[data-lang]').forEach(el => {
            const key = el.getAttribute('data-lang');
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });
        if (languageSwitcher) languageSwitcher.value = lang;
        renderSelectedResults();
    };

    const showConfirmation = (messageKey, onConfirm) => {
        confirmMessage.textContent = translations[currentLanguage][messageKey];
        confirmPopup.classList.add('active');

        const confirmHandler = () => {
            onConfirm();
            confirmPopup.classList.remove('active');
            confirmBtn.removeEventListener('click', confirmHandler);
        };

        confirmBtn.addEventListener('click', confirmHandler, { once: true });
        
        cancelBtn.addEventListener('click', () => {
            confirmPopup.classList.remove('active');
            confirmBtn.removeEventListener('click', confirmHandler); // Clean up
        }, { once: true });
    };

    const renderSelectedResults = () => {
        selectedResultsContainer.innerHTML = '';
        selectedResults.forEach(item => {
            const langData = currentLanguage === 'hi' ? mockData.hi.find(d => d.namaste === item.namaste) : mockData.en.find(d => d.namaste === item.namaste);
            const diseaseName = currentLanguage === 'hi' ? langData.hindiTerm : `${langData.ayushTerm} (${langData.englishTerm})`;

            const card = document.createElement('div');
            card.classList.add('result-card');
            card.innerHTML = `
                <button class="close-btn" data-namaste="${item.namaste}">&times;</button>
                <h3>${diseaseName}</h3>
                <p><strong>${translations[currentLanguage].symptoms}:</strong> ${langData.symptoms}</p>
                <p><strong>${translations[currentLanguage].namaste_code}:</strong> ${langData.namaste}</p>
                <p><strong>${translations[currentLanguage].icd_code}:</strong> ${langData.icd}</p>
                <p><strong>${translations[currentLanguage].ayush_med}:</strong> ${langData.ayushMed}</p>
                <p><strong>${translations[currentLanguage].allopathic_med}:</strong> ${langData.allopathicMed}</p>
            `;
            selectedResultsContainer.appendChild(card);
        });
    };

    const selectResult = (item) => {
        const englishRecord = mockData.en.find(d => d.namaste === item.namaste);
        // Prevent duplicates
        if (!selectedResults.some(r => r.namaste === englishRecord.namaste)) {
            selectedResults.unshift(englishRecord);
        }

        mainSearch.value = '';
        autocompleteSuggestions.innerHTML = '';
        autocompleteSuggestions.style.display = 'none';

        renderSelectedResults();
    };
    
    // --- EVENT LISTENERS ---
    languageSwitcher.addEventListener('change', (e) => setLanguage(e.target.value));

    mainSearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        autocompleteSuggestions.innerHTML = '';
        if (query.length < 1) {
            autocompleteSuggestions.style.display = 'none';
            return;
        }

        const data = currentLanguage === 'hi' ? mockData.hi : mockData.en;
        const results = data.filter(item => {
            const diseaseName = currentLanguage === 'hi' ? item.hindiTerm : `${item.ayushTerm} (${item.englishTerm})`;
            return (
                diseaseName.toLowerCase().includes(query) ||
                item.symptoms.toLowerCase().includes(query) ||
                item.namaste.toLowerCase().includes(query) ||
                item.icd.toLowerCase().includes(query) ||
                item.ayushMed.toLowerCase().includes(query) ||
                item.allopathicMed.toLowerCase().includes(query)
            );
        });

        results.sort((a, b) => b.confidence - a.confidence);
        autocompleteSuggestions.style.display = 'block';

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
            card.addEventListener('click', () => selectResult(item));
            autocompleteSuggestions.appendChild(card);
        });
    });
    
    resetBtn.addEventListener('click', () => {
        showConfirmation('confirm_reset', () => {
            selectedResults = [];
            renderSelectedResults();
        });
    });

    // Event delegation for dynamically created close buttons
    selectedResultsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('close-btn')) {
            const namasteCode = e.target.dataset.namaste;
            showConfirmation('confirm_delete', () => {
                selectedResults = selectedResults.filter(item => item.namaste !== namasteCode);
                renderSelectedResults();
            });
        }
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-wrapper')) {
            autocompleteSuggestions.style.display = 'none';
        }
    });

    // --- INITIALIZATION ---
    setLanguage(currentLanguage);
});