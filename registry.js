/* قائمة المحافظات الـ27 — كل محافظة ليها مشروع Supabase مستقل (خطة مجانية خاصة بيها).
   • url و key من: Supabase ← Project Settings ← API (Project URL + المفتاح اللي اسمه anon / publishable).
   • المفتاح ده مصمَّم إنه يبقى ظاهر في المتصفح، عادي تحطه هنا. لكن ماتحطش أبدًا service_role هنا.
   • المحافظة اللي url/key بتوعها فاضيين بتظهر "قريبًا" (مربع رمادي) وماحدش يقدر يدخلها.
   • slug: بيتكتب في اللينكات (?g=gharbia) فماتغيّرهوش بعد ما الناس تبدأ تستخدمه.
   • لو سبت المفاتيح اللي كنت كاتبها قبل كده (الغربية مثلًا)، انسخها من نسختك الحالية في المكان المناسب تحت. */
/* المحافظة اللي بتفتح لما حد يدخل على اللينك الأساسي من غير ما يحدد محافظة (الدقهلية = اللينك القديم). بدل شاشة الاختيار. */
window.DEFAULT_GOV="dakahlia";
/* اختياري: لو عملت لمحافظة دومين خاص بيها، ضيفه في hosts وهتفتح علطول، مثال:
   {slug:"gharbia",...,hosts:["gharbia.example.com"]} */
window.GOVS=[
  {slug:"cairo",ar:"القاهرة",en:"Cairo",org:"YLY Cairo",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"giza",ar:"الجيزة",en:"Giza",org:"YLY Giza",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"alexandria",ar:"الإسكندرية",en:"Alexandria",org:"YLY Alexandria",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"dakahlia",ar:"الدقهلية",en:"Dakahlia",org:"YLY Dakahlia",url:"https://zmvjnowrossvksctwhad.supabase.co",key:"sb_publishable_SCBl9-EXW9bkG8vyXNwezg_UOorLfa_"},
  {slug:"redsea",ar:"البحر الأحمر",en:"Red Sea",org:"YLY Red Sea",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"beheira",ar:"البحيرة",en:"Beheira",org:"YLY Beheira",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"fayoum",ar:"الفيوم",en:"Fayoum",org:"YLY Fayoum",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"gharbia",ar:"الغربية",en:"Gharbia",org:"YLY Gharbia",url:"https://jtqqnufyekfdoetdpzly.supabase.co",key:"sb_publishable_9Wsv77ve_7ARLxJrbPdXKg_Dhqt4VAb"},
  {slug:"ismailia",ar:"الإسماعيلية",en:"Ismailia",org:"YLY Ismailia",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"menoufia",ar:"المنوفية",en:"Menoufia",org:"YLY Menoufia",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"minya",ar:"المنيا",en:"Minya",org:"YLY Minya",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"qalyubia",ar:"القليوبية",en:"Qalyubia",org:"YLY Qalyubia",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"newvalley",ar:"الوادي الجديد",en:"New Valley",org:"YLY New Valley",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"suez",ar:"السويس",en:"Suez",org:"YLY Suez",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"aswan",ar:"أسوان",en:"Aswan",org:"YLY Aswan",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"assiut",ar:"أسيوط",en:"Assiut",org:"YLY Assiut",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"benisuef",ar:"بني سويف",en:"Beni Suef",org:"YLY Beni Suef",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"portsaid",ar:"بورسعيد",en:"Port Said",org:"YLY Port Said",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"damietta",ar:"دمياط",en:"Damietta",org:"YLY Damietta",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"sharqia",ar:"الشرقية",en:"Sharqia",org:"YLY Sharqia",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"southsinai",ar:"جنوب سيناء",en:"South Sinai",org:"YLY South Sinai",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"kafrelsheikh",ar:"كفر الشيخ",en:"Kafr El Sheikh",org:"YLY Kafr El Sheikh",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"matrouh",ar:"مطروح",en:"Matrouh",org:"YLY Matrouh",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"luxor",ar:"الأقصر",en:"Luxor",org:"YLY Luxor",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"qena",ar:"قنا",en:"Qena",org:"YLY Qena",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"northsinai",ar:"شمال سيناء",en:"North Sinai",org:"YLY North Sinai",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
  {slug:"sohag",ar:"سوهاج",en:"Sohag",org:"YLY Sohag",url:"",key:""},  // ← حط url و key بتوع المحافظة لما مشروعها يجهز
];
