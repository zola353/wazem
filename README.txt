የቀን መቀየሪያ — በስልክ የሚጫን መተግበሪያ (PWA)
=============================================

በዚህ ማህደር ውስጥ ያሉት ፋይሎች
- index.html ............ መተግበሪያው ራሱ
- manifest.json ......... ስም፣ ምልክት (icon) እና ቀለም፤ ስልኩ "መተግበሪያ" መሆኑን የሚያውቀው በዚህ ነው
- sw.js ................. ያለ ኢንተርኔት እንዲሰራ የሚያደርግ ፋይል
- icons/ ................ የመተግበሪያው ምልክቶች
- fonts/ ................ የአማርኛ ፊደላት (ኢንተርኔት ሳይኖርም እንዲታዩ)

አስፈላጊ፡ መተግበሪያው እንዲጫን ፋይሎቹ በ https:// አድራሻ መቀመጥ አለባቸው።
ፋይሉን በቀጥታ ከስልክ ማህደር (file://) መክፈት የመጫኛ ምርጫውን አያመጣም።

1) በFirebase Hosting ላይ ማስቀመጥ
   - ቀድሞ ያለ የFirebase Hosting ፕሮጀክት ካለ፣ ይህንን ማህደር በ public ማህደሩ ውስጥ
     ለምሳሌ "qen" በሚል ስም አስቀምጠው፣ ከዚያ:  firebase deploy --only hosting
     አድራሻው:  https://<ፕሮጀክትህ>.web.app/qen/
   - አዲስ ፕሮጀክት ከሆነ:  firebase init hosting  (public directory = ይህ ማህደር)፣ ከዚያ  firebase deploy

2) በGitHub Pages ላይ ማስቀመጥ (ሌላ አማራጭ)
   - አዲስ repository ፍጠር፣ ሁሉንም ፋይሎች (ማህደሮቹንም ጨምሮ) upload አድርግ
   - Settings → Pages → Branch: main → Save
   - ከጥቂት ደቂቃዎች በኋላ https://<username>.github.io/<repo>/ ላይ ይገኛል

በስልክ መጫን
- Android (Chrome):  አድራሻውን ክፈት → ከላይ "መተግበሪያውን ጫን" የሚለውን ቁልፍ ተጫን
                     (ወይም ⋮ ሜኑ → "Install app" / "Add to Home screen")
- iPhone (Safari):   አድራሻውን ክፈት → Share (□↑) → "Add to Home Screen"
- ኮምፒውተር (Chrome/Edge): በአድራሻ መስመሩ ቀኝ ጥግ ያለውን የመጫኛ ምልክት ተጫን

ከተጫነ በኋላ በስልኩ ዋና ገጽ ላይ "ቀን መቀየሪያ" የሚል ምልክት ይታያል፤ ኢንተርኔት ሳይኖርም ይሰራል።

ማሻሻያ ስታደርግ
- index.html ን ከቀየርክ፣ በ sw.js ውስጥ ያለውን  VERSION = 'qen-v1'  ወደ 'qen-v2' ቀይር፤
  ስልኮቹ አዲሱን እትም በሚቀጥለው ሲከፈቱ ያገኛሉ።
