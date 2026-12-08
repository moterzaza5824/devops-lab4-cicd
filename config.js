// แก้ไขรหัสนิสิต (ขึ้นต้นด้วย 67 หรือ 68) และชื่อ-นามสกุลของตนเอง
const STUDENT_CONFIG = {
  studentId: "68025483",
  studentName: "WuttipatJantakool",
  backendApiUrl: "https://devops-teacher-api.onrender.com"
};
// hello world

if (typeof module !== "undefined") {
  module.exports = { STUDENT_CONFIG };
}
