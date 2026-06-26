import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyB5PqELUJ-k41TUoJQsB-o8OFgPWB4qc24",
    authDomain: "forms-top.firebaseapp.com",
    projectId: "forms-top",
    storageBucket: "forms-top.firebasestorage.app",
    messagingSenderId: "891792332366",
    appId: "1:891792332366:web:9a252918fb4954bac7951f",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

document.getElementById('registrationForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const submitBtn = document.querySelector('.submit-btn');
    submitBtn.innerHTML = "جاري الإرسال...";
    submitBtn.disabled = true;

    const studentName = document.getElementById('studentName').value;
    const parentPhone = document.getElementById('parentPhone').value;
    const bDay = document.getElementById('birthDay').value;
const bMonth = document.getElementById('birthMonth').value;
const bYear = document.getElementById('birthYear').value;
const birthDate = bDay + "/" + bMonth + "/" + bYear;
    const childAge = document.getElementById('childAge').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const language = document.querySelector('input[name="language"]:checked').value;
    const coachName = document.getElementById('coachName').value;
    const tshirtSize = document.getElementById('tshirtSize').value;
    const courseLevel = document.querySelector('input[name="courseLevel"]:checked').value;
    const subscriptionFee = document.querySelector('input[name="subscriptionFee"]:checked').value;
    const paymentStatus = document.querySelector('input[name="paymentStatus"]:checked').value;
    
    if (parentPhone.length !== 11) {
    alert("عذراً، يجب أن يتكون رقم هاتف ولي الأمر من 11 رقماً بالضبط.");
    submitBtn.innerHTML = "إرسال البيانات وتأكيد التسجيل";
    submitBtn.disabled = false;
    return;
}
    
    try {
        await addDoc(collection(db, "students_registrations"), {
            studentName: studentName,
            parentPhone: parentPhone,
            birthDate: birthDate,
            childAge: childAge,
            gender: gender,
            language: language,
            coachName: coachName,
            tshirtSize: tshirtSize,
            courseLevel: courseLevel,
            subscriptionFee: subscriptionFee,
            paymentStatus: paymentStatus,
            registrationDate: new Date().toISOString()
        });

        const container = document.querySelector('.form-container');
        container.innerHTML = `
            <div class="form-header">
                <h1>تم إرسال البيانات بنجاح</h1>
                <h2>تم الحفظ في قاعدة البيانات</h2>
            </div>
            <div style="padding: 35px; text-align: center;">
                <p style="font-size: 18px; color: #1e293b; margin-bottom: 20px;">شكراً لتسجيل بيانات العبقري: <strong>${studentName}</strong></p>
                <button onclick="window.location.reload()" style="width: 100%; padding: 14px; background: #0d253f; color: white; border: none; border-radius: 12px; font-family: 'Cairo', sans-serif; font-weight: 700; cursor: pointer;">تسجيل عبقري آخر</button>
            </div>
        `;
    } catch (error) {
        alert("حدث خطأ أثناء الإرسال، تأكد من اتصالك بالإنترنت وتحديث الصفحة.");
        submitBtn.innerHTML = "إرسال البيانات وتأكيد التسجيل";
        submitBtn.disabled = false;
    }
});
