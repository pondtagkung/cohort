document.addEventListener('DOMContentLoaded', () => {
    const calculateBtn = document.getElementById('calculateBtn');
    const entryYearInput = document.getElementById('entryYear');
    const gradeLevelSelect = document.getElementById('gradeLevel');
    const resultCard = document.getElementById('resultCard');
    const cohortResult = document.getElementById('cohortResult');
    const calculationDetails = document.getElementById('calculationDetails');

    calculateBtn.addEventListener('click', () => {
        const entryYear = parseInt(entryYearInput.value, 10);
        const studiedYears = parseInt(gradeLevelSelect.value, 10);

        if (isNaN(entryYear) || entryYear < 2400 || entryYear > 2600) {
            alert('กรุณากรอกปีการศึกษาเป็น พ.ศ. ให้ถูกต้อง (เช่น 2535, 2515)');
            entryYearInput.focus();
            return;
        }

        let offset = 5;
        let systemName = 'ระบบปกติ (+5)';

        // เช็คว่าเป็นระบบ ม.ศ. หรือไม่ (ปี 2503 - 2526)
        if (entryYear >= 2503 && entryYear <= 2526) {
            offset = 4;
            systemName = 'ระบบ ม.ศ. (+4)';
        }

        // คำนวณรุ่นตามสูตร: รุ่น = ((ปีการศึกษาที่เข้า + offset) - ชั้นที่เรียนมาแล้ว) - 2447
        const cohort = ((entryYear + offset) - studiedYears) - 2447;

        // อัปเดต UI
        cohortResult.textContent = cohort;
        calculationDetails.textContent = `คำนวณจาก: ((${entryYear} + ${offset}) - ${studiedYears}) - 2447 [${systemName}]`;

        // แสดงผลลัพธ์พร้อม Animation
        if (resultCard.classList.contains('hidden')) {
            resultCard.classList.remove('hidden');
            resultCard.style.display = 'block';
            
            // Trigger reflow เพื่อให้ transition ทำงาน
            void resultCard.offsetWidth;
            
            resultCard.style.opacity = '1';
            resultCard.style.transform = 'scaleY(1)';
        } else {
            // กรณีแสดงอยู่แล้ว ให้ทำ animation เด้งเบาๆ เพื่อให้รู้ว่าคำนวณใหม่
            resultCard.style.transform = 'scale(1.05)';
            setTimeout(() => {
                resultCard.style.transform = 'scale(1)';
            }, 200);
        }
    });

    // ให้กด Enter ในช่อง input เพื่อคำนวณได้ด้วย
    entryYearInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            calculateBtn.click();
        }
    });
});
