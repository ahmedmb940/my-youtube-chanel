let english = true;

function toggleLang() {
    const profileSection = document.getElementById("profileSection");

    if(english) {
        document.getElementById("subtitle").textContent = "تيمي";
        document.getElementById("title").textContent = "فريق كارتونز";
        document.getElementById("description").textContent = "مرحبا بك في عالم الخيال! أنا يوتيوبر عمري 18 سنة أغطس في أغرب نظريات الكرتون وأقدم ملخصات قصيرة وجذابة تجعل مشاهدتك لعروضك المفضلة مختلفة تمامًا. اشترك وانضم للمغامرة!";
        document.getElementById("videoTitle").textContent = "أفضل 3 فيديوهات في القناة";

        // إضافة فئة RTL لعكس الصورة والنص
        profileSection.classList.add("rtl");
        document.body.setAttribute("dir", "rtl");

    } else {
        document.getElementById("subtitle").textContent = "TIMY";
        document.getElementById("title").textContent = "Team Cartonnz";
        document.getElementById("description").textContent = "Welcome to a world of imagination! I’m an 18-year-old YouTuber diving deep into the wildest cartoon theories and delivering short, captivating summaries that make you see your favorite shows in a whole new way. Subscribe and join the adventure!";
        document.getElementById("videoTitle").textContent = "THE BEST 3 VIDEOS IN YOUTUBE CHANNEL";

        // إزالة فئة RTL لإرجاع الصورة للنص الأصلي
        profileSection.classList.remove("rtl");
        document.body.setAttribute("dir", "ltr");
    }
    english = !english;
}
