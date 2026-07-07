const body = document.body;

const langBtn = document.getElementById("langBtn");
const themeBtn = document.getElementById("themeBtn");

const name = document.getElementById("name");
const job = document.getElementById("job");

let arabic = true;

// تغيير اللغة
langBtn.onclick = () => {

    arabic = !arabic;

    if(arabic){

        document.documentElement.lang = "ar";
        document.documentElement.dir = "rtl";

        name.textContent = "ايمان العلي";
        job.textContent = "   معلمة لغة عربية";
        job.textContent = "   خريجة جامعة حلب";

        langBtn.textContent = "English";

    }else{

        document.documentElement.lang = "en";
        document.documentElement.dir = "ltr";

        name.textContent = "Aieman Al Ali";
        job.textContent = "Arabic Language Teacher ";
        job.textContent = "   Graduate of Aleppo University";

        langBtn.textContent = "العربية";
    }

};

// تغيير الوضع الداكن والفاتح
themeBtn.onclick = () => {

    if(body.classList.contains("dark")){

        body.classList.remove("dark");
        body.classList.add("light");

        themeBtn.textContent = "🌙";

    }else{

        body.classList.remove("light");
        body.classList.add("dark");

        themeBtn.textContent = "☀️";

    }

};