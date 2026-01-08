const student_details = () => {
  console.log("stdinfo");
  setTimeout(() => {
    let rollnos = [1, 2, 3, 4];
    console.log(rollnos);
    setTimeout(
      (rollno) => {
        let data = {
          sName: "vasavi",
          qualification: "B.tech",
        };
        console.log(`student Name is ${data.sName} qualification is ${data.qualification}
        rollno is ${rollno}`);
      },
      2000,
      rollnos[1]
    );
  }, 2000);
};
student_details();
//if we implemented with multiple callback there may be a callback hell problem
