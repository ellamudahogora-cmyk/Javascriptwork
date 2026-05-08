// script.js

const schedules = {

    monday:[
        {
            subject:"DGV",
            time:"08:00 AM - 10:00 AM",
            duration:"2 Hours"
        },
        {
            subject:"PHY",
            time:"11:00 AM - 01:00 PM",
            duration:"2 Hours"
        },
        {
            subject:"DJF Practical",
            time:"02:00 PM - 04:00 PM",
            duration:"2 Hours"
        }
    ],

    tuesday:[
        {
            subject:"VC",
            time:"08:00 AM - 10:00 AM",
            duration:"2 Hours"
        },
        {
            subject:"CL",
            time:"11:00 AM - 01:00 PM",
            duration:"2 Hours"
        },
        {
            subject:"VC Practical",
            time:"02:00 PM - 04:00 PM",
            duration:"2 Hours"
        }
    ],

    wednesday:[
        {
            subject:"MATH",
            time:"08:00 AM - 10:00 AM",
            duration:"2 Hours"
        },
        {
            subject:"UI/UX",
            time:"11:00 AM - 01:00 PM",
            duration:"2 Hours"
        },
        {
            subject:"DJF Practical",
            time:"02:00 PM - 04:00 PM",
            duration:"2 Hours"
        }
    ],

    thursday:[
        {
            subject:"DGV",
            time:"08:00 AM - 10:00 AM",
            duration:"2 Hours"
        },
        {
            subject:"UI/UX",
            time:"11:00 AM - 01:00 PM",
            duration:"2 Hours"
        },
        {
            subject:"FR",
            time:"02:00 PM - 03:00 PM",
            duration:"1 Hour"
        }
    ],

    friday:[
        {
            subject:"DJF",
            time:"08:00 AM - 10:00 AM",
            duration:"2 Hours"
        },
        {
            subject:"MATH",
            time:"11:00 AM - 01:00 PM",
            duration:"2 Hours"
        }
    ]
};

function showSchedule(day){

    const modal = document.getElementById("scheduleModal");
    const lessonList = document.getElementById("lessonList");
    const dayTitle = document.getElementById("dayTitle");

    lessonList.innerHTML = "";

    dayTitle.innerHTML =
    day.charAt(0).toUpperCase() + day.slice(1) + " Schedule";

    schedules[day].forEach(lesson => {

        lessonList.innerHTML += `
        
        <div class="lesson">
            <h3>${lesson.subject}</h3>
            <p><strong>Time:</strong> ${lesson.time}</p>
            <p><strong>Duration:</strong> ${lesson.duration}</p>
        </div>

        `;
    });

    modal.style.display = "flex";
}

function closeModal(){
    document.getElementById("scheduleModal").style.display = "none";
}

window.onclick = function(e){

    const modal = document.getElementById("scheduleModal");

    if(e.target == modal){
        modal.style.display = "none";
    }

}