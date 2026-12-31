import { useState } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, AreaChart, Area, PieChart, Pie } from "recharts";

const D = {"cart_abandonment":{"overall":{"total_carts":48457,"abandoned":45840,"completed":2617,"abandonment_rate":94.6,"completion_rate":5.4,"avg_abandoned_value":226.56,"avg_completed_value":223.32},"by_device":[{"device":"desktop","carts":21703,"abandoned":20536,"completed":1167,"avg_value":225.37,"abandonment_rate":94.6},{"device":"mobile","carts":21401,"abandoned":20237,"completed":1164,"avg_value":227.55,"abandonment_rate":94.6},{"device":"tablet","carts":5353,"abandoned":5067,"completed":286,"avg_value":225.84,"abandonment_rate":94.7}],"by_user_type":[{"user_type":"browser","carts":9785,"abandoned":9743,"completed":42,"avg_value":229.65,"abandonment_rate":99.6,"completion_rate":0.4},{"user_type":"deal_hunter","carts":9221,"abandoned":8644,"completed":577,"avg_value":222.0,"abandonment_rate":93.7,"completion_rate":6.3},{"user_type":"impulse_buyer","carts":3193,"abandoned":3000,"completed":193,"avg_value":228.81,"abandonment_rate":94.0,"completion_rate":6.0},{"user_type":"loyal_buyer","carts":6207,"abandoned":5552,"completed":655,"avg_value":229.78,"abandonment_rate":89.4,"completion_rate":10.6},{"user_type":"researcher","carts":20051,"abandoned":18901,"completed":1150,"avg_value":225.36,"abandonment_rate":94.3,"completion_rate":5.7}],"by_cart_value":[{"value_bin":"$0-25","carts":4183,"abandoned":3944,"abandonment_rate":94.3},{"value_bin":"$25-50","carts":4945,"abandoned":4680,"abandonment_rate":94.6},{"value_bin":"$50-100","carts":10613,"abandoned":10042,"abandonment_rate":94.6},{"value_bin":"$100-200","carts":11893,"abandoned":11253,"abandonment_rate":94.6},{"value_bin":"$200-500","carts":9430,"abandoned":8914,"abandonment_rate":94.5},{"value_bin":"$500+","carts":7393,"abandoned":7007,"abandonment_rate":94.8}]},"clv_segments":{"tier_summary":[{"clv_tier":"Low","customers":2,"avg_sessions":6.5,"avg_historical_orders":0.0,"avg_historical_revenue":0.0,"avg_engagement":0.14,"avg_clv_score":0.1},{"clv_tier":"Medium","customers":3946,"avg_sessions":14.5,"avg_historical_orders":0.65,"avg_historical_revenue":68.45,"avg_engagement":0.23,"avg_clv_score":0.19},{"clv_tier":"High","customers":5844,"avg_sessions":15.28,"avg_historical_orders":2.88,"avg_historical_revenue":326.08,"avg_engagement":0.46,"avg_clv_score":0.36},{"clv_tier":"VIP","customers":208,"avg_sessions":16.82,"avg_historical_orders":7.87,"avg_historical_revenue":1160.01,"avg_engagement":0.55,"avg_clv_score":0.54}],"score_distribution":{"mean":0.294,"median":0.293,"std":0.102,"p25":0.199,"p75":0.373}},"user_type_behavior":[{"user_type":"browser","sessions":60312,"unique_users":4046,"avg_pages":2.55,"avg_duration":75,"bounce_rate":6.1,"cart_rate":16.2,"purchase_rate":0.07,"avg_engagement":0.22,"avg_categories":1.88},{"user_type":"researcher","sessions":37357,"unique_users":2466,"avg_pages":7.49,"avg_duration":222,"bounce_rate":0.8,"cart_rate":53.7,"purchase_rate":3.08,"avg_engagement":0.59,"avg_categories":3.58},{"user_type":"deal_hunter","sessions":22134,"unique_users":1470,"avg_pages":5.54,"avg_duration":164,"bounce_rate":1.5,"cart_rate":41.7,"purchase_rate":2.61,"avg_engagement":0.46,"avg_categories":3.03},{"user_type":"loyal_buyer","sessions":17739,"unique_users":1189,"avg_pages":4.5,"avg_duration":133,"bounce_rate":2.0,"cart_rate":35.0,"purchase_rate":3.69,"avg_engagement":0.39,"avg_categories":2.67},{"user_type":"impulse_buyer","sessions":12458,"unique_users":829,"avg_pages":3.54,"avg_duration":105,"bounce_rate":3.0,"cart_rate":25.6,"purchase_rate":1.55,"avg_engagement":0.3,"avg_categories":2.3}],"engagement_distribution":[{"eng_bin":"0.0-0.1","count":16486,"purchase_rate":0.0},{"eng_bin":"0.1-0.2","count":27407,"purchase_rate":0.0},{"eng_bin":"0.2-0.3","count":27240,"purchase_rate":0.0},{"eng_bin":"0.3-0.4","count":18316,"purchase_rate":0.0},{"eng_bin":"0.4-0.5","count":17081,"purchase_rate":0.1},{"eng_bin":"0.5-0.6","count":14000,"purchase_rate":1.24},{"eng_bin":"0.6-0.7","count":12052,"purchase_rate":4.06},{"eng_bin":"0.7-0.8","count":7557,"purchase_rate":8.61},{"eng_bin":"0.8-0.9","count":8914,"purchase_rate":5.87},{"eng_bin":"0.9-1.0","count":933,"purchase_rate":80.39}],"monthly_trends":[{"session_month":"2025-01","sessions":12863,"purchases":233,"revenue":52829.15,"avg_engagement":0.374,"bounce_rate":3.3,"cart_rate":32.5,"abandonment_count":3944,"conversion_rate":1.81},{"session_month":"2025-02","sessions":11495,"purchases":198,"revenue":40764.09,"avg_engagement":0.374,"bounce_rate":3.4,"cart_rate":32.6,"abandonment_count":3545,"conversion_rate":1.72},{"session_month":"2025-03","sessions":12766,"purchases":214,"revenue":52159.93,"avg_engagement":0.372,"bounce_rate":3.3,"cart_rate":32.1,"abandonment_count":3890,"conversion_rate":1.68},{"session_month":"2025-04","sessions":12301,"purchases":200,"revenue":49035.1,"avg_engagement":0.372,"bounce_rate":3.4,"cart_rate":31.8,"abandonment_count":3717,"conversion_rate":1.63},{"session_month":"2025-05","sessions":12758,"purchases":237,"revenue":51023.86,"avg_engagement":0.376,"bounce_rate":3.3,"cart_rate":33.2,"abandonment_count":4000,"conversion_rate":1.86},{"session_month":"2025-06","sessions":12252,"purchases":201,"revenue":43119.16,"avg_engagement":0.375,"bounce_rate":3.5,"cart_rate":32.3,"abandonment_count":3754,"conversion_rate":1.64},{"session_month":"2025-07","sessions":12654,"purchases":245,"revenue":58524.28,"avg_engagement":0.374,"bounce_rate":3.1,"cart_rate":32.5,"abandonment_count":3864,"conversion_rate":1.94},{"session_month":"2025-08","sessions":12699,"purchases":192,"revenue":41185.91,"avg_engagement":0.371,"bounce_rate":3.4,"cart_rate":32.0,"abandonment_count":3873,"conversion_rate":1.51},{"session_month":"2025-09","sessions":12153,"purchases":216,"revenue":47064.91,"avg_engagement":0.37,"bounce_rate":3.2,"cart_rate":31.8,"abandonment_count":3648,"conversion_rate":1.78},{"session_month":"2025-10","sessions":12796,"purchases":236,"revenue":52084.71,"avg_engagement":0.37,"bounce_rate":3.5,"cart_rate":31.8,"abandonment_count":3836,"conversion_rate":1.84},{"session_month":"2025-11","sessions":12394,"purchases":216,"revenue":46706.36,"avg_engagement":0.373,"bounce_rate":3.4,"cart_rate":32.3,"abandonment_count":3793,"conversion_rate":1.74},{"session_month":"2025-12","sessions":12869,"purchases":229,"revenue":49939.93,"avg_engagement":0.374,"bounce_rate":3.6,"cart_rate":32.7,"abandonment_count":3976,"conversion_rate":1.78}],"referrer_performance":[{"referrer":"google_organic","sessions":44982,"avg_pages":4.5,"bounce_rate":3.3,"cart_rate":32.4,"purchase_rate":1.79,"avg_engagement":0.373},{"referrer":"direct","sessions":33142,"avg_pages":4.5,"bounce_rate":3.3,"cart_rate":32.4,"purchase_rate":1.78,"avg_engagement":0.374},{"referrer":"google_ads","sessions":22132,"avg_pages":4.5,"bounce_rate":3.4,"cart_rate":31.8,"purchase_rate":1.69,"avg_engagement":0.37},{"referrer":"facebook","sessions":12182,"avg_pages":4.6,"bounce_rate":3.1,"cart_rate":32.0,"purchase_rate":1.72,"avg_engagement":0.374},{"referrer":"instagram","sessions":10562,"avg_pages":4.5,"bounce_rate":3.7,"cart_rate":32.0,"purchase_rate":1.59,"avg_engagement":0.371},{"referrer":"email","sessions":9042,"avg_pages":4.6,"bounce_rate":3.6,"cart_rate":33.8,"purchase_rate":1.86,"avg_engagement":0.379},{"referrer":"affiliate","sessions":6019,"avg_pages":4.5,"bounce_rate":3.6,"cart_rate":31.7,"purchase_rate":1.35,"avg_engagement":0.369},{"referrer":"bing","sessions":5978,"avg_pages":4.5,"bounce_rate":3.2,"cart_rate":32.6,"purchase_rate":1.79,"avg_engagement":0.372},{"referrer":"pinterest","sessions":2997,"avg_pages":4.6,"bounce_rate":3.2,"cart_rate":32.9,"purchase_rate":2.07,"avg_engagement":0.378},{"referrer":"tiktok","sessions":2964,"avg_pages":4.5,"bounce_rate":4.0,"cart_rate":31.5,"purchase_rate":1.65,"avg_engagement":0.371}],"summary":{"total_users":10000,"total_sessions":150000,"total_purchases":2617,"total_revenue":584437.39,"overall_conversion_rate":1.74,"overall_bounce_rate":3.4,"overall_cart_rate":32.3,"avg_engagement_score":0.373,"cart_abandonment_rate":94.6}};

const fmt = n => n >= 1e6 ? `${(n/1e6).toFixed(1)}M` : n >= 1e3 ? `${(n/1e3).toFixed(0)}K` : String(n);
const fmtUsd = n => n >= 1e3 ? `$${(n/1e3).toFixed(1)}K` : `$${n.toFixed(0)}`;
const TYPE_COLORS = {browser:"#94a3b8",researcher:"#6366f1",deal_hunter:"#f59e0b",loyal_buyer:"#10b981",impulse_buyer:"#ec4899"};
const TIER_COLORS = {Low:"#94a3b8",Medium:"#f59e0b",High:"#6366f1",VIP:"#10b981"};
const label = s => s.replace(/_/g," ").replace(/\b\w/g,c=>c.toUpperCase());

function KPI({l,v,sub,c}){return(<div style={{padding:"16px 20px",background:"var(--c)",borderRadius:10,border:"1px solid var(--b)"}}><div style={{fontSize:11,fontWeight:500,color:"var(--d)",letterSpacing:"0.05em",textTransform:"uppercase",marginBottom:4}}>{l}</div><div style={{fontSize:24,fontWeight:700,color:c||"var(--f)",fontVariantNumeric:"tabular-nums"}}>{v}</div>{sub&&<div style={{fontSize:11,color:"var(--d)",marginTop:3}}>{sub}</div>}</div>)}
function Card({title,children}){return(<div style={{background:"var(--c)",borderRadius:10,border:"1px solid var(--b)",padding:20,overflow:"hidden"}}>{title&&<div style={{fontSize:13,fontWeight:600,color:"var(--f)",marginBottom:14}}>{title}</div>}{children}</div>)}

const TABS=["Overview","Cart Abandonment","User Archetypes","CLV Segments","Engagement","Trends"];

function Overview(){
  const s=D.summary;
  return(<div style={{display:"flex",flexDirection:"column",gap:20}}>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(155px, 1fr))",gap:12}}>
      <KPI l="Sessions" v={fmt(s.total_sessions)} sub="Jan-Dec 2025"/>
      <KPI l="Users" v={fmt(s.total_users)}/>
      <KPI l="Revenue" v={fmtUsd(s.total_revenue)} c="#10b981"/>
      <KPI l="CVR" v={`${s.overall_conversion_rate}%`} c="#6366f1"/>
      <KPI l="Cart Rate" v={`${s.overall_cart_rate}%`}/>
      <KPI l="Abandonment" v={`${s.cart_abandonment_rate}%`} c="#ef4444"/>
      <KPI l="Avg Engagement" v={s.avg_engagement_score}/>
    </div>
    <Card title="Monthly Revenue and Conversions">
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={D.monthly_trends} margin={{top:5,right:20,bottom:5,left:0}}>
          <defs><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity={0.3}/><stop offset="100%" stopColor="#10b981" stopOpacity={0.02}/></linearGradient></defs>
          <CartesianGrid stroke="var(--g)" strokeDasharray="3 3"/>
          <XAxis dataKey="session_month" tick={{fontSize:11,fill:"var(--d)"}} tickFormatter={v=>v.slice(5)}/>
          <YAxis tick={{fontSize:11,fill:"var(--d)"}} tickFormatter={v=>`$${(v/1000).toFixed(0)}K`}/>
          <Tooltip contentStyle={{background:"var(--c)",border:"1px solid var(--b)",borderRadius:8,fontSize:12}} formatter={v=>[`$${Number(v).toLocaleString()}`,"Revenue"]}/>
          <Area type="monotone" dataKey="revenue" stroke="#10b981" fill="url(#gr)" strokeWidth={2}/>
        </AreaChart>
      </ResponsiveContainer>
    </Card>
    <Card title="User Type Distribution">
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {D.user_type_behavior.map(u=>(<div key={u.user_type}><div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:3}}><span style={{fontWeight:500}}><span style={{display:"inline-block",width:8,height:8,borderRadius:2,background:TYPE_COLORS[u.user_type],marginRight:6}}/>{label(u.user_type)}</span><span style={{color:"var(--d)"}}>{fmt(u.sessions)} sess / CVR {u.purchase_rate}%</span></div><div style={{height:6,background:"var(--b)",borderRadius:3,overflow:"hidden"}}><div style={{height:"100%",width:`${(u.sessions/D.summary.total_sessions)*100}%`,background:TYPE_COLORS[u.user_type],borderRadius:3}}/></div></div>))}
      </div>
    </Card>
  </div>);
}

function CartView(){
  const a=D.cart_abandonment;
  return(<div style={{display:"flex",flexDirection:"column",gap:20}}>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(155px, 1fr))",gap:12}}>
      <KPI l="Total Carts" v={fmt(a.overall.total_carts)}/>
      <KPI l="Abandoned" v={fmt(a.overall.abandoned)} c="#ef4444"/>
      <KPI l="Completed" v={fmt(a.overall.completed)} c="#10b981"/>
      <KPI l="Abandon Rate" v={`${a.overall.abandonment_rate}%`} c="#ef4444"/>
      <KPI l="Avg Abandoned Value" v={`$${a.overall.avg_abandoned_value}`}/>
      <KPI l="Avg Completed Value" v={`$${a.overall.avg_completed_value}`}/>
    </div>
    <Card title="Abandonment by User Type">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={a.by_user_type.map(u=>({...u,label:label(u.user_type)}))} margin={{top:5,right:20,bottom:50,left:0}}>
          <CartesianGrid stroke="var(--g)" strokeDasharray="3 3"/>
          <XAxis dataKey="label" tick={{fontSize:11,fill:"var(--d)",angle:-25,textAnchor:"end"}} height={50}/>
          <YAxis tick={{fontSize:11,fill:"var(--d)"}} domain={[85,100]}/>
          <Tooltip contentStyle={{background:"var(--c)",border:"1px solid var(--b)",borderRadius:8,fontSize:12}}/>
          <Bar dataKey="abandonment_rate" name="Abandon %" radius={[6,6,0,0]}>
            {a.by_user_type.map((u,i)=><Cell key={i} fill={TYPE_COLORS[u.user_type]}/>)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
    <Card title="Abandonment by Cart Value">
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={a.by_cart_value} margin={{top:5,right:20,bottom:5,left:0}}>
          <CartesianGrid stroke="var(--g)" strokeDasharray="3 3"/>
          <XAxis dataKey="value_bin" tick={{fontSize:11,fill:"var(--d)"}}/>
          <YAxis tick={{fontSize:11,fill:"var(--d)"}} domain={[93,96]}/>
          <Tooltip contentStyle={{background:"var(--c)",border:"1px solid var(--b)",borderRadius:8,fontSize:12}}/>
          <Bar dataKey="abandonment_rate" name="Abandon %" fill="#ef4444" fillOpacity={0.7} radius={[6,6,0,0]}/>
        </BarChart>
      </ResponsiveContainer>
    </Card>
    <Card title="Insight">
      <div style={{padding:"14px 18px",background:"rgba(239,68,68,0.06)",borderRadius:8,border:"1px solid rgba(239,68,68,0.15)",fontSize:13,lineHeight:1.7}}>
        <strong>Loyal buyers have the lowest abandonment rate (89.4%) and highest completion rate (10.6%).</strong> Browsers abandon 99.6% of carts, confirming they rarely have purchase intent. Cart value has minimal impact on abandonment rate (94.3-94.8% across all brackets). The lever is user type, not cart value. Personalized retargeting should focus on researchers and deal hunters where recovery potential is highest.
      </div>
    </Card>
  </div>);
}

function UserTypes(){
  const data=D.user_type_behavior;
  return(<div style={{display:"flex",flexDirection:"column",gap:20}}>
    <Card title="Behavioral Archetype Comparison">
      <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
        <thead><tr style={{borderBottom:"2px solid var(--b)"}}>
          {["Type","Users","Sessions","Pages","Duration","Bounce","Cart%","CVR","Engagement"].map(h=>(
            <th key={h} style={{textAlign:"left",padding:"6px 10px",fontSize:10,color:"var(--d)",fontWeight:600,textTransform:"uppercase"}}>{h}</th>
          ))}
        </tr></thead>
        <tbody>{data.map(u=>(
          <tr key={u.user_type} style={{borderBottom:"1px solid var(--b)"}}>
            <td style={{padding:"8px 10px",fontWeight:600}}><span style={{display:"inline-block",width:8,height:8,borderRadius:2,background:TYPE_COLORS[u.user_type],marginRight:6}}/>{label(u.user_type)}</td>
            <td style={{padding:"8px 10px"}}>{fmt(u.unique_users)}</td>
            <td style={{padding:"8px 10px"}}>{fmt(u.sessions)}</td>
            <td style={{padding:"8px 10px"}}>{u.avg_pages}</td>
            <td style={{padding:"8px 10px"}}>{u.avg_duration}s</td>
            <td style={{padding:"8px 10px"}}>{u.bounce_rate}%</td>
            <td style={{padding:"8px 10px"}}>{u.cart_rate}%</td>
            <td style={{padding:"8px 10px",fontWeight:600,color:u.purchase_rate>2?"#10b981":"var(--f)"}}>{u.purchase_rate}%</td>
            <td style={{padding:"8px 10px"}}>{u.avg_engagement}</td>
          </tr>
        ))}</tbody>
      </table></div>
    </Card>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
      <Card title="Engagement by Type">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data.map(u=>({...u,l:label(u.user_type)}))} margin={{top:5,right:20,bottom:50,left:0}}>
            <CartesianGrid stroke="var(--g)" strokeDasharray="3 3"/>
            <XAxis dataKey="l" tick={{fontSize:10,fill:"var(--d)",angle:-25,textAnchor:"end"}} height={50}/>
            <YAxis tick={{fontSize:11,fill:"var(--d)"}}/>
            <Tooltip contentStyle={{background:"var(--c)",border:"1px solid var(--b)",borderRadius:8,fontSize:12}}/>
            <Bar dataKey="avg_engagement" name="Engagement" radius={[6,6,0,0]}>
              {data.map((u,i)=><Cell key={i} fill={TYPE_COLORS[u.user_type]}/>)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>
      <Card title="Purchase Rate by Type">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data.map(u=>({...u,l:label(u.user_type)}))} margin={{top:5,right:20,bottom:50,left:0}}>
            <CartesianGrid stroke="var(--g)" strokeDasharray="3 3"/>
            <XAxis dataKey="l" tick={{fontSize:10,fill:"var(--d)",angle:-25,textAnchor:"end"}} height={50}/>
            <YAxis tick={{fontSize:11,fill:"var(--d)"}}/>
            <Tooltip contentStyle={{background:"var(--c)",border:"1px solid var(--b)",borderRadius:8,fontSize:12}}/>
            <Bar dataKey="purchase_rate" name="CVR %" radius={[6,6,0,0]}>
              {data.map((u,i)=><Cell key={i} fill={TYPE_COLORS[u.user_type]}/>)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  </div>);
}

function CLVView(){
  const tiers=D.clv_segments.tier_summary.filter(t=>t.customers>1);
  const dist=D.clv_segments.score_distribution;
  return(<div style={{display:"flex",flexDirection:"column",gap:20}}>
    <Card title="CLV Tier Summary">
      <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
        <thead><tr style={{borderBottom:"2px solid var(--b)"}}>
          {["Tier","Customers","Avg Sessions","Avg Orders","Avg Revenue","Engagement","CLV Score"].map(h=>(
            <th key={h} style={{textAlign:"left",padding:"6px 10px",fontSize:10,color:"var(--d)",fontWeight:600,textTransform:"uppercase"}}>{h}</th>
          ))}
        </tr></thead>
        <tbody>{tiers.map(t=>(
          <tr key={t.clv_tier} style={{borderBottom:"1px solid var(--b)"}}>
            <td style={{padding:"8px 10px",fontWeight:600}}><span style={{display:"inline-block",width:8,height:8,borderRadius:2,background:TIER_COLORS[t.clv_tier],marginRight:6}}/>{t.clv_tier}</td>
            <td style={{padding:"8px 10px"}}>{fmt(t.customers)}</td>
            <td style={{padding:"8px 10px"}}>{t.avg_sessions}</td>
            <td style={{padding:"8px 10px"}}>{t.avg_historical_orders}</td>
            <td style={{padding:"8px 10px",color:"#10b981",fontWeight:600}}>${t.avg_historical_revenue}</td>
            <td style={{padding:"8px 10px"}}>{t.avg_engagement}</td>
            <td style={{padding:"8px 10px",fontWeight:700}}>{t.avg_clv_score}</td>
          </tr>
        ))}</tbody>
      </table></div>
    </Card>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
      <Card title="CLV Score Distribution">
        <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10}}>
          {[["Mean",dist.mean],["Median",dist.median],["P25",dist.p25],["P75",dist.p75]].map(([l,v])=>(
            <div key={l} style={{padding:12,borderRadius:8,border:"1px solid var(--b)",textAlign:"center"}}>
              <div style={{fontSize:10,color:"var(--d)"}}>{l}</div>
              <div style={{fontSize:20,fontWeight:700,marginTop:4,color:"#6366f1"}}>{v}</div>
            </div>
          ))}
        </div>
      </Card>
      <Card title="Revenue by Tier">
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={tiers} margin={{top:5,right:20,bottom:5,left:0}}>
            <CartesianGrid stroke="var(--g)" strokeDasharray="3 3"/>
            <XAxis dataKey="clv_tier" tick={{fontSize:11,fill:"var(--d)"}}/>
            <YAxis tick={{fontSize:11,fill:"var(--d)"}} tickFormatter={v=>`$${v}`}/>
            <Tooltip contentStyle={{background:"var(--c)",border:"1px solid var(--b)",borderRadius:8,fontSize:12}}/>
            <Bar dataKey="avg_historical_revenue" name="Avg Revenue" radius={[6,6,0,0]}>
              {tiers.map((t,i)=><Cell key={i} fill={TIER_COLORS[t.clv_tier]}/>)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
    <Card title="Insight">
      <div style={{padding:"14px 18px",background:"rgba(99,102,241,0.06)",borderRadius:8,border:"1px solid rgba(99,102,241,0.15)",fontSize:13,lineHeight:1.7}}>
        <strong>VIP tier (208 customers, 2% of base) generates $1,160 avg revenue with 7.87 avg orders.</strong> High tier (5,844 customers) represents the growth opportunity with $326 avg revenue. The CLV score correlates strongly with engagement score, suggesting that increasing digital engagement is the primary lever for moving Medium-tier customers into High.
      </div>
    </Card>
  </div>);
}

function EngagementView(){
  return(<div style={{display:"flex",flexDirection:"column",gap:20}}>
    <Card title="Engagement Score vs Purchase Rate">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={D.engagement_distribution} margin={{top:5,right:20,bottom:5,left:0}}>
          <CartesianGrid stroke="var(--g)" strokeDasharray="3 3"/>
          <XAxis dataKey="eng_bin" tick={{fontSize:10,fill:"var(--d)"}}/>
          <YAxis yAxisId="left" tick={{fontSize:11,fill:"var(--d)"}} tickFormatter={fmt}/>
          <YAxis yAxisId="right" orientation="right" tick={{fontSize:11,fill:"var(--d)"}} tickFormatter={v=>`${v}%`}/>
          <Tooltip contentStyle={{background:"var(--c)",border:"1px solid var(--b)",borderRadius:8,fontSize:12}}/>
          <Bar yAxisId="left" dataKey="count" name="Sessions" fill="#6366f1" fillOpacity={0.5} radius={[4,4,0,0]}/>
          <Line yAxisId="right" type="monotone" dataKey="purchase_rate" name="CVR %" stroke="#10b981" strokeWidth={2} dot={{r:4,fill:"#10b981"}}/>
        </BarChart>
      </ResponsiveContainer>
    </Card>
    <Card title="Insight">
      <div style={{padding:"14px 18px",background:"rgba(16,185,129,0.06)",borderRadius:8,border:"1px solid rgba(16,185,129,0.15)",fontSize:13,lineHeight:1.7}}>
        <strong>Engagement score is a strong predictor of purchase.</strong> Sessions scoring 0.0-0.5 have near-zero purchase rates. The inflection point is at 0.5-0.6 where CVR jumps to 1.24%. At 0.9-1.0 engagement, CVR reaches 80.4%. This validates the engagement scoring model as a reliable signal for identifying high-intent sessions in real time and triggering personalized interventions.
      </div>
    </Card>
  </div>);
}

function TrendsView(){
  return(<div style={{display:"flex",flexDirection:"column",gap:20}}>
    <Card title="Monthly Sessions and Revenue">
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={D.monthly_trends} margin={{top:5,right:20,bottom:5,left:0}}>
          <CartesianGrid stroke="var(--g)" strokeDasharray="3 3"/>
          <XAxis dataKey="session_month" tick={{fontSize:11,fill:"var(--d)"}} tickFormatter={v=>v.slice(5)}/>
          <YAxis tick={{fontSize:11,fill:"var(--d)"}} tickFormatter={fmt}/>
          <Tooltip contentStyle={{background:"var(--c)",border:"1px solid var(--b)",borderRadius:8,fontSize:12}}/>
          <Line type="monotone" dataKey="sessions" stroke="#6366f1" strokeWidth={2} dot={{r:3}} name="Sessions"/>
          <Line type="monotone" dataKey="purchases" stroke="#10b981" strokeWidth={2} dot={{r:3}} name="Purchases"/>
        </LineChart>
      </ResponsiveContainer>
    </Card>
    <Card title="Monthly Conversion and Cart Rates">
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={D.monthly_trends} margin={{top:5,right:20,bottom:5,left:0}}>
          <CartesianGrid stroke="var(--g)" strokeDasharray="3 3"/>
          <XAxis dataKey="session_month" tick={{fontSize:11,fill:"var(--d)"}} tickFormatter={v=>v.slice(5)}/>
          <YAxis tick={{fontSize:11,fill:"var(--d)"}}/>
          <Tooltip contentStyle={{background:"var(--c)",border:"1px solid var(--b)",borderRadius:8,fontSize:12}}/>
          <Line type="monotone" dataKey="conversion_rate" stroke="#10b981" strokeWidth={2} dot={{r:3}} name="CVR %"/>
          <Line type="monotone" dataKey="cart_rate" stroke="#f59e0b" strokeWidth={2} dot={{r:3}} name="Cart %"/>
        </LineChart>
      </ResponsiveContainer>
    </Card>
  </div>);
}

const TAB_MAP={Overview,["Cart Abandonment"]:CartView,["User Archetypes"]:UserTypes,["CLV Segments"]:CLVView,Engagement:EngagementView,Trends:TrendsView};

export default function App(){
  const[tab,setTab]=useState("Overview");
  const View=TAB_MAP[tab];
  return(
    <div style={{"--bg":"#09090b","--c":"#18181b","--b":"#27272a","--f":"#e4e4e7","--d":"#71717a","--g":"rgba(113,113,122,0.1)",minHeight:"100vh",background:"var(--bg)",color:"var(--f)",fontFamily:"'Outfit', -apple-system, sans-serif"}}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet"/>
      <div style={{maxWidth:1100,margin:"0 auto",padding:"22px 18px"}}>
        <div style={{marginBottom:28}}>
          <div style={{fontSize:11,fontWeight:600,color:"#10b981",textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:3}}>Behavioral Analytics</div>
          <h1 style={{fontSize:22,fontWeight:700,margin:0,letterSpacing:"-0.02em"}}>Web Behavior Insights Dashboard</h1>
          <div style={{fontSize:12,color:"var(--d)",marginTop:5}}>10K users / 150K sessions / 48K cart events / $584K revenue</div>
        </div>
        <div style={{display:"flex",gap:2,marginBottom:24,borderBottom:"1px solid var(--b)",overflowX:"auto"}}>
          {TABS.map(t=>(<button key={t} onClick={()=>setTab(t)} style={{padding:"9px 16px",border:"none",borderBottom:tab===t?"2px solid #10b981":"2px solid transparent",background:"transparent",color:tab===t?"#10b981":"var(--d)",fontSize:13,fontWeight:tab===t?600:400,cursor:"pointer",whiteSpace:"nowrap"}}>{t}</button>))}
        </div>
        <View/>
        <div style={{marginTop:40,paddingTop:20,borderTop:"1px solid var(--b)",display:"flex",justifyContent:"space-between",fontSize:11,color:"var(--d)"}}>
          <div>Built by Nicholas Hidalgo / E-commerce clickstream behavioral analytics</div>
          <div>Python + pandas + scikit-learn + React / github.com/nicholashidalgo/web-behavior-insights</div>
        </div>
      </div>
    </div>
  );
}
