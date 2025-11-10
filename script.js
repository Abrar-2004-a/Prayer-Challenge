

async function TryGetPrayersTime(city) {
  try {
 const response = await axios.get(`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Egypt`);

 const data = response.data.data;
 const timings = data.timings;
 const date = data.date;

 // نعرض الأوقات داخل العناصر
    document.querySelector("#Fajr p:nth-child(2)").textContent = timings.Fajr;
    document.querySelector("#Sunrise p:nth-child(2)").textContent = timings.Sunrise;
    document.querySelector("#Dhuhr p:nth-child(2)").textContent = timings.Dhuhr;
    document.querySelector("#Asr p:nth-child(2)").textContent = timings.Asr;
    document.querySelector("#Maghrib p:nth-child(2)").textContent = timings.Maghrib;
    document.querySelector("#Isha p:nth-child(2)").textContent = timings.Isha;


   document.getElementById("cityName").textContent =  `Prayer Times in ${city}`;


     // التاريخ الميلادي
    document.getElementById("gregorianDate").textContent = date.readable;

    // التاريخ الهجري
    const hijriDate = `${date.hijri.day} ${date.hijri.month.en}, ${date.hijri.year}`;
    document.getElementById("hijriDate").textContent = hijriDate;

  // نجيب العنصر اللي فيه المدن
  const citySelect = document.getElementById("citySelect");
  }
  
catch (error) {
      alert.error("خطأ في جلب البيانات:", error);
    }

  }


  // أول ما المستخدم يغيّر المدينة
  citySelect.addEventListener("change", function() {
 TryGetPrayersTime(this.value);
  });

  // أول تحميل للصفحة يكون للقاهرة
  TryGetPrayersTime("Cairo");
  
