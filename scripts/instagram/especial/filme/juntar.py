import json,subprocess as sp,sys,os
# juntar.py mc 1 16 16 <pasta com mc-1/ ... mc-16/>: filme completo de um livro; só o último capítulo (4º número) guarda o cartão final
liv,ini,fim,ult,S=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
D=f"{S}/filme-{liv}"; os.makedirs(D,exist_ok=True)
run=lambda *a: sp.run(["nice","ffmpeg","-v","error","-y",*map(str,a)],check=True)
out=lambda *a: sp.run(["ffprobe","-v","error",*a],capture_output=True,text=True,check=True).stdout
FPS=30; segs=[]; aud=[]; ent=[]; marcas=[]; t=0
for n in range(ini,fim+1):
    f=f"{S}/{liv}-{n}/filme-deitado.mp4"; p=json.load(open(f"{S}/{liv}-{n}/tempos.json"))["planos"][-1]
    total=int(out("-select_streams","v","-show_entries","stream=nb_frames","-of","csv=p=0",f).strip().split(",")[0])
    q=total if n==ult else round((p["ini"]+2.5)*FPS)
    ks=[round(float(l.split(",")[0])*FPS) for l in out("-select_streams","v","-skip_frame","nokey","-show_entries","frame=pts_time","-of","csv=p=0",f).split() if l.strip(",")]
    k=max(x for x in ks if x<=q-24); a,b=f"{D}/{n}a.ts",f"{D}/{n}b.ts"
    run("-i",f,"-map","0:v","-c","copy","-frames:v",k,"-bsf:v","h264_mp4toannexb",a)
    run("-ss",(k-0.4)/FPS,"-i",f,"-map","0:v","-frames:v",q-k,"-vf",f"fade=t=out:st={(q-k-21)/FPS}:d=0.7","-c:v","libx264","-preset","veryfast","-crf",19,"-pix_fmt","yuv420p",b)
    segs+=[a,b]; ent+=["-i",f]; i=len(ent)//2-1
    aud.append(f"[{i}:a]atrim=0:{q/FPS},asetpts=PTS-STARTPTS,apad=whole_dur={q/FPS},afade=t=out:st={q/FPS-0.9}:d=0.9[a{i}]")
    marcas.append((n,t)); t+=q/FPS; print(n,q,k,flush=True)
open(f"{D}/l.txt","w").write("".join(f"file '{x}'\n" for x in segs))
m=len(ent)//2
run(*ent,"-filter_complex",";".join(aud)+";"+"".join(f"[a{i}]" for i in range(m))+f"concat=n={m}:v=0:a=1[a]","-map","[a]","-c:a","aac","-b:a","192k",f"{D}/som.m4a")
run("-f","concat","-safe",0,"-i",f"{D}/l.txt","-i",f"{D}/som.m4a","-map","0:v","-map","1:a","-c","copy","-movflags","+faststart",f"{D}/filme.mp4")
json.dump(marcas,open(f"{D}/marcas.json","w")); [os.remove(x) for x in segs]
print("total",t,out("-show_entries","stream=codec_name,duration,nb_frames","-of","csv=p=0",f"{D}/filme.mp4"))
