const System = {
    start_times: [],
    pause_times: [],
    limit_time: 0,
    isLimit: false,
    laps: [{start_times: [], pause_times: []}],
    selected: 0
};

setInterval(() => {
    if (System.start_times.length > System.pause_times.length) {
        timerShow();
    }
}, 1);

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('timer-start').addEventListener('click', () => {
        System.start_times.push(new Date());
        System.laps[System.selected].start_times.push(new Date());
        document.getElementById('timer-start').style.display = 'none';
        document.getElementById('timer-pause').style.display = 'block';
    });
    document.getElementById('timer-pause').addEventListener('click', () => {
        System.pause_times.push(new Date());
        System.laps[System.selected].pause_times.push(new Date());
        document.getElementById('timer-pause').style.display = 'none';
        document.getElementById('timer-start').style.display = 'block';
    });
    document.getElementById('timer-reset').addEventListener('click', () => {
        System.start_times = [];
        System.pause_times = [];
        System.isLimited = false;
        setLaps(System.laps.length);
        document.getElementById('timer-main').innerText = '00:00.00';
        document.getElementById('timer-main').className = '';
    });
    document.getElementById('set-count').addEventListener('click', () => {
        let count = Number(prompt('何問ありますか？', System.laps.length));
        if (count) {
            setLaps(count);
        }
    });
    document.getElementById('set-limit').addEventListener('click', () => {
        let count = prompt('制限時間は何分ですか？', System.limit_time / 1000 / 60);
        if (count || count === '0') {
            count = Number(count);
            System.limit_time = count * 60 * 1000;
            document.getElementById('timer-limit').innerText = time2str(System.limit_time);
        }
    });
    setLaps(1);
});

function num2str(num) {
    let str = `${num}`;
    if (num < 10) {
        str = `0${str}`;
    }
    return str;
}

function timerShow() {
        document.getElementById('timer-main').innerText = time2str(calcTime(System.pause_times, System.start_times));
        let lap = System.laps[System.selected];
        if (!System.isLimited && calcTime(System.pause_times, System.start_times) > System.limit_time) {
            System.laps[System.selected].pause_times.push(new Date());
            System.laps[System.selected].start_times.push(new Date());
            System.isLimited = true;
            document.getElementById('timer-main').className = 'limit';
        }
        if (document.getElementById(`lap-${System.selected}-${lap.start_times.length}`)) {
            document.getElementById(`lap-${System.selected}-${lap.start_times.length}`).innerText = time2str(calcTime(lap.pause_times, lap.start_times));
        } else {
            let element = document.createElement('div');
            element.id = `lap-${System.selected}-${lap.start_times.length}`;
            element.className = System.isLimited ? 'timer-lap limit' : 'timer-lap';
            element.innerText = time2str(calcTime(lap.pause_times, lap.start_times));
            document.getElementById(`lap-${System.selected}-list`).append(element);
        }
}

function calcTime(pause, start) {
    let distance = new Date() - start[pause.length];
    for (let i = 0; i < pause.length; i++) {
        distance += pause[i] - start[i];
    }
    return distance;
}
function time2str(time) {
    time = new Date(0, 0, 0, 0, 0, 0, time);
    if (time.getHours() > 0) {
        return `${num2str(time.getHours())}:${num2str(time.getMinutes())}:${num2str(time.getSeconds())}`;
    }
    return `${num2str(time.getMinutes())}:${num2str(time.getSeconds())}.${num2str(Math.floor(time.getMilliseconds() / 10))}`;
}

function setLaps(count) {
            System.laps = [];
            let items = [];
            for (let i = 0; i < count; i++) {
                System.laps.push({start_times: [], pause_times: []});
                let timer = document.createElement('div');
                timer.className = 'timer';
                let input = document.createElement('input');
                input.className = 'timer-radio';
                input.type = 'radio';
                input.name = 'lap';
                if (System.selected == i) {
                    input.checked = true;
                }
                input.id = 'lap-' + i;
                input.value = i;
                input.addEventListener('change', function(event) {
                    System.laps[System.selected].pause_times.push(new Date());
                    System.selected = Number(this.value);
                    System.laps[System.selected].start_times.push(new Date());
                });
                timer.append(input);
                let label = document.createElement('label');
                label.className = 'timer-lap';
                label.setAttribute('for', 'lap-' + i);
                let title = document.createElement('h2');
                title.innerText = i + 1;
                label.append(title);
                timer.append(label);
                let laps = document.createElement('div');
                laps.id = `lap-${i}-list`;
                laps.className = 'timer-laps';
                timer.append(laps);
                items.push(timer);
            }
            document.getElementById('laps').replaceChildren(...items);
}