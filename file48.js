// const students=[
//     {id:1,name:"Vansh",s1:true,s2:true,s3:false},
//     {id:2,name:"Vaishnav",s1:true,s2:true,s3:true},
//     {id:1,name:"Nikhil",s1:false,s2:true,s3:true},
// ];

// // Student Info
// function studentInfo(id) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const found = students.find(st => st.id === id);
//       if (found) resolve(found);
//       else reject("Student not found");
//     }, 1000);
//   });
// }

// // Session 1
// function s1(id) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const found = students.find(st => st.id === id);
//       if (found) resolve(found.s1);
//       else reject("S1 data not found");
//     }, 1000);
//   });
// }

// // Session 2
// function s2(id) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const found = students.find(st => st.id === id);
//       if (found) resolve(found.s2);
//       else reject("S2 data not found");
//     }, 1000);
//   });
// }

// // Session 3
// function s3(id) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const found = students.find(st => st.id === id);
//       if (found) resolve(found.s3);
//       else reject("S3 data not found");
//     }, 1000);
//   });
// }

// async function main() {
//   try {
//     const id = 2;

//     const [student, session1, session2, session3] =
//       await Promise.all([
//         studentInfo(id),
//         s1(id),
//         s2(id),
//         s3(id),
//       ]);

//     console.log("Student:", student.name);

//     if (session1 && session2 && session3) {
//       console.log("Present");
//     } else {
//       console.log("Absent");
//     }

//   } catch (err) {
//     console.log(err);
//   }
// }

// main();

const students = [
  { id: 1, name: "Vansh", s1: true, s2: true, s3: false },
  { id: 2, name: "Vaishnav", s1: true, s2: true, s3: true },
  { id: 3, name: "Nikhil", s1: false, s2: true, s3: true },
];

function getStudentInfo(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const found = students.find((student) => student.id === id);
      if (found) resolve("Student Info");
      else reject("Student does not Exist");
    }, 2000);
  });
}
function getAttendanceInfoS1(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
        const found = students.find((student) => student.id === id && student.s1 === true);
      if (found) resolve();
      else reject("Student is Absent");
    }, 1000);
  });
}
function getAttendanceInfoS2(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
        const found = students.find((student) => student.id === id && student.s2 === true);
      if (found) resolve();
      else reject("Student is Absent");
    }, 1000);
  });
}
function getAttendanceInfoS3(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
        const found = students.find((student) => student.id === id && student.s3 === true);
      if (found) resolve();
      else reject("Student is Absent");
    }, 1000);
  });
}
async function main() {
  try {
    const studentId = 1;
    const result = await Promise.all([
      getStudentInfo(studentId),
      getAttendanceInfoS1(studentId),
      getAttendanceInfoS2(studentId),
      getAttendanceInfoS3(studentId),
    ]);
    console.log("Student is present");
  } catch (err) {
    console.log(err);
  }
}
main();


//if id is 1 > Vansh is absent















































// if id is 1 > then print absent