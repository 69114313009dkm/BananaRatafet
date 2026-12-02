/* RTAF-ET – ค่าตั้งค่าที่ใช้ร่วมกันทั้ง 2 หน้า (index.html = หน้าข้อสอบ, admin.html = หลังบ้าน)
   ใส่ URL ของ Google Apps Script Web app ที่ลงท้ายด้วย /exec
   - หน้าข้อสอบ: ส่งคะแนนแต่ละ Part เข้า Google Sheet (เว้นว่าง = ไม่ส่งข้อมูลออกนอกเครื่อง)
   - หน้า Admin: ใช้เชื่อมต่อฐานข้อมูล (เว้นว่างได้ แล้วกรอกผ่านปุ่ม ⚙ ตั้งค่า ในหน้า Admin แทน) */
window.RTAF_GAS_URL = "https://script.google.com/macros/s/AKfycbyVLwwK3CPcWiOlAesYaZclJqVmBiA8LGr1XvgZW-p3Rq-mMc2uOIscIJ7H_V_70VzA/exec";
