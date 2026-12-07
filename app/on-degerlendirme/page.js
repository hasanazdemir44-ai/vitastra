export const metadata = { title: "Ön Değerlendirme Formu | Vitastra", description: "Vitastra ön değerlendirme formu." };
export default function OnDegerlendirmePage() {
  return <main style={{minHeight:"100vh",background:"#f7f5ef",padding:"40px 18px",color:"#26312e"}}>
    <div style={{maxWidth:1040,margin:"0 auto"}}>
      <a href="/" style={{color:"#52645d",textDecoration:"none"}}>← Vitastra ana sayfaya dön</a>
      <p style={{marginTop:42,letterSpacing:".16em",fontSize:11,fontWeight:700,color:"#9a765d"}}>VITASTRA · İLK ADIM</p>
      <h1 style={{fontFamily:"Georgia,serif",fontSize:"clamp(34px,5vw,54px)",fontWeight:500,margin:"0 0 14px"}}>Ön Değerlendirme Formu</h1>
      <p style={{maxWidth:680,lineHeight:1.7,color:"#64716b",marginBottom:30}}>Eğitim ve kariyer hedeflerinizi daha iyi anlayabilmemiz için aşağıdaki formu doldurun.</p>
      <div style={{background:"white",borderRadius:14,padding:12,boxShadow:"0 12px 40px rgba(30,45,38,.08)",overflow:"hidden"}}>
        <iframe src="https://forms.monday.com/forms/embed/2685335c34fa79b3c2dc7304dd6fc568?r=use1" width="100%" height="1600" style={{border:0,maxWidth:780,display:"block",margin:"0 auto"}} title="Vitastra Ön Değerlendirme Formu" loading="lazy" />
      </div>
    </div>
  </main>;
}
