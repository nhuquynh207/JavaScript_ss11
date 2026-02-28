const listStudent = [
{ID: 1 , Name: "Nguyen Van An " , Age: 20  , GPA: 8.5  , Status: "active"},
{ID: 2 , Name: "Tran Thi Bich " , Age: 17  , GPA: 7.2  , Status: "active"},
{ID: 3 , Name: "Le Hoang Cuong" ,  Age: 22 ,  GPA: 9.1 ,  Status:"inactive"},
{ID: 4 , Name: "Pham Thi Dung " , Age: 19  , GPA: 6.8  , Status: "active"}
];

//Chức năng 1
const createStudent = (list)=>{
    let newStudent={};
    newStudent.Name= prompt("Enter student name:");
    newStudent.Age=+prompt("Enter age:");
    newStudent.GPA=+prompt("Enter GPA (0.0-10.0)");
    newStudent.Status = prompt("Enter status (active/ inactive)");
    let id;
    if (list.length === 0) {
        id=1;
    }else{
        id=list[list.length-1].ID +1;
    }
    newStudent.ID=id;

    let status = newStudent.Status.toLowerCase().trim();
        if (status.length === 0 || (status !== "active" && status !== "inactive")) {
            alert('Status must be "active" or "inactive"!');
            return;
        }
        newStudent.Status = status;

    if (newStudent.Name.trim().length===0) {
        alert("Name cannot be empty!");
        return;
    };

    if (isNaN(newStudent.Age) || newStudent.Age <= 0) {
        alert("Invalid AGE!");
        return;
    }

    if (isNaN(newStudent.GPA)|| newStudent.GPA < 0 || newStudent.GPA > 10) {
        alert("Invalid GPA!");
        return;
    }

    list.push(newStudent);

    alert(`
    Student created successfully!
    ID: ${newStudent.ID} | Name: ${newStudent.Name} | Age: ${newStudent.Age} | GPA: ${newStudent.GPA} | Status: ${newStudent.Status}    
        `);
    
}

//case2
const displayListStudent=(list) =>{

console.log(`
===== ALL STUDENTS =====
-------------------------------------------
`);
list.forEach(st => {
    console.log(`ID: ${st.ID} | Name: ${st.Name} | Age: ${st.Age} | GPA: ${st.GPA} | Status: ${st.Status}`);
});
console.log(`
-------------------------------------------
Total: ${list.length} student(s)
`);
}

const filterScholarship = (list) =>{
    let valid=list.filter(ol => {
        return ol.GPA>8.0;
    });
    console.log(`
===== SCHOLARSHIP CANDIDATES (GP > 8.0) =====
----------------------------------------------------    
        `);
    valid.forEach(st=>{
        console.log(`ID: ${st.ID} | Name: ${st.Name} | Age: ${st.Age} | GPA: ${st.GPA} | Status: ${st.Status}`);
    });
    console.log(`
-----------------------------------------------------
Total: ${valid.length} student(s)  
        `)
};

const updateProfile =(list) =>{
    let idStudent=+prompt("Nhập ID sinh viên cần tìm:");
    let findID=list.find(ol => {
        return ol.ID==idStudent;
    });

    if (findID ==undefined) {
        alert("Không tìm thấy id sinh viên");
        return;
    }else{
        alert("Đã tìm thấy ID sinh viên!");
        findID.Name=prompt("Nhập tên mới:");
        findID.GPA=+prompt("Nhập GPA mới:");
        alert("Cập nhật thành công!");
    }

};

const deleteRecord = (list)=>{
    let idStudent=+prompt("Nhập ID sinh viên cần tìm:");
    let findID=list.findIndex(ol => {
        return ol.ID==idStudent;
    });
    if (findID ===-1) {
        alert("Không tìm thấy id sinh viên");
        return;
    }else{
        alert("Đã tìm thấy ID sinh viên!Xóa thông tin sinh viên thành công");
        list.splice(findID,1);
    };

};

const complianceVerify = (list)=>{
    let checkAge=list.some(ol=>ol.Age<18);
    let checkStatus=list.every(ol =>ol.Status==="active");
    let inforAge=list.find(ol=>ol.Age<18);
    let inforStatus=list.find(ol => ol.Status=="inactive");
    alert(`
Có ít nhất 1 sinh viên dưới 18 tuổi:${checkAge}
    Sinh viên tìm thấy:
    -> ${inforAge ? inforAge.Name + " (Tuổi: " + inforAge.Age + ")" : "Không có"}

Tất cả sinh viên đều trong trạng thái hoạt động:${checkStatus}
    Sinh viên không hoạt động:
    ->${inforStatus ? inforStatus.Name + " (Trạng thái: " + inforStatus.Status + ")" : "Không có"};
`);
};

const academicStats = (listStudent)=>{
    let totalGpa=listStudent.reduce((result,gpa)=>{
        return result+= gpa.GPA;
    },0);
    let avarage=(totalGpa/listStudent.length).toFixed(2);
    alert(`Giá trị trung bình của toàn bộ danh sách: ${avarage}`);
};

const dataNormalization=(listStudent)=>{
    let newArray=listStudent.map(ol=>{
        return {ID:ol.ID,Name: ol.Name.toUpperCase(),Age:ol.Age,GPA:ol.GPA,Status:ol.Status};
    });
    displayListStudent(newArray);
}




let choice;
do {
    choice= +prompt(`
===== STUDENT MANAGEMENT SYSTEM =====

1. Create Student
2. Read All Students
3. Filter Scholarship Candidates (GPA > 8.0)
4. Update Student Profile
5. Delete Record
6. Compliance Verification
7. Academic Statistics
8. Data Normalization
0. Exit
======================================
Enter your choice:  
        `)

    switch (choice) {
        case 1:
            createStudent(listStudent);
            break;
        case 2:
            displayListStudent(listStudent);
            break;
        case 3:
            filterScholarship(listStudent);
            break;
        case 4:
            updateProfile(listStudent);
            break;
        case 5:
            deleteRecord(listStudent);
            break;
        case 6:
            complianceVerify(listStudent);
            break;
        case 7:
            academicStats(listStudent);
            break;
        case 8:
            dataNormalization(listStudent);
            break;
        case 0:
            alert("Thoát chương trình!")
            break;
    
        default:
            alert("Lựa chọn không hợp lệ");
            break;
    }
} while (choice!==0);