module.exports = async function(req,res){
  try {
    const upstream = await fetch('https://bymippy.substack.com/feed', {signal:AbortSignal.timeout(8000),headers:{'Accept':'application/rss+xml, application/xml, text/xml','User-Agent':'MIFFY Journal RSS reader'}});
    if(!upstream.ok) throw new Error('Feed unavailable');
    const xml=await upstream.text();
    if(!/<rss\b/i.test(xml)) throw new Error('Invalid feed');
    res.setHeader('Content-Type','application/xml; charset=utf-8');
    res.setHeader('Cache-Control','public, s-maxage=900, stale-while-revalidate=3600');
    res.status(200).send(xml);
  } catch(e){res.status(502).json({error:'Journal feed temporarily unavailable'});}
};