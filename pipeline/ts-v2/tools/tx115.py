T={'body':'''नाम है Aadhaar App >> Naam hai *AADHAAR APP*
पहला feature history >> Pehla feature, *HISTORY*
Aadhaar कब और कहाँ use हुआ सब दिखता है >> Aadhaar *KAB* aur *KAHAAN* use hua, sab dikhta hai
कुछ अनजान दिखे तो उन्नीस सौ सैंतालीस पर call करो >> Kuch anjaan dikhe, toh *1947* par call karo
दूसरा एक phone में पाँच लोगों का Aadhaar >> *2.* Ek phone mein *5 LOGON* ka Aadhaar
यानी मम्मी पापा का भी तुम्हारे phone में >> yaani *MUMMY PAPA* ka bhi, tumhare phone mein
तीसरा mobile number घर बैठे बदलो >> *3.* Mobile number *GHAR BAITHE* badlo
बस पुराना number चालू होना चाहिए >> Bas *PURAANA NUMBER* chaalu hona chahiye
और अब वो button biometric lock >> Aur ab wo button, *BIOMETRIC LOCK!*
एक tap और अंगूठा आँख चेहरा तीनों बंद >> *1 TAP,* aur angootha, aankh, chehra, *TEENON BAND*
जब तक lock है नक़ली अंगूठा भी काम नहीं करेगा >> Jab tak lock hai, *NAKLI ANGOOTHA* bhi kaam nahi karega
राशन या pension के वक़्त एक tap से वापस खोल लो >> *RATION* ya *PENSION* ke waqt, 1 tap se *WAAPAS KHOL* lo
App सिर्फ़ play store या app store से लो किसी link से नहीं >> App sirf *PLAY STORE* ya *APP STORE* se lo, kisi link se nahi
क्या मम्मी पापा के phone में ये app है >> Kya *MUMMY PAPA* ke phone mein ye app hai?
नीचे कमेंट करो >> *NEECHE COMMENT* karo
और follow कर लो >> aur *FOLLOW* kar lo''',
'bodyB':'''गाँव और दुकानों में अंगूठा लगाकर bank से पैसा निकलता है >> Gaon aur dukaanon mein, *ANGOOTHA LAGAKAR* bank se paisa nikalta hai
ना card ना pin ना OTP >> Na *CARD,* na *PIN,* na *OTP*
बस Aadhaar number bank का नाम और अंगूठा >> Bas *AADHAAR NUMBER,* bank ka naam, aur *ANGOOTHA*
ठग पुराने काग़ज़ों से अंगूठे का निशान उठाते हैं >> Thag *PURAANE KAAGZON* se angoothe ka nishaan uthaate hain
और silicone का नक़ली अंगूठा बना लेते हैं >> aur *SILICONE* ka nakli angootha bana lete hain
बचने के तीन काम >> Bachne ke *3 KAAM*
पहला Aadhaar App में biometric lock चालू करो >> *1.* Aadhaar App mein *BIOMETRIC LOCK* chaalu karo
दूसरा हर जगह masked Aadhaar दो जिसमें सिर्फ़ आख़िरी चार number दिखते हैं >> *2.* Har jagah *MASKED AADHAAR* do, jismein sirf aakhri *4 NUMBER* dikhte hain
तीसरा महीने में एक बार history देखो >> *3.* Mahine mein 1 baar *HISTORY* dekho
और पैसा कट जाए तो उसी वक़्त bank और उन्नीस सौ तीस पर call करो >> Aur paisa kat jaaye, toh usi waqt *BANK* aur *1930* par call karo
ये reel गाँव वाले रिश्तेदारों को ज़रूर भेजो >> Ye reel *GAON WALE* rishtedaaron ko zaroor bhejo
और follow कर लो >> aur *FOLLOW* kar lo'''}
K={'hookM':'''मम्मी पापा के phone में ये एक सरकारी app ज़रूर डालो >> *MUMMY PAPA* ke phone mein, ye *1 SARKARI APP* zaroor daalo!
दस करोड़ से ज़्यादा बार download हो चुकी है >> *10 CRORE* se zyada baar download ho chuki hai
क्योंकि अंगूठे की नक़ल करके भी bank से पैसा निकल सकता है >> kyunki *ANGOOTHE KI NAKAL* karke bhi, bank se paisa nikal sakta hai
और उसे रोकने वाला button आख़िर में है >> Aur use *ROKNE WALA BUTTON* aakhir mein hai''',
'hookA':'''Bank से पैसा निकल गया और OTP आया ही नहीं >> Bank se *PAISA NIKAL GAYA,* aur *OTP AAYA HI NAHI!*
ऐसा सिर्फ़ तुम्हारे अंगूठे के निशान से हो सकता है >> Aisa sirf tumhare *ANGOOTHE KE NISHAAN* se ho sakta hai
बचाने वाला एक button इस सरकारी app में है >> Bachaane wala *1 BUTTON,* is *SARKARI APP* mein hai''',
'hookB':'''तुम्हारा अंगूठा ही तुम्हारा ATM card है >> Tumhara *ANGOOTHA* hi, tumhara *ATM CARD* hai!
और उसकी copy बन सकती है >> aur uski *COPY* ban sakti hai
ये copy कैसे बनती है और रुकती कैसे है दोनों सुनो >> Ye copy kaise *BANTI* hai, aur *RUKTI* kaise hai, dono suno'''}
if __name__=='__main__':
    for k,t in {**K,**T}.items():
        L=[[x.strip() for x in l.split('>>')] for l in t.split('\n')]; o=''
        for i,(d,r) in enumerate(L):
            r=r.replace('*',''); n=L[i+1][1].replace('*','') if i+1<len(L) else 'Z'
            o+=d+('?' if r[-1]=='?' else '।' if r[-1]=='!' or n[0].isupper() or n[0].isdigit() else ',')+' '
        print(f'## {k}\n{o.strip()}')
