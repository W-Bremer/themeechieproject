// Monthly Donors section — The Meechie Project
//
// Lives inside LandingPage(), placed just before the blue
// "Ready to plug in?" CTA <section>. Uses the site's existing
// Tag / Btn components, the HD font constant, the onNav prop,
// and the dcs-logo.svg asset in the project root.
//
// To add more donors: duplicate the inner card <div> (the logo
// <a> + text block) for each additional sponsor.

<section style={{padding:'56px 48px',borderBottom:'2.5px solid #000',background:'#f7f7f7'}}>
  <div style={{textAlign:'center'}}>
    <Tag color="lav">Our Supporters</Tag>
    <h2 style={{fontFamily:HD,fontSize:44,lineHeight:1.1,marginTop:12}}>Monthly Donors</h2>
    <p style={{fontFamily:"'DM Sans'",fontSize:16,color:'#555',lineHeight:1.6,maxWidth:540,margin:'10px auto 0'}}>The recurring partners who power every event, giveaway, and experience — month after month.</p>
  </div>
  <div style={{maxWidth:760,margin:'36px auto 0',background:'#fff',border:'2.5px solid #000',borderRadius:28,boxShadow:'8px 8px 0 #000',padding:'36px 40px',display:'flex',alignItems:'center',gap:36,flexWrap:'wrap'}}>
    <a href="https://www.datacaptureservice.com/" target="_blank" rel="noopener noreferrer" style={{display:'flex',alignItems:'center',gap:18,textDecoration:'none',flexShrink:0}}>
      <img src="dcs-logo.svg" alt="Data Capture Service" style={{width:88,height:88}}/>
      <div style={{fontFamily:"'Helvetica Neue',Arial,sans-serif",fontWeight:800,fontSize:30,lineHeight:0.92,letterSpacing:'-0.01em',color:'#000'}}>
        <div>DATA</div><div>CAPTURE</div><div>SERVICE</div>
      </div>
    </a>
    <div style={{flex:1,minWidth:240}}>
      <Tag color="gold">★ Monthly Donor</Tag>
      <p style={{fontFamily:"'DM Sans'",fontSize:15,color:'#444',lineHeight:1.6,margin:'12px 0 16px'}}>Proud monthly partner of The Meechie Project — helping us spread love and joy across Dallas, one event at a time.</p>
      <Btn v="outline" size="sm" onClick={()=>window.open('https://www.datacaptureservice.com/','_blank')}>Visit datacaptureservice.com →</Btn>
    </div>
  </div>
  <div style={{textAlign:'center',marginTop:32}}>
    <Btn v="green" size="md" onClick={()=>onNav('Donate')}>Become a Monthly Donor →</Btn>
  </div>
</section>
