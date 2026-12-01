import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
import { Breadcrumb } from "@/components/shared/app-breadcrumb";
import { news } from "@/lib/content";
import type { Metadata } from "next";
import { Search, ExternalLink } from "lucide-react";

export const metadata: Metadata = { title: "مناقصه‌ها و مزایده‌ها" };

export default async function TendersPage({ searchParams }: {
  searchParams: Promise<{ type?: string; q?: string }>;
}) {
  const params = await searchParams;
  const type = params.type === "auction" ? "auction" : params.type === "tender" ? "tender" : "all";
  const q = (params.q || "").trim();
  // Legacy examples are clearly demo-only: never represent them as official open tenders.
  const examples = news.filter((item) => item.category === "مزایده و مناقصه")
    .filter((item) => type === "all" || (type === "tender" ? item.slug.includes("tender") : item.slug.includes("auction")))
    .filter((item) => !q || `${item.title} ${item.summary}`.includes(q));
  return <SiteShell>
    <Breadcrumb items={[{label:"اخبار",href:"/news"},{label:"مناقصه‌ها و مزایده‌ها"}]} />
    <section className="page-section page-tone" dir="rtl" style={{padding:"36px 0 75px"}}>
      <div className="container">
        <h1 style={{color:"#006b42",fontSize:"clamp(25px,3vw,36px)",fontWeight:850}}>مناقصه‌ها و مزایده‌ها</h1>
        <p style={{margin:"12px 0 25px",color:"#64776b"}}>دسترسی به آگهی‌ها، جستجو و مسیر رسمی دریافت اسناد</p>
        <div style={{display:"flex",flexWrap:"wrap",gap:10,marginBottom:25}}>
          {[{id:"all",label:"همه آگهی‌ها"},{id:"tender",label:"مناقصه‌ها"},{id:"auction",label:"مزایده‌ها"}].map((tab)=><Link key={tab.id} href={tab.id==="all"?"/tenders":`/tenders?type=${tab.id}`} style={{borderRadius:30,padding:"10px 20px",fontWeight:700,background:type===tab.id?"#006b42":"white",color:type===tab.id?"white":"#006b42",border:"1px solid #d7e7dd"}}>{tab.label}</Link>)}
        </div>
        <form action="/tenders" method="GET" role="search" style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center",marginBottom:24}}>
          {type!=="all"&&<input type="hidden" name="type" value={type}/>}
          <label htmlFor="tender-search" className="sr-only">جستجوی آگهی‌ها</label>
          <input id="tender-search" type="search" name="q" defaultValue={q} placeholder="جستجو در عنوان آگهی..." style={{minWidth:180,flex:"1 1 230px",padding:"12px 15px",borderRadius:12,border:"1px solid #d5e5dc"}}/>
          <button style={{padding:"12px 20px",borderRadius:12,background:"#006b42",color:"white",display:"flex",gap:7,alignItems:"center"}}><Search size={17}/> جستجو</button>
        </form>
        <div style={{border:"1px solid #bfdcca",background:"#f0f8f2",borderRadius:18,padding:24,marginBottom:26}}>
          <h2 style={{fontSize:19,fontWeight:800,marginBottom:9}}>درگاه رسمی مناقصه‌ها و مزایده‌های پست‌بانک</h2>
          <p style={{lineHeight:2,color:"#52685a",marginBottom:14}}>برای مشاهده فهرست به‌روز آگهی‌ها و دریافت اسناد معتبر، درگاه رسمی بانک را باز کنید. داده‌های محلی نسخه‌های قبلی صرفاً نمونه نمایشی هستند.</p>
          <a href="https://postbank.ir/Tender" target="_blank" rel="noopener noreferrer" style={{display:"inline-flex",alignItems:"center",gap:8,color:"white",background:"#006b42",padding:"11px 19px",borderRadius:12,fontWeight:800}}>ورود به آگهی‌های رسمی <ExternalLink size={16}/></a>
        </div>
        <h2 style={{fontSize:18,fontWeight:800,marginBottom:14}}>نمونه‌های موجود در داده‌های قبلی (غیرواقعی)</h2>
        {examples.length ? <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:14}}>{examples.map(item=><article key={item.slug} style={{background:"white",border:"1px solid #e2ebe4",borderRadius:14,padding:20}}><span style={{fontSize:11,color:"#a15b17"}}>نمونه نمایشی — فاقد اعتبار آگهی</span><h3 style={{marginTop:10,fontWeight:750}}>{item.title}</h3><p style={{lineHeight:2,fontSize:13,color:"#667c6a"}}>{item.summary}</p></article>)}</div>:<p>نمونه‌ای مطابق جستجوی شما وجود ندارد. برای آگهی‌های واقعی از درگاه رسمی استفاده کنید.</p>}
      </div>
    </section>
  </SiteShell>;
}
