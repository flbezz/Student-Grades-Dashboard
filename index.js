import {students} from "./student-data/student-main.js"
import {defaultstudent} from "./student-data/defaultfile.js"
function getStudentHtml(studentsArr=[defaultstudent]){
 return studentsArr.map((student)=>{
    const{studentName,subject,scores,photo}=student
    const total=scores.reduce((total,score)=>total+score,0)
    const average= total/scores.length
 return `
 <div class="card">
<img src="photo/${photo}" >
<p class="name">${studentName}</p>
<p>${subject}</p>
<p class="total">${average}</p>
</div>
 `
 }).join(``)
}
document.getElementById("display").innerHTML=getStudentHtml(students)