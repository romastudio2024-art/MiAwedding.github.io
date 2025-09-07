/* Toàn bộ thông tin dễ thay đổi để TÁI SỬ DỤNG */
const WEDDING_CONFIG = {
  groomName: "Nguyễn Chính",
  brideName: "Phan Nguyệt",
  weddingDate: "2025-09-25 15:00:00",  // YYYY-MM-DD HH:mm:ss
  location: "Trung tâm Hội nghị Sapphire, Hà Nội",
  mapUrl: "https://www.google.com/maps/place/71+P.+%C4%90%E1%BA%B7ng+Ti%E1%BA%BFn+%C4%90%C3%B4ng,+Trung+Li%E1%BB%87t,+%C4%90%E1%BB%91ng+%C4%90a,+H%C3%A0+N%E1%BB%99i+150000,+Vi%E1%BB%87t+Nam/@21.011817,105.8213775,17z/data=!3m1!4b1!4m6!3m5!1s0x3135ab7e6e0d927d:0xf5a4cd73cb90f09f!8m2!3d21.011812!4d105.8239524!16s%2Fg%2F11pz03w6fl?entry=ttu&g_ep=EgoyMDI1MDkwMy4wIKXMDSoASAFQAw%3D%3D",

  // Ảnh bìa & 2 ảnh hero dọc
  heroImage: "assets/hero-cover.jpg",
  heroPhotos: ["assets/hero-a.jpg", "assets/hero-b.jpg"],

  // Video cưới (YouTube embed URL)
  videoUrl: "https://www.youtube.com/embed/TKGul5LKrEc",

  // Album gallery (có thể để item 'tall' để làm ảnh cao 2 hàng)
  gallery: [
  {src:"assets/g1.jpg"},
  {src:"assets/g2.jpg"},
  {src:"assets/g3.jpg", tall:true},
  {src:"assets/g4.jpg"},
  {src:"assets/g5.jpg"},
  {src:"assets/g6.jpg", tall:true},
  {src:"assets/g7.jpg"},
  {src:"assets/g8.jpg"},
  {src:"assets/g9.jpg"},
  {src:"assets/g10.jpg"},
  {src:"assets/g11.jpg", tall:true}
  ],

  // Timeline sự kiện hiển thị dưới lịch
  timeline: [
    {time:"07:00", label:"Lễ Vu Quy (Tư gia)"},
    {time:"10:00", label:"Tiệc Cưới (Sapphire)"},
    {time:"12:00", label:"Chụp ảnh cùng Quan Khách"}
  ],

  // Story: các đoạn văn + ảnh minh họa (xen kẽ trái/phải tự động)
  story: [
    {title:"Gặp nhau", text:"Chúng tôi gặp nhau trong một buổi workshop nhỏ ở Hà Nội. Từ những câu chuyện vụn vặt, chúng tôi nhận ra có quá nhiều điều chung.", img:"assets/s1.jpg"},
    {title:"Hẹn hò", text:"Những buổi chiều dạo quanh hồ, tách cà phê ấm và tiếng cười. Những kỷ niệm đó sẽ theo chúng tôi mãi.", img:"assets/s2.jpg"},
    {title:"Cầu hôn", text:"Khoảnh khắc nói lời đồng ý giản dị nhưng đáng nhớ. Chúng tôi đã sẵn sàng cho hành trình mới.", img:"assets/s3.jpg"}
  ],

  // Gia đình hai bên
  family: [
    {name:"Ba Chú Rể", role:"Gia đình Chú rể", img:"assets/fm1.jpg"},
    {name:"Mẹ Chú Rể", role:"Gia đình Chú rể", img:"assets/fm2.jpg"},
    {name:"Ba Cô Dâu", role:"Gia đình Cô dâu", img:"assets/fm3.jpg"},
    {name:"Mẹ Cô Dâu", role:"Gia đình Cô dâu", img:"assets/fm4.jpg"}
  ],

  // Confetti (có thể tắt/mở)
  confetti: {
    enabled: true,
    // các emoji sẽ rơi: có thể đổi thành 🎉 💖 💐 ✨
    sprites: ["💚","🌺","🌸","💖"]
  }
};
