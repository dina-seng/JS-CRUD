//Intitude Management System
//Build database using object and array 
//Available to display, insert, update and delete data in database.

//DATABASE 
const course = {
    department_1: [
        {totur: "MengEang", course_name: "Javascript", student_name: ["dina", "nolly", "siekfong"]},
        {totur: "Satya", course_name: "Database Design", student_name: ["vicheka", "sophea", "morokot"]},
        {totur: "Youdy", course_name: "Web Design", student_name: ["phally", "Neath", "Ratanak"]}  
    ],
    department_2: [
        {totur: "VIBOL", course_name: "Javascript", student_name: ["dina", "nolly", "siekfong"]},
        {totur: "DARAROTH", course_name: "Database Design", student_name: ["vicheka", "sophea", "morokot"]},
        {totur: "NEARY", course_name: "Web Design", student_name: ["phally", "Neath", "Ratanak"]}  
    ],
};

//Display Data: 
const  displayData = (dataKey) => { 
    const courses = course[dataKey];
    if(courses && courses.length > 0 ){
        console.log(`===  ${dataKey}  Infomation ===`);
        for( let i = 0 ; i < courses.length; i++ ){
            console.log(`course ${i+1} \n  Totur : ${courses[i].totur} \n  Course Name : ${courses[i].course_name} \n  Student : ${courses[i].student_name.join(', ')} `);
        }
        console.log(`total course : ${courses.length}`);
    }else if( courses && courses.length === 0) {
        console.log(`None Course Infomation.`);
    }else{
        console.log(`Course Not Found !!`);
    }
}

// displayData("department_2");

//Insert Data
const insert = { 
    department_3: [
        {totur: "POLEAK", course_name: "Javascript", student_name: ["dina", "nolly", "siekfong"]},
        {totur: "ROTHMONY", course_name: "Database Design", student_name: ["vicheka", "sophea", "morokot"]},
        {totur: "BOPHA", course_name: "Web Design", student_name: ["phally", "Neath", "Ratanak"]}  
    ],
};
Object.assign(course, insert);
// console.log(course);
// displayData("department_3");

//Update Data 
const updateData = (dataKey, courseIndex, newTotur, newCourse) => {
    const update = course[dataKey];
    if(update && update[courseIndex]){
        console.log(`Updating ${dataKey}, element ${courseIndex}`);
        update[courseIndex].totur = newTotur;
        update[courseIndex].course_name = newCourse;

        console.log(`Updated: `, update[courseIndex]);
    }else{
        console.log(`Course not found`);
    }
}
updateData("department_3", 2, "BOPHAROTH", "APP Development");

const deleteData = (dataKey, courseIndex) => {
    const dept = course[dataKey];
    if(dept && dept[courseIndex]){
        console.log(`Deleting from ${dataKey}, element ${courseIndex}`);
        const removed = dept.splice(courseIndex, 1);
        console.log("Removed : ", removed[0]);
    }else{
        console.log(`Course not found `);
  
    }
}
// displayData("department_3");
deleteData("department_3", 1);
displayData("department_3");

