document.addEventListener('DOMContentLoaded', () => {
    const calculateBtn = document.getElementById('calculateBtn');
    const entryYearInput = document.getElementById('entryYear');
    const gradeLevelSelect = document.getElementById('gradeLevel');
    const resultCard = document.getElementById('resultCard');
    const cohortResult = document.getElementById('cohortResult');

    calculateBtn.addEventListener('click', () => {
        const gradeValue = gradeLevelSelect.value;
        let studiedYears = 0;
        let isMS = false;

        if (gradeValue.startsWith('ms')) {
            isMS = true;
            studiedYears = parseInt(gradeValue.replace('ms', ''), 10) - 1;
        } else {
            studiedYears = parseInt(gradeValue.replace('m', ''), 10) - 1;
        }

        const entryYear = parseInt(entryYearInput.value, 10);

        if (isNaN(entryYear) || entryYear < 2400 || entryYear > 2600) {
            alert('กรุณากรอกปีการศึกษาเป็น พ.ศ. ให้ถูกต้อง (เช่น 2535, 2515)');
            entryYearInput.focus();
            return;
        }

        let offset = 5;

        // ปี 2475-2478 เรียน 8 ปี (offset +7)
        if (entryYear >= 2475 && entryYear <= 2478) {
            offset = 7;
        }
        // ปี 2503-2526 ระบบ ม.ศ. (ถ้าเข้าเรียน ม.1-6 ให้คง offset 5 ตามปกติ)
        else if (entryYear >= 2503 && entryYear <= 2526) {
            if (isMS) {
                offset = 4;
            } else {
                offset = 5; // เข้าเรียน ม.1 ในช่วง 2503-2526 ไม่ต้องลบ 1 ปี
            }
        }

        // คำนวณรุ่นตามสูตร: รุ่น = ((ปีการศึกษาที่เข้า + offset) - ชั้นที่เรียนมาแล้ว) - 2447
        const cohort = ((entryYear + offset) - studiedYears) - 2447;

        // อัปเดต UI
        cohortResult.textContent = cohort;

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
