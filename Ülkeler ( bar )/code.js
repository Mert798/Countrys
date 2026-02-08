let secim = document.querySelector("#ulkeSec");
let resim = document.querySelector("#ulkeResim");
let nufusBar = document.querySelector("#nufusBar");
let ekonomiBar = document.querySelector("#ekonomiBar");
let sanayiBar = document.querySelector("#sanayiBar");
let egitimBar = document.querySelector("#egitimBar");
let aciklama = document.querySelector("#aciklama");

secim.addEventListener("change", degistir);

const ulkeler = {
    turkiye: {
        resim: "turkiye.png",
        nufus: 85,
        ekonomi: 60,
        sanayi: 65,
        egitim: 55,
        text: "Gelişmekte olan ülke"
    },

    fransa: {
        resim: "fransa.png",
        nufus: 70,
        ekonomi: 95,
        sanayi: 80,
        egitim: 85,
        text: "Avrupa'nın güçlü ekonomilerinden"
    },

    cin: {
        resim: "cin.png",
        nufus: 100,
        ekonomi: 85,
        sanayi: 90,
        egitim: 70,
        text: "En kalabalık ülke"
    },

    almanya: {
        resim: "almanya.png",
        nufus: 65,
        ekonomi: 90,
        sanayi: 95,
        egitim: 88,
        text: "Avrupa'nın lokomotifi"
    },

    japonya: {
        resim: "japonya.png",
        nufus: 60,
        ekonomi: 92,
        sanayi: 88,
        egitim: 90,
        text: "Teknoloji ve disiplin ülkesi"
    }
};

function renkVer(bar, deger){
    if(deger === undefined) return;

    bar.style.width = deger + "%";

    if(deger >= 70){
        bar.style.backgroundColor = "green";
    } 
    else if(deger >= 40){
        bar.style.backgroundColor = "orange";
    } 
    else{
        bar.style.backgroundColor = "red";
    }
}

function degistir(){
    let secilenUlke = secim.value;
    let ulke = ulkeler[secilenUlke];

    if(!ulke) return;

    resim.src = "images/" + ulke.resim;
    aciklama.innerText = ulke.text;

    renkVer(nufusBar, ulke.nufus);
    renkVer(ekonomiBar, ulke.ekonomi);
    renkVer(sanayiBar, ulke.sanayi);
    renkVer(egitimBar, ulke.egitim);
}

// 🔥 Sayfa açılınca otomatik Türkiye
secim.value = "turkiye";
degistir();
