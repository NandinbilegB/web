import React from "react";
import './Attraction.css'

const Attractions = () => {
  const sights = [
    {
      title: "Чингис хааны морьт хөшөө",
      location: "Төв аймаг, Улаанбаатараас 55 км",
      image: "/picture-source/eagle.webp",
      description:
        "Монголын түүхэн удирдагчийг алдаршуулсан энэхүү хөшөө нь 40 метр өндөртэй бөгөөд хөшөөний дотор түүхийн музей, дээд талд нь 360° харагдах үзэгдэх цэгтэй. Аялагчид моринд сууж буй Чингис хааны гутлын завсраар дээш гарч үзэсгэлэнт талыг тольддог.",
    },
    {
      title: "Говь гурван сайхан цогцолборт газар",
      location: "Өмнөговь аймаг",
      image: "/picture-source/bulgan.jpeg",
      description:
        "Монголын өмнөд бүсийн хамгийн алдартай аялал жуулчлалын бүс бөгөөд Ёлын амын мөсөн хавцал, Хонгорын дуулдаг элс, Баянзагийн үлэг гүрвэлийн олдвор зэрэг нь байгалийн гайхамшгийг харуулна. Адал явдал, түүх, элсэн цөл — бүгд нэг дор!",
    },
    {
      title: "Хөвсгөл нуур",
      location: "Хөвсгөл аймаг, Мөрөн хотоос 100 км",
      image: "/picture-source/khuvsgul.webp",
      description:
        "Азийн Швейцарь гэгддэг Хөвсгөл нуур нь дэлхийн цэвэр усны 1%-ийг агуулдаг. Уул, ой мод, цэнгэг усны хослол бүхий энэ нуур нь завиар зугаалах, явган аялал, морин аялал, өвлийн мөсөн баярт оролцоход төгс газар юм.",
    },
  ];

  return (
<div className="attractions-wrapper">
  <h1 className="attractions-title">Монголын шилдэг 3 үзвэр</h1>
  <div className="attractions-grid">
    {sights.map((sight, index) => (
      <div key={index} className="attraction-card">
        <img src={sight.image} alt={sight.title} className="attraction-image" />
        <div className="attraction-content">
          <h2 className="attraction-title">{sight.title}</h2>
          <p className="attraction-location">{sight.location}</p>
          <p className="attraction-description">{sight.description}</p>
        </div>
      </div>
    ))}
  </div>
</div>

  );
};

export default Attractions;