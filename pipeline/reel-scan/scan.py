#!/usr/bin/env python3
"""Free creator scan with Instagram's own Business Discovery API (replaces Apify).
  python3 scan.py reels 8 paisaclassroom stocklifters ...     reels of the last 8 hours
  python3 scan.py carousels 24 aismmarkets                    carousels of the last 24 hours
Prints JSON, most viewed first. There is no key here: the environment's saved secret for
graph.facebook.com is added by the network proxy. Never print or store a token.
media_url is missing when Instagram holds it back (often licensed music): then download the
permalink with yt-dlp. Error 190 = token expired (about 60 days): ask the user for a new one."""
import json,sys,urllib.request,urllib.parse,urllib.error,datetime as d
from concurrent.futures import ThreadPoolExecutor
ME="17841438451897494"
F="permalink,timestamp,media_type,media_product_type,like_count,comments_count,view_count,caption,media_url"
def get(h,n,kids):
    f=F+(",children{media_type,media_url}" if kids else "")
    q=f"business_discovery.username({h}){{username,followers_count,media.limit({n}){{{f}}}}}"
    try:
        r=json.load(urllib.request.urlopen(f"https://graph.facebook.com/v27.0/{ME}?fields="+urllib.parse.quote(q),timeout=60))
        return h,r["business_discovery"].get("media",{}).get("data",[]),None
    except urllib.error.HTTPError as e:
        b=e.read().decode()
        try: x=json.loads(b)["error"]; b=f"{x.get('code')} {x.get('error_user_msg') or x['message']}"
        except Exception: pass
        return h,[],b[:300]
    except Exception as e: return h,[],str(e)[:300]
def main(kind,hours,handles):
    cut=d.datetime.now(d.timezone.utc)-d.timedelta(hours=float(hours)); out=[]; err={}
    with ThreadPoolExecutor(4) as p:
        for h,m,e in p.map(lambda h:get(h,25,kind=="carousels"),handles):
            if e: err[h]=e
            for x in m:
                ok=x.get("media_product_type")=="REELS" if kind=="reels" else x.get("media_type")=="CAROUSEL_ALBUM"
                if ok and d.datetime.strptime(x["timestamp"],"%Y-%m-%dT%H:%M:%S%z")>=cut:
                    out.append(dict(x,owner=h,shortCode=x["permalink"].rstrip("/").split("/")[-1]))
    out.sort(key=lambda x:-(x.get("view_count") or x.get("like_count") or 0))
    print(json.dumps({"items":out,"errors":err},ensure_ascii=False,indent=1))
if __name__=="__main__": main(sys.argv[1],sys.argv[2],sys.argv[3:])
