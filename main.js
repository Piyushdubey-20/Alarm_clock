const time = document.getElementById("am_pm_clock");
const alarm_timer_set_for_hour = document.querySelector("#HOURS select");
const alarm_timer_set_for_min = document.querySelector("#MIN select");
const alarm_timer_set_for_ampm = document.querySelector("#AMPM select");
const alarmring = document.getElementById("alarm_ring");

function timerightnow() {
    const now = new Date();
    const hour = now.getHours().toString().padStart(2, 0);
    const min = now.getMinutes().toString().padStart(2, 0);
    const Sec = now.getSeconds().toString().padStart(2, 0);
    const timestring = `${hour}:${min}:${Sec}`;
    time.innerHTML = timestring;
}

timerightnow();
setInterval(timerightnow, 1000);

const Alarmtimeset = () => {

    localStorage.clear();

    const hourset = alarm_timer_set_for_hour.value;
    localStorage.setItem("Hours", `${hourset}`);

    const minset = alarm_timer_set_for_min.value;
    localStorage.setItem("Min", `${minset}`);

    const ampmset = alarm_timer_set_for_ampm.value;
    localStorage.setItem("Ampm", `${ampmset}`);

    const button = document.getElementById("button");
    button.style.display = "none";

    const button2 = document.getElementById("button2");
    button2.style.display = "block";

}

const Alarmtrigger = () => {

    const now = new Date();
    const hour = now.getHours().toString().padStart(2, 0);
    const min = now.getMinutes().toString().padStart(2, 0);
    let savedhour = localStorage.getItem("Hours");
    const savedmin = localStorage.getItem("Min");
    const ampmset = localStorage.getItem("Ampm");

    if (ampmset === "AM") {

        if (savedhour === "12") {
            savedhour = parseInt(savedhour);
            let time_in_night2 = savedhour - 12;
            time_in_night2 = time_in_night2.toString().padStart(2, 0);
            if (hour === time_in_night2 && min === savedmin) {
                Alarmring();
                console.log("Working");
            }
        }

        if (hour === savedhour && min === savedmin) {
            Alarmring();
            console.log("Working");
        }
    }

    else if (ampmset === "PM") {

        if (savedhour === "12") {
            if (hour === savedhour && min === savedmin) {
                Alarmring();
                console.log("Working");
            }
        }

        savedhour = parseInt(savedhour);
        let time_in_night = savedhour + 12;
        time_in_night = time_in_night.toString().padStart(2, 0);

        if (hour === time_in_night && min === savedmin) {
            Alarmring();
            console.log("Working");
        }
    }
}

const Alarmring = () => {
    alarmring.play();
}

Alarmtrigger();
setInterval(Alarmtrigger, 1000);

const StopAlarm = () => {

    localStorage.clear();

    const button = document.getElementById("button");
    button.style.display = "block";

    const button2 = document.getElementById("button2");
    button2.style.display = "none";

    alarmring.pause();

}